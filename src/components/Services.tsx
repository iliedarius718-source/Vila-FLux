import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SERVICES, BENEFITS, Service } from '../types';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ServiceModal } from './ServiceModal';
import { VoucherModal } from './VoucherModal';

export const Services = () => {
  const { t } = useLanguage();
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isVoucherModalOpen, setIsVoucherModalOpen] = useState(false);

  const serviceKeys = ['garden', 'terrace', 'playground'];
  const benefitKeys = ['beach', 'yard', 'vouchers', 'wifi', 'parking', 'housekeeping'];

  return (
    <section className="py-24 bg-white" id="services">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="uppercase text-gold text-xs tracking-[0.4em] font-bold mb-6 block">
            {t('services.subtitle')}
          </span>
          <h2 className="text-5xl md:text-7xl font-serif text-ink mb-8">
            {t('services.title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-32">
          {SERVICES.map((service, index) => (
            <motion.button
              key={service.title}
              onClick={() => setSelectedService(service)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl text-left"
            >
              <img 
                src={service.image} 
                alt={t(`services.${serviceKeys[index]}.title`)}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 w-full p-6 md:p-8">
                <h3 className="text-white text-2xl md:text-3xl font-serif mb-3 md:mb-4 group-hover:text-gold transition-colors">
                  {t(`services.${serviceKeys[index]}.title`)}
                </h3>
                <p className="text-white/60 text-xs md:text-sm leading-relaxed mb-4 md:mb-6 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                  {t(`services.${serviceKeys[index]}.description`)}
                </p>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-gold group-hover:border-gold transition-all">
                  <ArrowRight size={18} />
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        <ServiceModal 
          service={selectedService} 
          onClose={() => setSelectedService(null)} 
        />

        <VoucherModal 
          isOpen={isVoucherModalOpen} 
          onClose={() => setIsVoucherModalOpen(false)} 
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif text-ink mb-12">
              {t('services.benefitsTitle')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
              <div className="space-y-12">
                {BENEFITS.slice(0, 3).map((benefit, idx) => (
                  <div key={benefit.id} className="flex gap-6 group">
                    <span className="text-gold font-serif text-2xl opacity-40 group-hover:opacity-100 transition-opacity shrink-0">
                      {benefit.id}
                    </span>
                    <div>
                      <h4 className="text-xl font-serif text-ink mb-2 group-hover:text-gold transition-colors">
                        {t(`services.benefits.${benefitKeys[idx]}.title`)}
                      </h4>
                      <p className="text-ink/60 text-sm leading-relaxed">
                        {t(`services.benefits.${benefitKeys[idx]}.description`)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-12">
                {BENEFITS.slice(3, 6).map((benefit, idx) => (
                  <div key={benefit.id} className="flex gap-6 group">
                    <span className="text-gold font-serif text-2xl opacity-40 group-hover:opacity-100 transition-opacity shrink-0">
                      {benefit.id}
                    </span>
                    <div>
                      <h4 className="text-xl font-serif text-ink mb-2 group-hover:text-gold transition-colors">
                        {t(`services.benefits.${benefitKeys[idx + 3]}.title`)}
                      </h4>
                      <p className="text-ink/60 text-sm leading-relaxed">
                        {t(`services.benefits.${benefitKeys[idx + 3]}.description`)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={BENEFITS[2].image} 
                alt={t('services.benefits.vouchers.title')}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-12 -left-12 w-2/3 aspect-[4/3] bg-ink rounded-3xl p-8 shadow-2xl hidden md:block">
              <p className="text-gold font-serif text-2xl mb-4 italic">{t('services.benefits.vouchers.title')}</p>
              <p className="text-white/60 text-xs uppercase tracking-widest mb-6">{t('services.benefits.vouchers.description')}</p>
              <button 
                onClick={() => setIsVoucherModalOpen(true)}
                className="text-white font-bold uppercase text-[10px] tracking-widest flex items-center gap-2 group"
              >
                {t('services.details')} <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
