import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Clock, Info, Baby, Ban, CreditCard, 
  VolumeX, CigaretteOff, AlertCircle, CheckCircle2
} from 'lucide-react';

export const ImportantInfo = () => {
  const { t } = useLanguage();

  const sections = [
    {
      key: 'timing',
      icon: Clock,
      content: (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-ink/5 pb-2">
            <span className="text-xs uppercase tracking-widest text-gold font-bold">{t('importantInfo.checkIn.title')}</span>
            <span className="font-bold text-ink">{t('importantInfo.checkIn.time')}</span>
          </div>
          <div className="flex items-center justify-between border-b border-ink/5 pb-2">
            <span className="text-xs uppercase tracking-widest text-gold font-bold">{t('importantInfo.checkOut.title')}</span>
            <span className="font-bold text-ink">{t('importantInfo.checkOut.time')}</span>
          </div>
          <p className="text-sm text-ink/70">{t('importantInfo.checkIn.docs')}</p>
          <p className="text-sm text-ink/70 italic">{t('importantInfo.checkIn.advance')}</p>
        </div>
      )
    },
    {
      key: 'cancellation',
      icon: Info,
      content: (
        <p className="text-sm text-ink/70">{t('importantInfo.cancellation.desc')}</p>
      )
    },
    {
      key: 'children',
      icon: Baby,
      content: (
        <div className="space-y-4">
          <p className="text-sm text-ink/70">{t('importantInfo.children.policies')}</p>
          <div className="bg-white p-4 rounded-2xl border border-ink/5 space-y-3">
            <p className="font-bold text-xs uppercase tracking-wider text-gold">{t('importantInfo.children.extraBeds')}</p>
            <ul className="space-y-2">
              {[ 'infant', 'child', 'teen', 'adult' ].map(age => (
                <li key={age} className="flex items-center gap-2 text-xs text-ink/80">
                  <CheckCircle2 size={12} className="text-emerald-500" />
                  {t(`importantInfo.children.${age}`)}
                </li>
              ))}
            </ul>
            <p className="text-[10px] text-ink/50 italic leading-tight">{t('importantInfo.children.note')}</p>
          </div>
        </div>
      )
    },
    {
      key: 'age',
      icon: AlertCircle,
      content: (
        <p className="text-sm text-ink/70">{t('importantInfo.age.desc')}</p>
      )
    },
    {
      key: 'pets',
      icon: Ban,
      content: (
        <p className="text-sm text-ink/70">{t('importantInfo.pets.desc')}</p>
      )
    },
    {
      key: 'payments',
      icon: CreditCard,
      content: (
        <p className="text-sm text-ink/70">{t('importantInfo.payments.desc')}</p>
      )
    },
    {
      key: 'smoking',
      icon: CigaretteOff,
      content: (
        <p className="text-sm text-ink/70">{t('importantInfo.smoking.desc')}</p>
      )
    },
    {
      key: 'quiet',
      icon: VolumeX,
      content: (
        <p className="text-sm text-ink/70">{t('importantInfo.quiet.desc')}</p>
      )
    },
    {
      key: 'additional',
      icon: Info,
      content: (
        <ul className="space-y-3">
          {['lateCheck', 'cleaning', 'bankTransfer', 'covid', 'specialRequests'].map(item => (
            <li key={item} className="flex items-start gap-2 text-sm text-ink/70">
              <CheckCircle2 size={14} className="text-gold shrink-0 mt-1" />
              <span>{t(`importantInfo.additional.${item}`)}</span>
            </li>
          ))}
        </ul>
      )
    }
  ];

  return (
    <section className="py-24 bg-paper" id="rules">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="uppercase text-gold text-xs tracking-[0.4em] font-bold mb-4 block">
            {t('importantInfo.subtitle')}
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-ink">
            {t('importantInfo.title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((section, idx) => (
            <motion.div
              key={section.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white/50 backdrop-blur-sm p-8 rounded-[2rem] border border-white shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold flex items-center justify-center">
                  <section.icon size={20} />
                </div>
                <h3 className="text-lg font-serif text-ink">{t(`importantInfo.${section.key}.title`)}</h3>
              </div>
              {section.content}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
