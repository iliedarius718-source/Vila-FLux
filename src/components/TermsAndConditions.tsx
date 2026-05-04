import React from 'react';
import { motion } from 'motion/react';
import { FileText, ArrowLeft, Scale, Clock, AlertCircle, HelpCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface TermsAndConditionsProps {
  onBack: () => void;
}

export const TermsAndConditions: React.FC<TermsAndConditionsProps> = ({ onBack }) => {
  const { language } = useLanguage();

  const content = {
    RO: {
      title: 'Termeni și Condiții',
      lastUpdated: 'Ultima actualizare: 14 Martie 2026',
      intro: 'Vă rugăm să citiți cu atenție acești termeni și condiții înainte de a utiliza serviciile noastre. Prin efectuarea unei rezervări la Vila Flux, sunteți de acord cu prevederile de mai jos.',
      sections: [
        {
          title: '1. Rezervări și Plăți',
          icon: <Clock size={20} />,
          content: 'Rezervările pot fi efectuate online sau telefonic. Plata se poate efectua prin transfer bancar, card (Visa, Mastercard, Maestro) sau numerar la recepție. Prețurile pentru pătuțuri și paturi suplimentare trebuie achitate separat în timpul sejurului.'
        },
        {
          title: '2. Check-in și Check-out',
          icon: <HelpCircle size={20} />,
          content: 'Check-in-ul se realizează între orele 15:30 și 18:00. Oaspeții trebuie să prezinte un document de identitate cu fotografie și un card de credit. Vârsta minimă pentru check-in este de 18 ani. Check-out-ul se face între orele 08:00 și 10:30.'
        },
        {
          title: '3. Politici pentru Copii și Paturi',
          icon: <Scale size={20} />,
          content: 'Copiii de orice vârstă sunt bine-veniți. Tarife paturi suplimentare: 0-4 ani (Gratis), 5-10 ani (60 lei/noapte), 11-14 ani (100 lei/noapte), 15+ ani (50% din tarif persoană/noapte). Pătuțurile și paturile suplimentare sunt oferite în funcție de disponibilitate.'
        },
        {
          title: '4. Reguli de Conduită',
          icon: <AlertCircle size={20} />,
          content: 'Fumatul este strict interzis în interior. Animalele de companie nu sunt acceptate. Oaspeții trebuie să păstreze liniștea între orele 22:00 și 08:00. Orice daună adusă proprietății va fi suportată de către oaspetele responsabil.'
        }
      ],
      footer: 'Vila Flux își rezervă dreptul de a modifica acești termeni în orice moment. Versiunea actualizată va fi întotdeauna disponibilă pe site-ul nostru.'
    },
    EN: {
      title: 'Terms and Conditions',
      lastUpdated: 'Last updated: March 14, 2026',
      intro: 'Please read these terms and conditions carefully before using our services. By making a reservation at Vila Flux, you agree to the provisions below.',
      sections: [
        {
          title: '1. Bookings and Payments',
          icon: <Clock size={20} />,
          content: 'Reservations can be made online or by phone. Payment can be made via bank transfer, card (Visa, Mastercard, Maestro), or cash at reception. Prices for cots and extra beds must be paid separately during the stay.'
        },
        {
          title: '2. Check-in and Check-out',
          icon: <HelpCircle size={20} />,
          content: 'Check-in is between 15:30 and 18:00. Guests must present a photo ID and a credit card. Minimum age for check-in is 18. Check-out is between 08:00 and 10:30.'
        },
        {
          title: '3. Children and Extra Beds',
          icon: <Scale size={20} />,
          content: 'Children of any age are welcome. Extra bed rates: 0-4 years (Free), 5-10 years (60 lei/night), 11-14 years (100 lei/night), 15+ years (50% of person rate/night). Cots and extra beds are subject to availability.'
        },
        {
          title: '4. Conduct Rules',
          icon: <AlertCircle size={20} />,
          content: 'Smoking is strictly prohibited inside. Pets are not allowed. Guests must be quiet between 22:00 and 08:00. Any damage to the property will be borne by the responsible guest.'
        }
      ],
      footer: 'Vila Flux reserves the right to modify these terms at any time. The updated version will always be available on our website.'
    }
  };

  const currentContent = language === 'RO' ? content.RO : content.EN;

  return (
    <div className="min-h-screen bg-paper py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.button 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="flex items-center gap-2 text-ink/40 hover:text-ink transition-all mb-12 uppercase text-[10px] font-bold tracking-widest group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> 
          {language === 'RO' ? 'Înapoi la Site' : 'Back to Site'}
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2rem] p-8 md:p-16 shadow-2xl shadow-ink/5 border border-ink/5"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-gold/10 text-gold rounded-2xl flex items-center justify-center">
              <FileText size={24} />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-serif text-ink">{currentContent.title}</h1>
              <p className="text-ink/40 text-xs mt-1 uppercase tracking-widest font-bold">{currentContent.lastUpdated}</p>
            </div>
          </div>

          <p className="text-ink/60 leading-relaxed mb-12 text-lg italic">
            "{currentContent.intro}"
          </p>

          <div className="space-y-12">
            {currentContent.sections.map((section, index) => (
              <div key={index} className="space-y-4">
                <div className="flex items-center gap-3 text-gold">
                  {section.icon}
                  <h2 className="text-xl font-serif text-ink">{section.title}</h2>
                </div>
                <p className="text-ink/60 leading-relaxed pl-8 border-l-2 border-gold/20">
                  {section.content}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t border-ink/5">
            <p className="text-ink/40 text-sm text-center italic">
              {currentContent.footer}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
