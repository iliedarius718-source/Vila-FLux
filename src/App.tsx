import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfoSection } from './components/InfoSection';
import { RoomTabs } from './components/RoomTabs';
import { Services } from './components/Services';
import { Facilities } from './components/Facilities';
import { Surroundings } from './components/Surroundings';
import { ImportantInfo } from './components/ImportantInfo';
import { AboutUs } from './components/AboutUs';
import { FAQ } from './components/FAQ';
import { Reviews } from './components/Reviews';
import { Footer } from './components/Footer';
import { FacebookSection } from './components/FacebookSection';
import { motion } from 'motion/react';
import { LanguageProvider } from './context/LanguageContext';
import { BookingModal } from './components/BookingModal';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLogin } from './components/AdminLogin';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsAndConditions } from './components/TermsAndConditions';
import { PromoModal } from './components/PromoModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(window.location.hash === '#/admin');
  const [isPrivacy, setIsPrivacy] = useState(window.location.hash === '#/privacy');
  const [isTerms, setIsTerms] = useState(window.location.hash === '#/terms');
  const [adminToken, setAdminToken] = useState<string | null>(localStorage.getItem('adminToken'));

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdmin(window.location.hash === '#/admin');
      setIsPrivacy(window.location.hash === '#/privacy');
      setIsTerms(window.location.hash === '#/terms');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLogin = (token: string) => {
    setAdminToken(token);
    localStorage.setItem('adminToken', token);
  };

  const handleLogout = () => {
    setAdminToken(null);
    localStorage.removeItem('adminToken');
    window.location.hash = '';
    setIsAdmin(false);
  };

  if (isAdmin) {
    return (
      <LanguageProvider>
        {adminToken ? (
          <AdminDashboard 
            token={adminToken}
            onBack={handleLogout} 
          />
        ) : (
          <AdminLogin 
            onLogin={handleLogin}
            onBack={() => {
              window.location.hash = '';
              setIsAdmin(false);
            }}
          />
        )}
      </LanguageProvider>
    );
  }

  if (isPrivacy) {
    return (
      <LanguageProvider>
        <PrivacyPolicy onBack={() => {
          window.location.hash = '';
          setIsPrivacy(false);
        }} />
      </LanguageProvider>
    );
  }

  if (isTerms) {
    return (
      <LanguageProvider>
        <TermsAndConditions onBack={() => {
          window.location.hash = '';
          setIsTerms(false);
        }} />
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen font-sans selection:bg-gold/30 selection:text-ink"
      >
        <Header onOpenBooking={() => setIsBookingOpen(true)} />
        
        <main>
          <Hero onOpenBooking={() => setIsBookingOpen(true)} />
          
          <InfoSection />

          <AboutUs />
          
          <div id="rooms">
            <RoomTabs />
          </div>

          <div id="services">
            <Services />
          </div>

          <Facilities />

          <Surroundings />

          <ImportantInfo />

          <Reviews />
          
          <FAQ />

          <FacebookSection />
        </main>

        <Footer />
        <PromoModal />
        <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
        <elevenlabs-convai agent-id="agent_3101kk1ws5cpf85vjwttf465q3kg"></elevenlabs-convai>
      </motion.div>
    </LanguageProvider>
  );
}
