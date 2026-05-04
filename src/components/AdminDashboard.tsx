import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, User, Phone, Mail, Clock, CheckCircle, XCircle, Trash2, RefreshCw, ChevronLeft, Link as LinkIcon, Globe, Table as TableIcon, List, Plus, X } from 'lucide-react';

interface Booking {
  id: number;
  name: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  roomType: string;
  roomNumber: string;
  guests: number;
  status: string;
  createdAt: string;
}

interface ExternalBooking {
  id: number;
  roomType: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  platformName: string;
  summary: string;
}

interface SyncFeed {
  id: number;
  roomType: string;
  roomNumber: string;
  platformName: string;
  url: string;
}

interface Room {
  type: string;
  name: string;
  id: string;
}

export const AdminDashboard = ({ token, onBack }: { token: string, onBack: () => void }) => {
  const [localBookings, setLocalBookings] = useState<Booking[]>([]);
  const [externalBookings, setExternalBookings] = useState<ExternalBooking[]>([]);
  const [feeds, setFeeds] = useState<SyncFeed[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [lastSync, setLastSync] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'list' | 'sync' | 'calendar'>('calendar');
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  
  // Modals state
  const [selectedBooking, setSelectedBooking] = useState<{type: 'local' | 'external', data: any} | null>(null);
  const [isManualBookingOpen, setIsManualBookingOpen] = useState(false);
  const [bookingToDelete, setBookingToDelete] = useState<number | null>(null);
  const [feedToDelete, setFeedToDelete] = useState<number | null>(null);
  const [manualBookingData, setManualBookingData] = useState({
    name: '',
    email: 'manual@booking.com',
    phone: '',
    checkIn: '',
    checkOut: '',
    roomType: 'Standard',
    roomNumber: '1',
    guests: 2
  });

  // New feed form
  const [newFeed, setNewFeed] = useState({ roomType: 'Standard', roomNumber: 'S1', platformName: 'Booking.com', url: '' });

  const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
    const headers = {
      ...options.headers,
      'Authorization': `Bearer ${token}`,
    };
    const response = await fetch(url, { ...options, headers });
    if (response.status === 401) {
      onBack(); // Logout on unauthorized
      throw new Error('Sesiune expirată');
    }
    return response;
  };

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [bookingsRes, feedsRes, roomsRes] = await Promise.all([
        fetchWithAuth('/api/bookings'),
        fetchWithAuth('/api/sync/feeds'),
        fetch('/api/rooms')
      ]);
      
      if (!bookingsRes.ok || !feedsRes.ok || !roomsRes.ok) throw new Error('Failed to fetch data');
      
      const bookingsData = await bookingsRes.json();
      const feedsData = await feedsRes.json();
      const roomsData = await roomsRes.json();
      
      setLocalBookings(bookingsData.local || []);
      setExternalBookings(bookingsData.external || []);
      setLastSync(bookingsData.lastSync);
      setFeeds(feedsData || []);
      setRooms(roomsData || []);
      
      if (roomsData.length > 0 && !newFeed.roomNumber) {
        setNewFeed(prev => ({ ...prev, roomNumber: roomsData[0].id, roomType: roomsData[0].type }));
      }
      
      if (roomsData.length > 0 && !manualBookingData.roomNumber) {
        setManualBookingData(prev => ({ ...prev, roomNumber: roomsData[0].id, roomType: roomsData[0].type }));
      }
    } catch (err) {
      setError('Nu s-au putut încărca datele.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const triggerSync = async () => {
    setIsLoading(true);
    try {
      await fetchWithAuth('/api/sync/trigger', { method: 'POST' });
      await fetchData();
    } catch (err) {
      setError('Sincronizarea a eșuat.');
    } finally {
      setIsLoading(false);
    }
  };

  const addFeed = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetchWithAuth('/api/sync/feeds', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newFeed)
      });
      if (res.ok) {
        setNewFeed({ ...newFeed, url: '' });
        fetchData();
      }
    } catch (err) {
      setError('Nu s-a putut adăuga feed-ul.');
    }
  };

  const handleManualBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await fetchWithAuth('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(manualBookingData)
      });
      if (res.ok) {
        setIsManualBookingOpen(false);
        setManualBookingData({
          name: '',
          email: 'manual@booking.com',
          phone: '',
          checkIn: '',
          checkOut: '',
          roomType: rooms[0]?.type || 'Standard',
          roomNumber: rooms[0]?.id || '1',
          guests: 2
        });
        fetchData();
      } else {
        const data = await res.json();
        alert(data.error || 'Eroare la adăugarea rezervării.');
      }
    } catch (err) {
      setError('Eroare la adăugarea rezervării manuale.');
    } finally {
      setIsLoading(false);
    }
  };

  const deleteFeed = async (id: number) => {
    try {
      await fetchWithAuth(`/api/sync/feeds/${id}`, { method: 'DELETE' });
      setFeedToDelete(null);
      fetchData();
    } catch (err) {
      setError('Nu s-a putut șterge feed-ul.');
    }
  };

  const updateStatus = async (id: number, status: string) => {
    try {
      const response = await fetchWithAuth(`/api/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (response.ok) fetchData();
    } catch (err) {
      console.error('Update error:', err);
    }
  };

  const deleteBooking = async (id: number) => {
    try {
      const response = await fetchWithAuth(`/api/bookings/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        setSelectedBooking(null);
        setBookingToDelete(null);
        fetchData();
      }
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('ro-RO', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleString('ro-RO', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getBookingForDateAndRoom = (date: Date, roomId: string) => {
    const dateStr = date.toISOString().split('T')[0];
    
    const local = localBookings.find(b => 
      b.roomNumber === roomId && 
      b.status !== 'cancelled' &&
      dateStr >= b.checkIn && 
      dateStr < b.checkOut
    );
    if (local) return { type: 'local', data: local };

    const external = externalBookings.find(b => 
      b.roomNumber === roomId && 
      dateStr >= b.checkIn && 
      dateStr < b.checkOut
    );
    if (external) return { type: 'external', data: external };

    return null;
  };

  const isToday = (day: number, month: number, year: number) => {
    const today = new Date();
    return today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
  };

  const months = [
    'Ianuarie', 'Februarie', 'Martie', 'Aprilie', 'Mai', 'Iunie',
    'Iulie', 'August', 'Septembrie', 'Octombrie', 'Noiembrie', 'Decembrie'
  ];

  const daysInSelectedMonth = getDaysInMonth(selectedMonth, selectedYear);
  const daysArray = Array.from({ length: daysInSelectedMonth }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-paper p-4 md:p-12 font-sans relative">
      <div className="max-w-full mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 md:mb-12 gap-6">
          <div className="w-full md:w-auto">
            <button 
              onClick={onBack}
              className="flex items-center gap-2 bg-white text-ink/60 hover:text-ink px-4 py-2 rounded-xl transition-all mb-4 md:mb-6 uppercase text-[9px] md:text-[10px] font-bold tracking-widest group border border-ink/5 shadow-sm"
            >
              <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Înapoi la Site
            </button>
            <h1 className="text-3xl md:text-5xl font-serif text-ink">Panou Administrare</h1>
            <p className="text-ink/60 mt-2 text-sm md:text-base">Gestionați toate cele 13 unități de cazare (10 Standard, 2 Apartamente, 1 Duplex).</p>
            {lastSync && (
              <p className="text-[9px] md:text-[10px] text-emerald-600 font-bold uppercase tracking-widest mt-2 flex items-center gap-2">
                <CheckCircle size={12} /> Ultima sincronizare: {formatDateTime(lastSync)}
              </p>
            )}
          </div>
          
          <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
            <button 
              onClick={() => setIsManualBookingOpen(true)}
              className="flex items-center justify-center gap-2 bg-ink text-white px-6 py-3 rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-gold transition-all shadow-lg"
            >
              <Plus size={14} />
              Rezervare Manuală
            </button>
            <button 
              onClick={triggerSync}
              className="flex items-center justify-center gap-2 bg-gold text-white px-6 py-3 rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-ink transition-all shadow-lg shadow-gold/20"
            >
              <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
              Sincronizează Acum
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          <button 
            onClick={() => setView('calendar')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${view === 'calendar' ? 'bg-ink text-white' : 'bg-white text-ink/40 hover:text-ink'}`}
          >
            <Calendar size={14} /> Grid Camere (Tape Chart)
          </button>
          <button 
            onClick={() => setView('list')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${view === 'list' ? 'bg-ink text-white' : 'bg-white text-ink/40 hover:text-ink'}`}
          >
            <List size={14} /> Listă Rezervări
          </button>
          <button 
            onClick={() => setView('sync')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${view === 'sync' ? 'bg-ink text-white' : 'bg-white text-ink/40 hover:text-ink'}`}
          >
            <Globe size={14} /> Sincronizare Feeds
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-8 flex items-center gap-3">
            <XCircle size={20} />
            {error}
          </div>
        )}

        {view === 'calendar' && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-4 bg-white p-6 rounded-3xl border border-ink/5 shadow-sm">
              <div className="space-y-2 min-w-[150px]">
                <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Luna</label>
                <select 
                  value={selectedMonth}
                  onChange={e => setSelectedMonth(parseInt(e.target.value))}
                  className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20"
                >
                  {months.map((m, i) => (
                    <option key={m} value={i}>{m}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2 min-w-[120px]">
                <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Anul</label>
                <select 
                  value={selectedYear}
                  onChange={e => setSelectedYear(parseInt(e.target.value))}
                  className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20"
                >
                  {[2025, 2026, 2027].map(y => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-ink/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-paper">
                      <th className="p-4 text-left text-[10px] uppercase tracking-widest font-bold text-ink/40 border-r border-ink/5 sticky left-0 bg-paper z-10 min-w-[180px]">Unitate</th>
                      {daysArray.map(d => (
                        <th 
                          key={d} 
                          className={`p-2 text-center text-[10px] font-bold border-r border-ink/5 min-w-[40px] ${isToday(d, selectedMonth, selectedYear) ? 'bg-gold/20 text-gold' : 'text-ink/40'}`}
                        >
                          {d}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/5">
                    {rooms.map(room => (
                      <tr key={room.id} className="hover:bg-paper/30 transition-colors">
                        <td className="p-4 text-sm font-serif text-ink border-r border-ink/5 sticky left-0 bg-white z-10">{room.name}</td>
                        {daysArray.map(d => {
                          const date = new Date(selectedYear, selectedMonth, d);
                          const booking = getBookingForDateAndRoom(date, room.id);
                          const today = isToday(d, selectedMonth, selectedYear);
                          return (
                            <td 
                              key={d} 
                              onClick={() => booking && setSelectedBooking(booking)}
                              className={`p-0 border-r border-ink/5 h-12 relative group cursor-pointer ${today ? 'bg-gold/5' : ''}`}
                            >
                              {booking && (
                                <div className={`absolute inset-1 rounded-md flex items-center justify-center transition-transform group-hover:scale-105 ${
                                  booking.type === 'local' ? 'bg-gold' : 'bg-ink/10'
                                }`}>
                                  {booking.type === 'local' && <div className="w-1 h-1 bg-white rounded-full"></div>}
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex gap-6 justify-center text-[10px] uppercase tracking-widest font-bold text-ink/40 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-paper border border-ink/5 rounded-sm"></div> Disponibil
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gold rounded-sm"></div> Rezervare Site
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-ink/10 rounded-sm"></div> Rezervare Externă
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gold/20 rounded-sm"></div> Azi
              </div>
            </div>
          </div>
        )}

        {view === 'list' && (
          <div className="grid grid-cols-1 gap-4 md:gap-6">
            {localBookings.length === 0 && externalBookings.length === 0 && !isLoading && (
              <div className="bg-white rounded-3xl p-12 md:p-24 text-center shadow-sm border border-ink/5">
                <Calendar size={48} className="md:size-64 mx-auto text-ink/10 mb-6" />
                <h3 className="text-xl md:text-2xl font-serif text-ink mb-2">Nicio rezervare momentan</h3>
              </div>
            )}
            
            {localBookings.map((booking) => (
              <motion.div 
                key={`local-${booking.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-sm border border-ink/5 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col lg:flex-row justify-between gap-6 md:gap-8">
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    <div className="space-y-1">
                      <p className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
                        <User size={12} /> Client (Site)
                      </p>
                      <p className="text-base md:text-lg font-serif text-ink">{booking.name}</p>
                      <p className="text-[10px] md:text-xs text-gold">{booking.roomNumber ? rooms.find(r => r.id === booking.roomNumber)?.name : booking.roomType}</p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
                        <Calendar size={12} /> Perioadă
                      </p>
                      <p className="font-bold text-ink">{formatDate(booking.checkIn)} - {formatDate(booking.checkOut)}</p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
                        <Phone size={12} /> Contact
                      </p>
                      <a href={`tel:${booking.phone}`} className="text-sm text-ink/60 hover:text-gold transition-colors">{booking.phone}</a>
                    </div>

                    <div className="space-y-1">
                      <p className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
                        <Clock size={12} /> Status
                      </p>
                      <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                        booking.status === 'pending' ? 'bg-amber-100 text-amber-600' : 
                        booking.status === 'rejected' ? 'bg-red-100 text-red-600' :
                        'bg-emerald-100 text-emerald-600'
                      }`}>
                        {booking.status === 'pending' ? 'În așteptare' : 
                         booking.status === 'rejected' ? 'Refuzată' : 'Confirmată'}
                      </span>
                    </div>
                  </div>

                  <div className="flex lg:flex-col justify-end gap-3 border-t lg:border-t-0 lg:border-l border-ink/5 pt-6 lg:pt-0 lg:pl-8">
                    {booking.status === 'pending' ? (
                      <div className="flex gap-2">
                        <button 
                          onClick={() => updateStatus(booking.id, 'confirmed')}
                          className="bg-emerald-500 text-white px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-emerald-600 transition-colors"
                        >
                          Confirmă
                        </button>
                        <button 
                          onClick={() => updateStatus(booking.id, 'rejected')}
                          className="border border-ink/10 text-ink/60 px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-paper transition-colors"
                        >
                          Refuză
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => updateStatus(booking.id, 'pending')}
                        className="border border-emerald-100 text-emerald-500 px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-emerald-50 transition-colors"
                      >
                        În așteptare
                      </button>
                    )}
                    <button 
                      onClick={() => setBookingToDelete(booking.id)}
                      className="border border-red-100 text-red-500 px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <Trash2 size={14} /> Șterge
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {view === 'sync' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-ink/5">
                <h3 className="text-xl font-serif text-ink mb-6">Adaugă Sursă iCal</h3>
                <form onSubmit={addFeed} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Unitate Specifică</label>
                    <select 
                      value={newFeed.roomNumber}
                      onChange={e => {
                        const room = rooms.find(r => r.id === e.target.value);
                        setNewFeed({...newFeed, roomNumber: e.target.value, roomType: room?.type || 'Standard'});
                      }}
                      className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20"
                    >
                      {rooms.map(r => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Platformă</label>
                    <select 
                      value={newFeed.platformName}
                      onChange={e => setNewFeed({...newFeed, platformName: e.target.value})}
                      className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20"
                    >
                      <option value="Booking.com">Booking.com</option>
                      <option value="Travelminit">Travelminit</option>
                      <option value="Turist Info">Turist Info</option>
                      <option value="Airbnb">Airbnb</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">URL iCal</label>
                    <input 
                      required
                      type="url"
                      placeholder="https://platforma.com/export/calendar.ics"
                      value={newFeed.url}
                      onChange={e => setNewFeed({...newFeed, url: e.target.value})}
                      className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-ink text-white py-4 rounded-xl uppercase text-[10px] font-bold tracking-widest hover:bg-gold transition-all"
                  >
                    Adaugă Feed
                  </button>
                </form>
              </div>

              <div className="bg-gold/5 rounded-3xl p-8 border border-gold/10">
                <h4 className="text-sm font-bold uppercase tracking-widest text-gold mb-4">Ghid Sincronizare</h4>
                <div className="space-y-4 text-xs text-ink/60 leading-relaxed">
                  <p>
                    <strong className="text-ink">Booking.com:</strong> Mergeți la Calendar &gt; Sincronizare Calendar &gt; Exportați calendarul.
                  </p>
                  <p>
                    <strong className="text-ink">Airbnb:</strong> Calendar &gt; Setări disponibilitate &gt; Exportați calendarul.
                  </p>
                  <p>
                    <strong className="text-ink">Travelminit:</strong> Administrare &gt; Sincronizare iCal &gt; Copiați link-ul de export.
                  </p>
                  <p className="pt-2 italic">
                    Sincronizarea se face automat la fiecare 30 de minute sau manual folosind butonul de sus.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-ink/5">
                <h3 className="text-xl font-serif text-ink mb-6">Feeds Active</h3>
                <div className="space-y-4">
                  {feeds.length === 0 ? (
                    <p className="text-ink/40 text-sm italic">Niciun feed configurat.</p>
                  ) : (
                    feeds.map(feed => (
                      <div key={feed.id} className="flex items-center justify-between p-4 bg-paper rounded-2xl border border-ink/5">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                            <LinkIcon size={18} />
                          </div>
                          <div>
                            <p className="font-bold text-ink text-sm">{feed.platformName}</p>
                            <p className="text-[10px] uppercase tracking-widest text-ink/40">{rooms.find(r => r.id === feed.roomNumber)?.name || feed.roomType}</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => setFeedToDelete(feed.id)}
                          className="text-red-400 hover:text-red-600 p-2 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Booking Details Modal */}
      <AnimatePresence>
        {selectedBooking && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ink/80 backdrop-blur-sm" 
              onClick={() => setSelectedBooking(null)} 
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-md rounded-3xl p-6 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedBooking(null)}
                className="absolute top-4 md:top-6 right-4 md:right-6 text-ink/20 hover:text-ink transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="mb-6 md:mb-8">
                <span className={`inline-block px-3 py-1 rounded-full text-[8px] md:text-[9px] font-bold uppercase tracking-widest mb-3 md:mb-4 ${
                  selectedBooking.type === 'local' ? 'bg-gold/10 text-gold' : 'bg-ink/10 text-ink/60'
                }`}>
                  {selectedBooking.type === 'local' ? 'Rezervare Site' : `Extern: ${selectedBooking.data.platformName}`}
                </span>
                <h3 className="text-xl md:text-2xl font-serif text-ink">
                  {selectedBooking.type === 'local' ? selectedBooking.data.name : selectedBooking.data.summary || 'Rezervare Externă'}
                </h3>
              </div>

              <div className="space-y-4 md:space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-paper flex items-center justify-center text-gold">
                    <Calendar size={16} />
                  </div>
                  <div>
                    <p className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold text-ink/40">Perioadă</p>
                    <p className="text-xs md:text-sm font-bold text-ink">{formatDate(selectedBooking.data.checkIn)} - {formatDate(selectedBooking.data.checkOut)}</p>
                  </div>
                </div>

                {selectedBooking.type === 'local' && (
                  <>
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-paper flex items-center justify-center text-gold">
                        <Phone size={16} />
                      </div>
                      <div>
                        <p className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold text-ink/40">Contact</p>
                        <p className="text-xs md:text-sm font-bold text-ink">{selectedBooking.data.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-paper flex items-center justify-center text-gold">
                        <Mail size={16} />
                      </div>
                      <div>
                        <p className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold text-ink/40">Email</p>
                        <p className="text-xs md:text-sm font-bold text-ink">{selectedBooking.data.email}</p>
                      </div>
                    </div>
                  </>
                )}

                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-paper flex items-center justify-center text-gold">
                    <TableIcon size={16} />
                  </div>
                  <div>
                    <p className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold text-ink/40">Unitate</p>
                    <p className="text-xs md:text-sm font-bold text-ink">{rooms.find(r => r.id === selectedBooking.data.roomNumber)?.name || selectedBooking.data.roomNumber}</p>
                  </div>
                </div>
              </div>

              {selectedBooking.type === 'local' && (
                <div className="mt-8 md:mt-10 pt-6 md:pt-8 border-t border-ink/5 flex flex-col sm:flex-row gap-3">
                  <button 
                    onClick={() => setBookingToDelete(selectedBooking.data.id)}
                    className="flex-1 border border-red-100 text-red-500 py-3 rounded-xl text-[9px] md:text-[10px] font-bold uppercase tracking-widest hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 size={14} /> Șterge
                  </button>
                  {selectedBooking.data.status === 'pending' && (
                    <div className="flex-[2] flex gap-2">
                      <button 
                        onClick={() => {
                          updateStatus(selectedBooking.data.id, 'confirmed');
                          setSelectedBooking(null);
                        }}
                        className="flex-1 bg-emerald-500 text-white py-3 rounded-xl text-[9px] md:text-[10px] font-bold uppercase tracking-widest hover:bg-emerald-600 transition-colors"
                      >
                        Confirmă
                      </button>
                      <button 
                        onClick={() => {
                          updateStatus(selectedBooking.data.id, 'rejected');
                          setSelectedBooking(null);
                        }}
                        className="flex-1 border border-ink/10 text-ink/60 py-3 rounded-xl text-[9px] md:text-[10px] font-bold uppercase tracking-widest hover:bg-paper transition-colors"
                      >
                        Refuză
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Manual Booking Modal */}
      <AnimatePresence>
        {isManualBookingOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ink/80 backdrop-blur-sm" 
              onClick={() => setIsManualBookingOpen(false)} 
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-3xl p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setIsManualBookingOpen(false)}
                className="absolute top-6 right-6 text-ink/20 hover:text-ink transition-colors"
              >
                <X size={20} />
              </button>
              
              <h3 className="text-2xl font-serif text-ink mb-8">Rezervare Manuală</h3>

              <form onSubmit={handleManualBooking} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Nume Client</label>
                    <input 
                      required
                      type="text"
                      value={manualBookingData.name}
                      onChange={e => setManualBookingData({...manualBookingData, name: e.target.value})}
                      className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20"
                      placeholder="Ex: Rezervare Telefon"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Telefon</label>
                    <input 
                      required
                      type="tel"
                      value={manualBookingData.phone}
                      onChange={e => setManualBookingData({...manualBookingData, phone: e.target.value})}
                      className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20"
                      placeholder="07xx xxx xxx"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Check-In</label>
                    <input 
                      required
                      type="date"
                      value={manualBookingData.checkIn}
                      onChange={e => setManualBookingData({...manualBookingData, checkIn: e.target.value})}
                      className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Check-Out</label>
                    <input 
                      required
                      type="date"
                      value={manualBookingData.checkOut}
                      onChange={e => setManualBookingData({...manualBookingData, checkOut: e.target.value})}
                      className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Unitate</label>
                    <select 
                      value={manualBookingData.roomNumber}
                      onChange={e => {
                        const room = rooms.find(r => r.id === e.target.value);
                        setManualBookingData({...manualBookingData, roomNumber: e.target.value, roomType: room?.type || 'Standard'});
                      }}
                      className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20"
                    >
                      {rooms.map(r => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Oaspeți</label>
                    <input 
                      required
                      type="number"
                      min="1"
                      max="6"
                      value={manualBookingData.guests}
                      onChange={e => setManualBookingData({...manualBookingData, guests: parseInt(e.target.value)})}
                      className="w-full bg-paper border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-gold/20"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-ink text-white py-4 rounded-xl uppercase text-xs font-bold tracking-widest hover:bg-gold transition-all flex items-center justify-center gap-3"
                >
                  {isLoading ? <RefreshCw className="animate-spin" size={16} /> : <Plus size={16} />}
                  Adaugă Rezervare
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {bookingToDelete !== null && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ink/80 backdrop-blur-sm" 
              onClick={() => setBookingToDelete(null)} 
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-sm rounded-3xl p-8 shadow-2xl text-center"
            >
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trash2 size={32} />
              </div>
              <h3 className="text-xl font-serif text-ink mb-2">Șterge Rezervarea?</h3>
              <p className="text-ink/60 text-sm mb-8">Această acțiune este ireversibilă și va elimina rezervarea din baza de date.</p>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setBookingToDelete(null)}
                  className="flex-1 border border-ink/5 text-ink/60 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-paper transition-colors"
                >
                  Anulează
                </button>
                <button 
                  onClick={() => deleteBooking(bookingToDelete)}
                  className="flex-1 bg-red-500 text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20"
                >
                  Șterge
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Feed Delete Confirmation Modal */}
      <AnimatePresence>
        {feedToDelete !== null && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ink/80 backdrop-blur-sm" 
              onClick={() => setFeedToDelete(null)} 
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-sm rounded-3xl p-8 shadow-2xl text-center"
            >
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trash2 size={32} />
              </div>
              <h3 className="text-xl font-serif text-ink mb-2">Șterge Feed?</h3>
              <p className="text-ink/60 text-sm mb-8">Sincronizarea pentru această cameră de pe această platformă va fi oprită.</p>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setFeedToDelete(null)}
                  className="flex-1 border border-ink/5 text-ink/60 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-paper transition-colors"
                >
                  Anulează
                </button>
                <button 
                  onClick={() => deleteFeed(feedToDelete)}
                  className="flex-1 bg-red-500 text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20"
                >
                  Șterge
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
