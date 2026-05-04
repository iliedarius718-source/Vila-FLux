import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Service } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface ServiceModalProps {
  service: Service | null;
  onClose: () => void;
}

export const ServiceModal = ({ service, onClose }: ServiceModalProps) => {
  const { t } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    setCurrentImageIndex(0);
  }, [service?.id]);

  if (!service) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % service.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + service.images.length) % service.images.length);
  };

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
          className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-[2rem] shadow-2xl flex flex-col"
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm text-ink flex items-center justify-center hover:bg-gold hover:text-white transition-all shadow-lg"
          >
            <X size={20} />
          </button>

          <div className="flex flex-col lg:flex-row h-full">
            {/* Image Section */}
            <div className="lg:w-3/5 relative bg-paper aspect-[4/3]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImageIndex}
                  src={service.images[currentImageIndex]}
                  alt={t(`services.${service.id}.title`)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>

              {service.images.length > 1 && (
                <>
                  <button 
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-ink transition-all"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button 
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-ink transition-all"
                  >
                    <ChevronRight size={20} />
                  </button>
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                    {service.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentImageIndex(i)}
                        className={`w-1.5 h-1.5 rounded-full transition-all ${currentImageIndex === i ? 'bg-white w-4' : 'bg-white/40'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Content Section */}
            <div className="lg:w-2/5 p-8 md:p-12 overflow-y-auto">
              <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
                Vila Flux Services
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-ink mb-6">
                {t(`services.${service.id}.title`)}
              </h2>
              
              <div className="w-12 h-1 bg-gold mb-8 rounded-full" />

              <p className="text-ink/70 text-base leading-relaxed mb-8">
                {t(`services.${service.id}.longDescription`)}
              </p>

              <div className="grid grid-cols-1 gap-4">
                <div className="p-4 bg-paper rounded-2xl border border-ink/5">
                  <p className="text-ink/40 text-[10px] uppercase tracking-widest font-bold mb-1">{t('services.availabilityLabel')}</p>
                  <p className="text-ink text-sm">{t('services.availabilityValue')}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
