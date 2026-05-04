import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export const FacebookSection = () => {
  const { t } = useLanguage();
  
  const fbImages = [
    '/POZE FLUX/exterior 1.59.23.jpeg',
    '/POZE FLUX/curte.jpg',
    '/POZE FLUX/loc de joaca 1.00.37.jpeg',
    '/POZE FLUX/aparatament 2.jpg',
    '/POZE FLUX/duplex 3.jpg'
  ];

  return (
    <section className="py-20 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-7xl font-serif text-ink mb-12 md:mb-16">
          {t('facebook.title')}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
          {fbImages.map((url, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 0.98 }}
              className="aspect-[4/3] rounded-xl md:rounded-2xl overflow-hidden shadow-lg"
            >
              <img 
                src={url} 
                alt={`Vila Flux Facebook ${i}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
        <a 
          href="https://www.facebook.com/vilaflux/photos?locale=ro_RO" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block mt-10 md:mt-12 text-gold font-bold uppercase text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.4em] hover:text-ink transition-colors"
        >
          {t('facebook.viewMore')}
        </a>
      </div>
    </section>
  );
};
