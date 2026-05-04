import React from 'react';
import { motion } from 'motion/react';
import { Shield, ArrowLeft, Lock, Eye, FileText, UserCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PrivacyPolicyProps {
  onBack: () => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
  const { language } = useLanguage();

  const content = {
    RO: {
      title: 'Politica de Confidențialitate',
      lastUpdated: 'Ultima actualizare: 14 Martie 2026',
      intro: 'La Vila Flux, ne angajăm să protejăm confidențialitatea și securitatea datelor dumneavoastră cu caracter personal. Această politică explică modul în care colectăm, utilizăm și protejăm informațiile dumneavoastră.',
      sections: [
        {
          title: '1. Datele pe care le colectăm',
          icon: <Eye size={20} />,
          content: 'Colectăm informații pe care ni le furnizați direct atunci când faceți o rezervare sau ne contactați, inclusiv: numele complet, adresa de e-mail, numărul de telefon și detaliile rezervării (perioada șederii, numărul de oaspeți).'
        },
        {
          title: '2. Cum utilizăm datele dumneavoastră',
          icon: <FileText size={20} />,
          content: 'Utilizăm datele colectate exclusiv pentru: procesarea și confirmarea rezervărilor, comunicarea detaliilor despre șederea dumneavoastră, răspunsul la solicitări și respectarea obligațiilor legale (cum ar fi înregistrarea oaspeților).'
        },
        {
          title: '3. Protecția datelor',
          icon: <Lock size={20} />,
          content: 'Implementăm măsuri de securitate tehnice și organizatorice pentru a proteja datele dumneavoastră împotriva accesului neautorizat, pierderii sau modificării. Accesul la datele dumneavoastră este limitat strict la personalul autorizat.'
        },
        {
          title: '4. Drepturile dumneavoastră',
          icon: <UserCheck size={20} />,
          content: 'Conform GDPR, aveți dreptul de a accesa, rectifica sau șterge datele dumneavoastră personale. De asemenea, vă puteți opune prelucrării sau puteți solicita restricționarea acesteia. Pentru orice solicitare, ne puteți contacta la vilaflux@yahoo.com.'
        }
      ],
      footer: 'Prin utilizarea site-ului nostru și efectuarea unei rezervări, sunteți de acord cu colectarea și utilizarea informațiilor în conformitate cu această politică.'
    },
    EN: {
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: March 14, 2026',
      intro: 'At Vila Flux, we are committed to protecting the privacy and security of your personal data. This policy explains how we collect, use, and protect your information.',
      sections: [
        {
          title: '1. Data We Collect',
          icon: <Eye size={20} />,
          content: 'We collect information you provide directly to us when making a reservation or contacting us, including: full name, email address, phone number, and booking details (stay period, number of guests).'
        },
        {
          title: '2. How We Use Your Data',
          icon: <FileText size={20} />,
          content: 'We use the collected data exclusively for: processing and confirming reservations, communicating details about your stay, responding to requests, and complying with legal obligations (such as guest registration).'
        },
        {
          title: '3. Data Protection',
          icon: <Lock size={20} />,
          content: 'We implement technical and organizational security measures to protect your data against unauthorized access, loss, or modification. Access to your data is strictly limited to authorized personnel.'
        },
        {
          title: '4. Your Rights',
          icon: <UserCheck size={20} />,
          content: 'According to GDPR, you have the right to access, rectify, or delete your personal data. You can also object to processing or request its restriction. For any request, you can contact us at vilaflux@yahoo.com.'
        }
      ],
      footer: 'By using our website and making a reservation, you agree to the collection and use of information in accordance with this policy.'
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
              <Shield size={24} />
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
