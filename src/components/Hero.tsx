import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BOOKING_URL } from '../constants';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero = ({ onOpenBooking }: HeroProps) => {
  const { t, language } = useLanguage();

  const formatDate = (date: Date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${month}.${day}.${year}`;
  };

  const today = new Date();
  const checkOutDate = new Date();
  checkOutDate.setDate(today.getDate() + 3);

  return (
    <section className="relative min-h-screen lg:h-screen w-full overflow-hidden bg-ink flex items-center">
      <div className="absolute inset-0">
        <img 
          src="/POZE FLUX/exterior 2.02.33.jpeg" 
          alt="Vila Flux Exterior"
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink/80"></div>
      </div>

      <div className="relative w-full container mx-auto px-6 pt-32 pb-48 md:pt-20 md:pb-64 flex flex-col justify-center items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-4xl"
        >
          <span className="uppercase text-gold text-[10px] md:text-xs tracking-[0.3em] md:tracking-[0.4em] font-bold mb-4 md:mb-6 block">
            {t('hero.subtitle')}
          </span>
          <h1 className="text-white text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-serif leading-tight md:leading-none mb-6 md:mb-8">
            {t('hero.title')}
          </h1>
          <p className="text-white/80 text-base md:text-xl font-light max-w-2xl mx-auto mb-4 leading-relaxed text-balance">
            {t('hero.description')}
          </p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center justify-center gap-2 mb-4 md:mb-6 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-full w-fit mx-auto"
          >
            <CheckCircle2 className="text-emerald-400" size={14} />
            <span className="text-white/90 text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold">
              {t('hero.verified')}
            </span>
          </motion.div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onOpenBooking}
              className="bg-gold text-white px-8 md:px-10 py-4 md:py-5 rounded-full uppercase text-[10px] md:text-xs font-bold tracking-[0.2em] hover:bg-white hover:text-ink transition-all shadow-xl"
            >
              {t('booking.bookDirect')}
            </button>
            <a 
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 md:px-10 py-4 md:py-5 rounded-full uppercase text-[10px] md:text-xs font-bold tracking-[0.2em] hover:bg-white hover:text-ink transition-all"
            >
              Booking.com
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-32 lg:absolute lg:bottom-0 w-full max-w-6xl px-0 md:px-6"
        >
          <button 
            onClick={onOpenBooking}
            className="w-full"
          >
            <div className="glass rounded-2xl md:rounded-3xl p-6 md:p-8 flex flex-col lg:flex-row items-center gap-6 lg:gap-12 hover:bg-white/10 transition-all">
              <div className="flex-1 w-full flex items-center gap-4 border-b lg:border-b-0 lg:border-r border-white/10 pb-4 lg:pb-0 lg:pr-8">
                <Calendar className="text-gold" size={18} />
                <div className="text-left">
                  <p className="text-white/40 text-[9px] uppercase tracking-widest mb-1">{t('hero.checkIn')}</p>
                  <p className="text-white text-base md:text-lg font-medium">{formatDate(today)}</p>
                </div>
              </div>
              <div className="flex-1 w-full flex items-center gap-4 border-b lg:border-b-0 lg:border-r border-white/10 pb-4 lg:pb-0 lg:pr-8">
                <Calendar className="text-gold" size={18} />
                <div className="text-left">
                  <p className="text-white/40 text-[9px] uppercase tracking-widest mb-1">{t('hero.checkOut')}</p>
                  <p className="text-white text-base md:text-lg font-medium">{formatDate(checkOutDate)}</p>
                </div>
              </div>
              <div className="flex-1 w-full flex items-center gap-4">
                <Users className="text-gold" size={18} />
                <div className="text-left">
                  <p className="text-white/40 text-[9px] uppercase tracking-widest mb-1">{t('hero.guests')}</p>
                  <p className="text-white text-sm font-medium">{t('hero.adults')}</p>
                </div>
              </div>
              <div className="w-full lg:w-auto bg-white text-ink px-8 py-4 rounded-xl uppercase text-[10px] font-bold tracking-widest hover:bg-gold hover:text-white transition-all text-center">
                {t('hero.checkAvailability')}
              </div>
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
