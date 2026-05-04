import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Logo } from './Logo';
import { BOOKING_URL } from '../constants';

interface HeaderProps {
  onOpenBooking: () => void;
}

export const Header = ({ onOpenBooking }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: t('nav.rooms'), id: '#rooms' },
    { name: t('nav.services'), id: '#services' },
    { name: t('facilities.title'), id: '#facilities' },
    { name: t('surroundings.title'), id: '#surroundings' },
    { name: t('importantInfo.title'), id: '#rules' },
    { name: t('nav.about'), id: '#about' },
    { name: t('nav.contact'), id: '#contact' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isMenuOpen ? 'bg-ink py-4' : isScrolled ? 'bg-ink/90 backdrop-blur-lg py-3 md:py-4' : 'bg-transparent py-4 md:py-8'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between relative z-50">
        <div className="flex items-center gap-4 md:gap-8">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-3 text-white group"
          >
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-ink transition-all">
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </div>
            <span className="uppercase text-[10px] tracking-[0.2em] font-medium hidden md:block">{t('nav.menu')}</span>
          </button>
        </div>

        <a href="/" className="absolute left-1/2 -translate-x-1/2 scale-75 md:scale-100">
          <Logo light />
        </a>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4 text-white/70 uppercase text-[10px] tracking-widest">
            <button 
              onClick={() => setLanguage('RO')}
              className={`hover:text-white transition-colors ${language === 'RO' ? 'text-white font-bold' : ''}`}
            >
              RO
            </button>
            <span className="w-[1px] h-3 bg-white/20"></span>
            <button 
              onClick={() => setLanguage('EN')}
              className={`hover:text-white transition-colors ${language === 'EN' ? 'text-white font-bold' : ''}`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink flex flex-col items-center justify-start overflow-y-auto pt-44 md:pt-52 lg:pt-40 pb-10"
          >
            <nav className="flex flex-col items-center gap-4 md:gap-6 lg:gap-8 mb-12">
              {[
                { name: t('nav.home'), id: '#' },
                { name: t('nav.rooms'), id: '#rooms' },
                { name: t('nav.services'), id: '#services' },
                { name: t('facilities.title'), id: '#facilities' },
                { name: t('surroundings.title'), id: '#surroundings' },
                { name: t('importantInfo.title'), id: '#rules' },
                { name: t('nav.aboutUs'), id: '#about' },
                { name: t('nav.contact'), id: '#contact' }
              ].map((item) => (
                <motion.a
                  key={item.name}
                  href={item.id}
                  whileHover={{ scale: 1.05, color: '#B89355' }}
                  className="text-white text-2xl md:text-4xl lg:text-5xl font-serif tracking-tight text-center px-6"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col items-center gap-6 md:gap-8 border-t border-white/10 pt-8 md:pt-12 w-full max-w-md">
              <div className="flex items-center gap-4 md:gap-6 text-white/70 uppercase text-[10px] md:text-xs tracking-widest">
                <button 
                  onClick={() => setLanguage('RO')}
                  className={`hover:text-white transition-colors ${language === 'RO' ? 'text-white font-bold' : ''}`}
                >
                  Română
                </button>
                <span className="w-[1px] h-4 bg-white/20"></span>
                <button 
                  onClick={() => setLanguage('EN')}
                  className={`hover:text-white transition-colors ${language === 'EN' ? 'text-white font-bold' : ''}`}
                >
                  English
                </button>
              </div>

              <div className="flex flex-col gap-3 md:gap-4 w-full px-8 md:px-6">
                <button 
                  onClick={() => {
                    onOpenBooking();
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-gold text-white py-3.5 md:py-4 rounded-full uppercase text-[10px] md:text-xs font-bold tracking-[0.2em] hover:bg-white hover:text-ink transition-all"
                >
                  {t('booking.bookDirect')}
                </button>
                <a 
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full border border-white/20 text-white py-3.5 md:py-4 rounded-full uppercase text-[10px] md:text-xs font-bold tracking-[0.2em] hover:bg-white hover:text-ink transition-all text-center"
                >
                  Booking.com
                </a>
              </div>

              <a href="tel:+40720027027" className="flex items-center gap-3 text-white/70 hover:text-gold transition-colors">
                <Phone size={14} className="md:w-4 md:h-4" />
                <span className="text-xs md:text-sm font-medium tracking-widest">+40 720 027 027</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
