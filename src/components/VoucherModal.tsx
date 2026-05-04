import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface VoucherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VoucherModal = ({ isOpen, onClose }: VoucherModalProps) => {
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {isOpen && (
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
            className="relative bg-white w-full max-w-2xl overflow-hidden rounded-[2rem] shadow-2xl p-8 md:p-12"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-paper text-ink flex items-center justify-center hover:bg-gold hover:text-white transition-all"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-8">
                <CreditCard className="text-gold" size={40} />
              </div>
              
              <span className="uppercase text-gold text-xs tracking-[0.4em] font-bold mb-4 block">
                {t('services.benefitsTitle')}
              </span>
              
              <h2 className="text-3xl md:text-4xl font-serif text-ink mb-8">
                {t('services.benefits.vouchers.title')}
              </h2>
              
              <p className="text-ink/60 text-lg leading-relaxed mb-10">
                {t('services.benefits.vouchers.longDescription')}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                {['Edenred', 'Pluxee / Sodexo', 'UP Romania'].map((brand) => (
                  <div key={brand} className="bg-paper p-4 rounded-2xl border border-ink/5 flex items-center justify-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-500" />
                    <span className="text-sm font-bold text-ink/80">{brand}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
