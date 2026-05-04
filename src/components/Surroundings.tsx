import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { 
  MapPin, Coffee, Utensils, Waves, TreePine, 
  Train, Plane, Star, Map as MapIcon, ChevronDown, ChevronUp
} from 'lucide-react';

export const Surroundings = () => {
  const { t } = useLanguage();
  const [showAll, setShowAll] = React.useState(false);

  const categories = [
    { 
      key: 'nearby', 
      icon: MapPin, 
      items: [
        { name: 'ionDobre', dist: '4,3 km' },
        { name: 'ghioceilor', dist: '4,4 km' },
        { name: 'fantanele', dist: '4,6 km' },
        { name: 'mamaiaParking', dist: '6 km' },
        { name: 'lunaPark', dist: '9 km' },
        { name: 'botanicalGarden', dist: '10 km' },
        { name: 'dinoNature', dist: '11 km' },
        { name: 'kiddyDady', dist: '11 km' },
        { name: 'tabacarie', dist: '11 km' },
        { name: 'delfinariu', dist: '11 km' }
      ] 
    },
    { 
      key: 'restaurants', 
      icon: Utensils, 
      items: [
        { name: 'casaLeului', dist: '20 m' },
        { name: 'mackerel', dist: '300 m' },
        { name: 'beachHouse', dist: '400 m' }
      ] 
    },
    { 
      key: 'beaches', 
      icon: Waves, 
      items: [
        { name: 'mamaiaBeach', dist: '400 m' },
        { name: 'marinaRegia', dist: '1,4 km' },
        { name: 'phoeniciaBeach', dist: '2,4 km' },
        { name: 'ohaBeach', dist: '2,8 km' },
        { name: 'ammosBeach', dist: '3,9 km' }
      ] 
    },
    { 
      key: 'attractions', 
      icon: Star, 
      items: [
        { name: 'gravityPark', dist: '11 km' },
        { name: 'artMuseum', dist: '14 km' },
        { name: 'ovidiuSquare', dist: '15 km' },
        { name: 'casino', dist: '16 km' },
        { name: 'aquarium', dist: '16 km' },
        { name: 'mosaic', dist: '16 km' },
        { name: 'historyMuseum', dist: '16 km' }
      ] 
    },
    { 
      key: 'nature', 
      icon: TreePine, 
      items: [
        { name: 'siutghiol', dist: '5 km' }
      ] 
    },
    { 
      key: 'transport', 
      icon: Train, 
      items: [
        { name: 'navodariTrain', dist: '5 km' },
        { name: 'luminaTrain', dist: '10 km' }
      ] 
    },
    { 
      key: 'airports', 
      icon: Plane, 
      items: [
        { name: 'airport', dist: '20 km' }
      ] 
    },
  ];

  const visibleCategories = showAll ? categories : categories.slice(0, 3);

  return (
    <section className="py-24 bg-white" id="surroundings">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="uppercase text-gold text-xs tracking-[0.4em] font-bold mb-4 block">
              {t('surroundings.subtitle')}
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-ink">
              {t('surroundings.title')}
            </h2>
          </div>
          <a 
            href="https://www.google.com/maps/search/?api=1&query=Vila+Flux+Mamaia+Nord"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-ink text-white rounded-full uppercase text-xs font-bold tracking-widest hover:bg-gold transition-all shadow-xl shadow-ink/10"
          >
            <MapIcon size={18} />
            {t('surroundings.viewMap')}
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 3) * 0.1 }}
              className="bg-paper p-8 rounded-[2rem] border border-ink/5 hover:shadow-xl transition-all"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gold/10 text-gold flex items-center justify-center">
                  <cat.icon size={24} />
                </div>
                <h3 className="text-xl font-serif text-ink">{t(`surroundings.categories.${cat.key}`)}</h3>
              </div>
              <ul className="space-y-4">
                {cat.items.map((item) => (
                  <li key={item.name} className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-ink/70">{t(`surroundings.items.${item.name}`)}</span>
                    <span className="text-gold font-bold whitespace-nowrap">{item.dist}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 text-ink font-bold uppercase text-xs tracking-[0.2em] hover:text-gold transition-all group"
          >
            {showAll ? (
              <>
                {t('surroundings.showLess')}
                <ChevronUp size={16} className="group-hover:-translate-y-1 transition-transform" />
              </>
            ) : (
              <>
                {t('surroundings.viewAll')}
                <ChevronDown size={16} className="group-hover:translate-y-1 transition-transform" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
