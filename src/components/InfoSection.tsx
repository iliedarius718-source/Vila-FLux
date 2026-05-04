import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { BOOKING_URL } from '../constants';

export const InfoSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-40 bg-paper overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-24 md:mb-40">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="uppercase text-gold text-[10px] md:text-xs tracking-[0.3em] md:tracking-[0.4em] font-bold mb-4 md:mb-6 block">
              {t('info.experience')}
            </span>
            <h2 className="text-4xl md:text-7xl font-serif text-ink mb-6 md:mb-8 leading-tight">
              {t('info.roadToSea')}
            </h2>
            <p className="text-ink/60 text-base md:text-lg leading-relaxed max-w-lg mb-8 md:mb-12">
              {t('info.roadToSeaDesc')}
            </p>
            <motion.div 
              initial={{ opacity: 0, scale: 1.1 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img 
                src="/POZE FLUX/exterior 1.59.23.jpeg" 
                alt="Vila Flux Exterior"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:pt-40"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 1.1 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl mb-8 md:mb-12"
            >
              <img 
                src="/POZE FLUX/curte 4.59.47.jpeg" 
                alt="Vila Flux Relaxare"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <h3 className="text-2xl md:text-4xl font-serif text-ink mb-4 md:mb-6">
              {t('info.peaceAndRelax')}
            </h3>
            <p className="text-ink/60 text-sm md:text-base leading-relaxed max-w-md">
              {t('info.peaceAndRelaxDesc')}
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <h2 className="text-3xl md:text-5xl font-serif text-ink mb-6 md:mb-8">
              {t('info.atHand')}
            </h2>
            <h4 className="text-lg md:text-xl font-serif italic text-gold mb-4 md:mb-6">
              {t('info.atHandSub')}
            </h4>
            <p className="text-ink/60 text-sm md:text-base leading-relaxed mb-8">
              {t('info.atHandDesc')}
            </p>
            <a 
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink font-bold uppercase text-[10px] tracking-[0.3em] flex items-center gap-4 group"
            >
              {t('info.checkAvailability')} 
              <span className="w-12 h-[1px] bg-ink group-hover:w-16 transition-all"></span>
            </a>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="/POZE FLUX/azlezzi.jpg" 
                alt="Mamaia Nord Plajă"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
