import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ROOMS, Room } from '../types';
import { Users, Maximize, DoorOpen, BedDouble, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { RoomModal } from './RoomModal';

export const RoomTabs = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'Toate' | 'Standard' | 'Duplex' | 'Apartment'>('Toate');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const filteredRooms = activeTab === 'Toate' 
    ? ROOMS 
    : ROOMS.filter(room => room.category === activeTab);

  const tabs = [
    { id: 'Toate', label: t('rooms.categories.all') },
    { id: 'Standard', label: t('rooms.categories.standard') },
    { id: 'Duplex', label: t('rooms.categories.duplex') },
    { id: 'Apartment', label: t('rooms.categories.apartment') }
  ];

  return (
    <section className="py-24 bg-paper" id="rooms">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <span className="uppercase text-gold text-xs tracking-[0.4em] font-bold mb-6 block">
              {t('rooms.subtitle')}
            </span>
            <h2 className="text-5xl md:text-6xl font-serif text-ink leading-tight">
              {t('rooms.title')}
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-3 rounded-full uppercase text-[10px] font-bold tracking-widest transition-all ${
                  activeTab === tab.id 
                    ? 'bg-ink text-white' 
                    : 'bg-white text-ink/40 hover:text-ink hover:bg-white/80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:gap-12">
          <AnimatePresence mode="wait">
            {filteredRooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8 items-stretch bg-white rounded-3xl overflow-hidden hover:shadow-xl transition-all"
              >
                <div className="lg:col-span-7 relative overflow-hidden aspect-[4/3]">
                  <img 
                    src={room.images[0]} 
                    alt={t(`rooms.${room.category.toLowerCase()}.name`)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 md:top-6 md:left-6">
                    <span className="bg-white/90 backdrop-blur-sm text-ink px-3 py-1.5 md:px-4 md:py-2 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest">
                      {t(`rooms.categories.${room.category.toLowerCase()}`)}
                    </span>
                  </div>
                </div>
                
                <div className="lg:col-span-5 p-6 sm:p-8 md:p-12 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-ink mb-4 md:mb-6">
                      {t(`rooms.${room.category.toLowerCase()}.name`)}
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
                      <div className="flex items-center gap-2 md:gap-3 text-ink/60">
                        <Users size={14} className="text-gold" />
                        <span className="text-[11px] md:text-xs">{t('rooms.guests')}: {t(`rooms.${room.category.toLowerCase()}.guestsValue`)}</span>
                      </div>
                      <div className="flex items-center gap-2 md:gap-3 text-ink/60">
                        <Maximize size={14} className="text-gold" />
                        <span className="text-[11px] md:text-xs">{t('rooms.area')}: {t(`rooms.${room.category.toLowerCase()}.areaValue`)}</span>
                      </div>
                      <div className="flex items-center gap-2 md:gap-3 text-ink/60">
                        <DoorOpen size={14} className="text-gold" />
                        <span className="text-[11px] md:text-xs">{t('rooms.rooms')}: {t(`rooms.${room.category.toLowerCase()}.roomsValue`)}</span>
                      </div>
                      <div className="flex items-center gap-2 md:gap-3 text-ink/60">
                        <BedDouble size={14} className="text-gold" />
                        <span className="text-[11px] md:text-xs truncate">{t('rooms.bed')}: {t(`rooms.${room.category.toLowerCase()}.bedValue`)}</span>
                      </div>
                    </div>

                    <p className="text-ink/60 text-xs md:text-sm leading-relaxed mb-6 md:mb-8">
                      {t(`rooms.${room.category.toLowerCase()}.description`)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-6 md:pt-8 border-t border-ink/5">
                    <button 
                      onClick={() => setSelectedRoom(room)}
                      className="text-ink font-bold uppercase text-[9px] md:text-[10px] tracking-[0.1em] md:tracking-[0.2em] flex items-center gap-2 hover:text-gold transition-colors"
                    >
                      {t('rooms.viewDetails')} <ChevronRight size={12} />
                    </button>
                    <a 
                      href={room.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-ink text-white px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl uppercase text-[9px] md:text-[10px] font-bold tracking-widest hover:bg-gold transition-all"
                    >
                      {t('rooms.bookNow')}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <RoomModal 
        room={selectedRoom} 
        onClose={() => setSelectedRoom(null)} 
      />
    </section>
  );
};
