import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const PromoModal = () => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000); // Show after 2 seconds
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('hasSeenPromo', 'true');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      handleClose();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-ink/60 backdrop-blur-md"
            onClick={handleClose}
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white w-full max-w-2xl rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
          >
            <button 
              onClick={handleClose}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white md:text-ink hover:bg-gold hover:text-white transition-all flex items-center justify-center"
            >
              <X size={18} />
            </button>

            {/* Image Side */}
            <div className="md:w-5/12 relative h-48 md:h-auto">
              <img 
                src="/POZE FLUX/exterior 1.59.23.jpeg" 
                alt="Vila Flux Promo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-white/10"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles size={16} className="text-gold" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Oferte Exclusive</span>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="md:w-7/12 p-8 md:p-12 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <span className="text-gold font-bold uppercase text-[10px] tracking-[0.3em] mb-4 block">
                      {language === 'RO' ? 'Membru Vila Flux' : 'Vila Flux Member'}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-serif text-ink mb-4 leading-tight">
                      {language === 'RO' 
                        ? 'Vrei oferte exclusive?' 
                        : 'Want exclusive offers?'}
                    </h2>
                    <p className="text-ink/60 text-sm md:text-base mb-8 leading-relaxed">
                      {language === 'RO' 
                        ? 'Abonează-te la newsletter-ul nostru și fii primul care află despre ofertele speciale și evenimentele de la malul mării.' 
                        : 'Subscribe to our newsletter and be the first to know about special offers and events by the seaside.'}
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/20" size={18} />
                        <input 
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={language === 'RO' ? 'Adresa ta de email' : 'Your email address'}
                          className="w-full bg-paper border-none rounded-2xl pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-gold/20 transition-all"
                        />
                      </div>
                      <button 
                        type="submit"
                        className="w-full bg-ink text-white py-4 rounded-2xl uppercase text-[10px] font-bold tracking-widest hover:bg-gold transition-all flex items-center justify-center gap-2 shadow-xl shadow-ink/10"
                      >
                        {language === 'RO' ? 'Mă abonez' : 'Subscribe'}
                        <ArrowRight size={14} />
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h3 className="text-2xl font-serif text-ink mb-4">
                      {language === 'RO' ? 'Te-ai abonat cu succes!' : 'Successfully subscribed!'}
                    </h3>
                    <p className="text-ink/60 text-sm leading-relaxed">
                      {language === 'RO' 
                        ? 'Vei primi noutățile noastre în curând. Te așteptăm la mare!' 
                        : 'You will receive our news soon. We look forward to seeing you at the sea!'}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
