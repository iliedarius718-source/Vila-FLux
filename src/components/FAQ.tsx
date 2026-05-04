import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const faqs_ro = [
  {
    question: "Cum rezerv o cameră?",
    answer: "Folosește butonul „Rezervă” de pe acest site pentru a verifica disponibilitatea și tarifele. Poți să ne contactezi și prin telefon sau email prin pagina „Contact”. Răspundem rapid tuturor solicitărilor."
  },
  {
    question: "Se acceptă vouchere de vacanță?",
    answer: "Da, Vila Flux acceptă vouchere de vacanță ca metodă de plată. Anunță-ne la rezervare dacă intenționezi să le folosești, noi ne ocupăm de documentație."
  },
  {
    question: "Este disponibilă parcare?",
    answer: "Parcarea se află pe proprietate, fără cost suplimentar. Parcarea se face o singură dată, iar tot ce ai nevoie este la câțiva pași. Sunt suficiente locuri pentru toți oaspeții."
  },
  {
    question: "Ce include camera?",
    answer: "Fiecare cameră are baie proprie, aer condiționat, televizor și WiFi gratuit. Balcoanele oferă priveliști către grădină. Lenjeriile și prosoapele sunt curate și proaspete."
  },
  {
    question: "Putem rezerva întreaga vilă?",
    answer: "Grupuri de până la 30 de oaspeți se pot caza în cele 13 unități (10 camere, 2 apartamente și un duplex). Contactează-ne pentru tarife de grup și disponibilitate. Colaborăm cu tine pentru a face toate aranjamentele necesare."
  }
];

const faqs_en = [
  {
    question: "How do I book a room?",
    answer: "Use the 'Book' button on this site to check availability and rates. You can also contact us by phone or email through the 'Contact' page. We respond quickly to all requests."
  },
  {
    question: "Are holiday vouchers accepted?",
    answer: "Yes, Vila Flux accepts holiday vouchers as a payment method. Let us know when booking if you intend to use them, we take care of the documentation."
  },
  {
    question: "Is parking available?",
    answer: "Parking is on the property, at no extra cost. Parking is done only once, and everything you need is a few steps away. There are enough spaces for all guests."
  },
  {
    question: "What does the room include?",
    answer: "Each room has its own bathroom, air conditioning, TV and free WiFi. The balconies offer views of the garden. The linens and towels are clean and fresh."
  },
  {
    question: "Can we book the entire villa?",
    answer: "Groups of up to 30 guests can be accommodated in the 13 units (10 rooms, 2 apartments and one duplex). Contact us for group rates and availability. We work with you to make all the necessary arrangements."
  }
];

export const FAQ = () => {
  const { t, language } = useLanguage();
  const faqs = language === 'RO' ? faqs_ro : faqs_en;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-24 bg-bg-200">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl md:text-5xl font-serif text-ink mb-12 md:mb-16 text-center">{t('faq.title')}</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden border border-ink/5">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 md:px-8 py-5 md:py-6 text-left flex justify-between items-center hover:bg-gold/5 transition-colors"
              >
                <span className="font-serif text-base md:text-lg text-ink pr-4">{faq.question}</span>
                {openIndex === index ? <ChevronUp size={18} className="text-gold shrink-0" /> : <ChevronDown size={18} className="text-gold shrink-0" />}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 md:px-8 pb-5 md:pb-6 text-ink/60 text-sm md:text-base leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
