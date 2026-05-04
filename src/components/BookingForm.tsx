import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Phone, Mail, User, CheckCircle2, Loader2, X, XCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BookingFormProps {
  roomType?: string;
  onClose: () => void;
}

export const BookingForm = ({ roomType, onClose }: BookingFormProps) => {
  const { t, language } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rooms, setRooms] = useState<{type: string, name: string, id: string, available?: boolean}[]>([]);
  const getTodayStr = () => {
    const d = new Date();
    return d.toISOString().split('T')[0];
  };

  const getThreeDaysLaterStr = () => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().split('T')[0];
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: getTodayStr(),
    checkOut: getThreeDaysLaterStr(),
    roomType: roomType || 'Standard',
    roomNumber: '',
    guests: 2
  });

  const fetchAvailability = async (checkIn: string, checkOut: string) => {
    if (!checkIn || !checkOut) return;
    try {
      const res = await fetch(`/api/availability?checkIn=${checkIn}&checkOut=${checkOut}`);
      const data = await res.json();
      setRooms(data);
      
      // If current roomNumber is now unavailable, reset it
      const currentRoom = data.find((r: any) => r.id === formData.roomNumber);
      if (currentRoom && !currentRoom.available) {
        const firstAvailable = data.find((r: any) => r.type === formData.roomType && r.available);
        setFormData(prev => ({ ...prev, roomNumber: firstAvailable ? firstAvailable.id : '' }));
      } else if (!formData.roomNumber) {
        const firstAvailable = data.find((r: any) => r.type === formData.roomType && r.available);
        if (firstAvailable) setFormData(prev => ({ ...prev, roomNumber: firstAvailable.id }));
      }
    } catch (err) {
      console.error("Availability fetch error:", err);
    }
  };

  useEffect(() => {
    if (formData.checkIn && formData.checkOut) {
      fetchAvailability(formData.checkIn, formData.checkOut);
    } else {
      fetch('/api/rooms')
        .then(res => res.json())
        .then(data => {
          setRooms(data);
          if (!formData.roomNumber && data.length > 0) {
            const firstOfSelectedType = data.find((r: any) => r.type === (roomType || 'Standard'));
            if (firstOfSelectedType) {
              setFormData(prev => ({ ...prev, roomNumber: firstOfSelectedType.id }));
            }
          }
        });
    }
  }, [formData.checkIn, formData.checkOut, roomType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Frontend email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError(language === 'RO' ? 'Adresa de email nu este validă.' : 'Invalid email address.');
      setIsSubmitting(false);
      return;
    }
    
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();

      if (response.ok) {
        setIsSuccess(true);
        setTimeout(() => {
          onClose();
        }, 3000);
      } else {
        if (data.error === 'Perioada selectată este deja rezervată pentru această cameră.') {
          setError(t('booking.collision'));
        } else {
          setError(data.error || (language === 'RO' ? 'A apărut o eroare. Vă rugăm să încercați din nou.' : 'An error occurred. Please try again.'));
        }
      }
    } catch (error) {
      setError(language === 'RO' ? 'Eroare de conexiune. Vă rugăm să verificați internetul.' : 'Connection error. Please check your internet.');
      console.error('Booking error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const newData = { ...prev, [name]: value };
      
      // If roomType changes, update roomNumber and enforce guest limit
      if (name === 'roomType') {
        const firstOfNewType = rooms.find(r => r.type === value);
        if (firstOfNewType) newData.roomNumber = firstOfNewType.id;
        
        // Enforce guest limits
        const maxGuests = value === 'Standard' ? 2 : value === 'Duplex' ? 3 : 4;
        if (newData.guests > maxGuests) {
          newData.guests = maxGuests;
        }
      }
      return newData;
    });
  };

  const maxGuests = formData.roomType === 'Standard' ? 2 : formData.roomType === 'Duplex' ? 3 : 4;

  if (isSuccess) {
    return (
      <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl max-w-2xl w-full mx-auto flex flex-col items-center justify-center min-h-[500px] text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="text-emerald-500" size={48} />
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-serif text-ink mb-2">
              {language === 'RO' ? 'Rezervare Trimisă!' : 'Reservation Sent!'}
            </h3>
            <p className="text-ink/40 uppercase text-[10px] tracking-[0.3em] font-bold">
              {language === 'RO' ? 'Vă mulțumim' : 'Thank you'}
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  const translateRoomName = (name: string) => {
    // Remove floor info in parentheses like " (Parter)" or " (Etaj 1)"
    let clean = name.replace(/\s*\(.*?\)\s*/g, '').trim();
    
    // Remove "Camera" or "Apartament" prefix to leave just the number
    // but keep "Duplex" as it is a name itself
    if (clean.toLowerCase().startsWith('camera') || clean.toLowerCase().startsWith('apartament')) {
      clean = clean.replace(/^(Camera|Apartament)\s+/i, '');
    }
    
    return clean;
  };

  return (
    <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl max-w-2xl w-full mx-auto relative">
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 text-ink/40 hover:text-ink transition-colors"
      >
        <X size={24} />
      </button>

      <div className="mb-10">
        <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
          {t('nav.book')}
        </span>
        <h2 className="text-3xl md:text-4xl font-serif text-ink">
          {t('booking.title')}
        </h2>
      </div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm flex items-center gap-2"
        >
          <XCircle size={16} />
          {error}
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
              <User size={12} /> {t('booking.name')}
            </label>
            <input
              required
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20 transition-all"
              placeholder="Ex: Popescu Ion"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
              <Phone size={12} /> {t('booking.phone')}
            </label>
            <input
              required
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20 transition-all"
              placeholder="07xx xxx xxx"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
            <Mail size={12} /> {t('booking.email')}
          </label>
          <input
            required
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20 transition-all"
            placeholder="contact@email.com"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
              <Calendar size={12} /> {t('booking.checkIn')}
            </label>
            <input
              required
              type="date"
              name="checkIn"
              value={formData.checkIn}
              onChange={handleChange}
              className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
              <Calendar size={12} /> {t('booking.checkOut')}
            </label>
            <input
              required
              type="date"
              name="checkOut"
              value={formData.checkOut}
              onChange={handleChange}
              className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20 transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
              <DoorOpen size={12} /> {t('booking.roomType')}
            </label>
            <select
              name="roomType"
              value={formData.roomType}
              onChange={handleChange}
              className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20 transition-all appearance-none"
            >
              <option value="Standard">{t('rooms.standard.name')}</option>
              <option value="Duplex">{t('rooms.duplex.name')}</option>
              <option value="Apartment">{t('rooms.apartment.name')}</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
              <DoorOpen size={12} /> {t('booking.specificUnit')}
            </label>
            <select
              name="roomNumber"
              value={formData.roomNumber}
              onChange={handleChange}
              className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20 transition-all appearance-none"
            >
              <option value="">{t('booking.selectUnit')}</option>
              {rooms.filter(r => r.type === formData.roomType).map(r => (
                <option key={r.id} value={r.id} disabled={r.available === false}>
                  {translateRoomName(r.name)} {r.available === false ? `(${t('booking.occupied')})` : ''}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
            <Users size={12} /> {t('booking.guests')}
          </label>
          <input
            required
            type="number"
            min="1"
            max={maxGuests}
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20 transition-all"
          />
        </div>

        <button
          disabled={isSubmitting}
          type="submit"
          className="w-full bg-ink text-white py-5 rounded-2xl uppercase text-xs font-bold tracking-[0.2em] hover:bg-gold transition-all shadow-xl shadow-ink/10 flex items-center justify-center gap-3"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              {language === 'RO' ? 'Se trimite...' : 'Sending...'}
            </>
          ) : (
            t('booking.submit')
          )}
        </button>
        
        <p className="text-[10px] text-ink/40 text-center uppercase tracking-widest">
          {language === 'RO' 
            ? '* Rezervarea va fi confirmată telefonic în limita disponibilității.' 
            : '* Reservation will be confirmed by phone based on availability.'}
        </p>
      </form>
    </div>
  );
};

// Helper for DoorOpen icon which was missing in imports
const DoorOpen = ({ size, className }: { size: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M13 4h3a2 2 0 0 1 2 2v14" />
    <path d="M2 20h20" />
    <path d="M13 20V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16" />
    <path d="M10 12v.01" />
    <path d="M13 4.562v10.876a1 1 0 0 1-.728.968l-4 1.143A1 1 0 0 1 7 16.574V5.426a1 1 0 0 1 .272-.688l4-4.285A1 1 0 0 1 13 1.143V4" />
  </svg>
);
