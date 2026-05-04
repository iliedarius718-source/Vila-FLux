import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Award, Calendar, Heart, CheckCircle2 } from 'lucide-react';

export const AboutUs = () => {
  const { t } = useLanguage();

  const highlights = [
    {
      icon: Award,
      title: t('aboutUs.highlight1'),
      desc: t('aboutUs.highlight1Desc')
    },
    {
      icon: Calendar,
      title: t('aboutUs.highlight2'),
      desc: t('aboutUs.highlight2Desc')
    },
    {
      icon: Heart,
      title: t('aboutUs.highlight3'),
      desc: t('aboutUs.highlight3Desc')
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-white overflow-hidden" id="about">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16 md:mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-6 md:mb-8 bg-ink/5 px-4 py-2 rounded-full w-fit mx-auto"
          >
            <CheckCircle2 className="text-emerald-600" size={14} />
            <span className="text-ink/80 text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold">
              {t('hero.verified')}
            </span>
          </motion.div>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="uppercase text-gold text-[10px] md:text-xs tracking-[0.3em] md:tracking-[0.4em] font-bold mb-4 md:mb-6 block"
          >
            {t('aboutUs.subtitle')}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-7xl font-serif text-ink mb-6 md:mb-10"
          >
            {t('aboutUs.title')}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-ink/60 text-base md:text-lg leading-relaxed"
          >
            {t('aboutUs.description')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.3 }}
              className="bg-paper p-8 md:p-10 rounded-3xl text-center hover:shadow-xl transition-all group"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 md:mb-8 shadow-sm group-hover:bg-gold group-hover:text-white transition-colors">
                <item.icon size={24} className="text-gold group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-lg md:text-xl font-serif text-ink mb-3 md:mb-4">{item.title}</h4>
              <p className="text-ink/50 text-xs md:text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
