import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Wifi, Users, Coffee, Bath, Bed, Eye, Sun, Utensils, 
  Tv, ShieldCheck, Languages, Info, Wind, Thermometer, 
  Baby, Activity, Sofa, MapPin, CheckCircle2, XCircle
} from 'lucide-react';

export const Facilities = () => {
  const { t } = useLanguage();
  const [showAll, setShowAll] = React.useState(false);

  const categories = [
    { key: 'bathroom', icon: Bath, items: ['toiletPaper', 'towels', 'towelsLinenExtra', 'bathOrShower', 'privateBath', 'toilet', 'freeToiletries', 'hairdryer', 'shower'] },
    { key: 'bedroom', icon: Bed, items: ['linen', 'wardrobe'] },
    { key: 'view', icon: Eye, items: ['innerCourtyardView', 'gardenView'] },
    { key: 'exterior', icon: Sun, items: ['outdoorFurniture', 'outdoorDining', 'sunTerrace', 'bbq', 'patio', 'balcony', 'terrace', 'garden'] },
    { key: 'kitchen', icon: Utensils, items: ['sharedKitchen', 'diningTable', 'clothesDryer', 'kitchenware', 'fridge'] },
    { key: 'room', icon: Info, items: ['socketNearBed', 'clothesRack'] },
    { key: 'activities', icon: Activity, items: ['badminton', 'pingPong'] },
    { key: 'living', icon: Sofa, items: ['livingArea', 'diningArea'] },
    { key: 'media', icon: Tv, items: ['flatTv', 'cableChannels', 'tv'] },
    { key: 'internet', icon: Wifi, items: ['internetDesc'] },
    { key: 'parking', icon: XCircle, items: ['noParking'], isNegative: true },
    { key: 'services', icon: MapPin, items: ['privateCheck', 'wakeUp', 'expressCheck', 'extraCost', 'invoice'] },
    { key: 'family', icon: Baby, items: ['outdoorPlay', 'puzzles', 'sharedLounge'] },
    { key: 'safety', icon: ShieldCheck, items: ['extinguishers', 'outsideCctv', 'commonCctv', 'smokeAlarm', 'keyAccess'] },
    { key: 'general', icon: Wind, items: ['smokingArea', 'ac', 'mosquitoNet', 'tileFloor', 'heating', 'iron'] },
    { key: 'languages', icon: Languages, items: ['english', 'romanian'] },
  ];

  const mostAppreciated = ['nonSmoking', 'freeWifi', 'familyRooms', 'coffeeMaker'];
  
  const visibleCategories = showAll ? categories : categories.slice(0, 4);

  return (
    <section className="py-24 bg-paper" id="facilities">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="uppercase text-gold text-xs tracking-[0.4em] font-bold mb-6 block">
            {t('facilities.title')}
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-ink mb-12">
            {t('facilities.mostAppreciated')}
          </h2>
          
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {mostAppreciated.map((item) => (
              <div key={item} className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center text-gold">
                  {item === 'nonSmoking' && <XCircle size={24} />}
                  {item === 'freeWifi' && <Wifi size={24} />}
                  {item === 'familyRooms' && <Users size={24} />}
                  {item === 'coffeeMaker' && <Coffee size={24} />}
                </div>
                <span className="text-ink font-bold text-[10px] md:text-xs uppercase tracking-widest max-w-[120px]">
                  {t(`facilities.items.${item}`)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 4) * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cat.isNegative ? 'bg-red-50 text-red-500' : 'bg-gold/10 text-gold'}`}>
                  <cat.icon size={20} />
                </div>
                <h3 className="text-lg font-serif text-ink">{t(`facilities.categories.${cat.key}`)}</h3>
              </div>
              <ul className="space-y-3">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink/60 text-sm">
                    {cat.isNegative ? (
                      <XCircle size={14} className="text-red-400 mt-0.5 shrink-0" />
                    ) : (
                      <CheckCircle2 size={14} className="text-emerald-400 mt-0.5 shrink-0" />
                    )}
                    <span className="leading-tight">{t(`facilities.items.${item}`)}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gold text-gold rounded-full uppercase text-xs font-bold tracking-widest hover:bg-gold hover:text-white transition-all"
          >
            {showAll ? t('facilities.showLess') : t('facilities.viewAll')}
          </button>
        </div>
      </div>
    </section>
  );
};
