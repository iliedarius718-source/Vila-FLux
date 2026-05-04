import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const reviews_ro = [
  {
    text: "Camerele sunt curate, paturile confortabile, iar locația aproape de plajă a făcut sejurul perfect.",
    name: "Elena M."
  },
  {
    text: "Personalul a fost foarte amabil, iar grădina și terasa au creat o atmosferă liniștită și plăcută.",
    name: "Andrei S."
  },
  {
    text: "Perfect pentru un weekend la mare. Acces rapid la restaurante și plajă.",
    name: "Maria D."
  },
  {
    text: "Am stat cu familia și camerele spațioase ne-au permis să ne organizăm confortabil.",
    name: "Ionut P."
  },
  {
    text: "Confort modern, aer condiționat funcțional și WiFi gratuit. Totul a mers excelent.",
    name: "Cristina B."
  },
  {
    text: "Vila este aproape de mare, dar păstrează liniștea necesară. Diminețile au fost relaxante.",
    name: "Radu G."
  },
  {
    text: "Terasa și grădina sunt locuri ideale pentru momente de relaxare după plajă.",
    name: "Simona T."
  },
  {
    text: "Proprietatea este bine întreținută și curată, recomandată pentru familii și grupuri.",
    name: "Mihai L."
  },
  {
    text: "Rezervarea a fost simplă, iar check-in-ul rapid și fără probleme.",
    name: "Ana V."
  },
  {
    text: "O experiență plăcută, cu camere confortabile și acces facil la principalele atracții din stațiune.",
    name: "George F."
  }
];

const reviews_en = [
  {
    text: "The rooms are clean, the beds comfortable, and the location close to the beach made the stay perfect.",
    name: "Elena M."
  },
  {
    text: "The staff was very kind, and the garden and terrace created a quiet and pleasant atmosphere.",
    name: "Andrei S."
  },
  {
    text: "Perfect for a weekend at the seaside. Quick access to restaurants and the beach.",
    name: "Maria D."
  },
  {
    text: "I stayed with my family and the spacious rooms allowed us to organize comfortably.",
    name: "Ionut P."
  },
  {
    text: "Modern comfort, functional air conditioning and free WiFi. Everything went excellent.",
    name: "Cristina B."
  },
  {
    text: "The villa is close to the sea, but maintains the necessary peace. The mornings were relaxing.",
    name: "Radu G."
  },
  {
    text: "The terrace and the garden are ideal places for moments of relaxation after the beach.",
    name: "Simona T."
  },
  {
    text: "The property is well maintained and clean, recommended for families and groups.",
    name: "Mihai L."
  },
  {
    text: "Booking was simple, and check-in quick and problem-free.",
    name: "Ana V."
  },
  {
    text: "A pleasant experience, with comfortable rooms and easy access to the main attractions in the resort.",
    name: "George F."
  }
];

export const Reviews = () => {
  const { t, language } = useLanguage();
  const reviews = language === 'RO' ? reviews_ro : reviews_en;

  return (
    <section className="py-20 md:py-24 bg-ink text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <span className="uppercase text-gold text-[10px] md:text-xs tracking-[0.3em] md:tracking-[0.4em] font-bold mb-4 md:mb-6 block">
            {t('reviews.subtitle')}
          </span>
          <h2 className="text-4xl md:text-7xl font-serif text-white mb-6 md:mb-8">
            {t('reviews.title')}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl relative flex flex-col justify-between"
            >
              <div>
                <Quote className="text-gold mb-4 md:mb-6 opacity-20" size={24} />
                <p className="text-white/70 text-sm md:text-base italic leading-relaxed mb-6 md:mb-8">
                  "{review.text}"
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-serif text-base md:text-lg">
                  {review.name.charAt(0)}
                </div>
                <span className="text-white font-serif text-base md:text-lg">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
