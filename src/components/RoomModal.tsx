import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Users, Maximize, DoorOpen, BedDouble, Check, CalendarCheck } from 'lucide-react';
import { Room } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { BookingForm } from './BookingForm';

interface RoomModalProps {
  room: Room | null;
  onClose: () => void;
}

export const RoomModal = ({ room, onClose }: RoomModalProps) => {
  const { t } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showBookingForm, setShowBookingForm] = useState(false);

  useEffect(() => {
    setCurrentImageIndex(0);
    setShowBookingForm(false);
  }, [room?.id]);

  if (!room) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % room.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + room.images.length) % room.images.length);
  };

  const amenities = [
    t('rooms.amenities.ac'),
    t('rooms.amenities.bath'),
    t('rooms.amenities.balcony'),
    t('rooms.amenities.tv'),
    t('rooms.amenities.wifi'),
    t('rooms.amenities.fridge'),
    t('rooms.amenities.toiletries'),
    t('rooms.amenities.hairdryer'),
    t('rooms.amenities.coffee'),
    t('rooms.amenities.mosquito'),
    t('rooms.amenities.heating'),
    t('rooms.amenities.wardrobe'),
    t('rooms.amenities.socket')
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      >
        <div className="absolute inset-0 bg-ink/80 backdrop-blur-md" onClick={onClose} />
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative bg-white w-full max-w-6xl max-h-[90vh] overflow-hidden rounded-[2rem] shadow-2xl flex flex-col lg:flex-row"
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm text-ink flex items-center justify-center hover:bg-gold hover:text-white transition-all shadow-lg"
          >
            <X size={20} />
          </button>

          {showBookingForm ? (
            <div className="w-full overflow-y-auto p-4 md:p-8">
              <BookingForm 
                roomType={room.category} 
                onClose={() => setShowBookingForm(false)} 
              />
            </div>
          ) : (
            <>
              {/* Image Section */}
              <div className="lg:w-3/5 relative bg-paper aspect-[4/3]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    src={room.images[currentImageIndex]}
                    alt={room.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>

                {room.images.length > 1 && (
                  <>
                    <button 
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-ink transition-all"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button 
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-ink transition-all"
                    >
                      <ChevronRight size={24} />
                    </button>
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                      {room.images.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentImageIndex(i)}
                          className={`w-2 h-2 rounded-full transition-all ${currentImageIndex === i ? 'bg-white w-6' : 'bg-white/40'}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Content Section */}
              <div className="lg:w-2/5 p-8 md:p-12 overflow-y-auto">
                <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
                  {t(`rooms.categories.${room.category.toLowerCase()}`)}
                </span>
                <h2 className="text-3xl md:text-4xl font-serif text-ink mb-8">
                  {t(`rooms.${room.category.toLowerCase()}.name`)}
                </h2>

                <div className="grid grid-cols-2 gap-6 mb-10">
                  <div className="flex items-center gap-3 text-ink/60">
                    <Users size={18} className="text-gold" />
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider font-bold">{t('rooms.guests')}</span>
                      <span className="text-sm text-ink">{t(`rooms.${room.category.toLowerCase()}.guestsValue`)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-ink/60">
                    <Maximize size={18} className="text-gold" />
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider font-bold">{t('rooms.area')}</span>
                      <span className="text-sm text-ink">{t(`rooms.${room.category.toLowerCase()}.areaValue`)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-ink/60">
                    <DoorOpen size={18} className="text-gold" />
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider font-bold">{t('rooms.rooms')}</span>
                      <span className="text-sm text-ink">{t(`rooms.${room.category.toLowerCase()}.roomsValue`)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-ink/60">
                    <BedDouble size={18} className="text-gold" />
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider font-bold">{t('rooms.bed')}</span>
                      <span className="text-sm text-ink truncate">{t(`rooms.${room.category.toLowerCase()}.bedValue`)}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-10">
                  <h4 className="text-ink font-bold uppercase text-[10px] tracking-widest mb-4">{t('rooms.descriptionLabel')}</h4>
                  <p className="text-ink/60 text-sm leading-relaxed">
                    {t(`rooms.${room.category.toLowerCase()}.description`)}
                  </p>
                </div>

                <div className="mb-10">
                  <h4 className="text-ink font-bold uppercase text-[10px] tracking-widest mb-6">{t('rooms.amenitiesLabel')}</h4>
                  <div className="grid grid-cols-2 gap-y-3">
                    {amenities.map((amenity, i) => (
                      <div key={i} className="flex items-center gap-2 text-ink/60 text-xs">
                        <div className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center">
                          <Check size={12} className="text-gold" />
                        </div>
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <button 
                    onClick={() => setShowBookingForm(true)}
                    className="w-full bg-gold text-white text-center py-5 rounded-2xl uppercase text-xs font-bold tracking-[0.2em] hover:bg-ink transition-all shadow-xl shadow-gold/10 flex items-center justify-center gap-3"
                  >
                    <CalendarCheck size={18} />
                    {t('booking.bookDirect')}
                  </button>
                  
                  <a 
                    href={room.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full border-2 border-ink text-ink text-center py-5 rounded-2xl uppercase text-xs font-bold tracking-[0.2em] hover:bg-ink hover:text-white transition-all"
                  >
                    {t('rooms.bookNow')} (Booking.com)
                  </a>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
