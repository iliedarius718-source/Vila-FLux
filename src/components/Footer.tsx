import React from 'react';
import { Facebook, Instagram, MessageCircle, MapPin, Phone, Mail, ChevronRight, CheckCircle2, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Logo } from './Logo';

export const Footer = () => {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-ink text-white pt-24 pb-12" id="contact">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <div className="flex flex-col mb-8 items-start">
              <Logo light className="items-start -ml-4" />
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              {t('footer.description')}
            </p>
            <div className="flex items-center gap-2 mb-8 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full w-fit">
              <CheckCircle2 className="text-emerald-400" size={14} />
              <span className="text-white/60 text-[9px] uppercase tracking-widest font-bold">
                {t('hero.verified')}
              </span>
            </div>
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/20">
                {t('footer.followUs')}
              </p>
              <div className="flex gap-3">
                {[
                  { Icon: Facebook, href: 'https://www.facebook.com/vilaflux/photos?locale=ro_RO', label: 'Facebook' },
                  { Icon: Instagram, href: 'https://www.instagram.com/vilaflux/', label: 'Instagram' },
                  { Icon: TikTokIcon, href: 'https://www.tiktok.com/@vila.flux?is_from_webapp=1&sender_device=pc', label: 'TikTok' },
                  { Icon: MessageCircle, href: 'https://wa.me/40720027027', label: 'WhatsApp' }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-white transition-all duration-300"
                  >
                    <social.Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-gold font-serif text-xl mb-8">{t('footer.quickLinks')}</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              {[
                { name: t('nav.rooms'), id: '#rooms' },
                { name: t('nav.services'), id: '#services' },
                { name: t('nav.about'), id: '#about' },
                { name: t('nav.contact'), id: '#contact' }
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.id} className="hover:text-white transition-colors uppercase tracking-widest text-[10px] font-bold">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-serif text-xl mb-8">{t('nav.contact')}</h4>
            <ul className="space-y-6 text-white/60 text-sm">
              <li className="flex gap-4">
                <MapPin size={18} className="text-gold shrink-0" />
                <a 
                  href="https://maps.app.goo.gl/DnvDx9q9yuffRGke8" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Strada D17, Mamaia Nord, Romania
                </a>
              </li>
              <li className="flex gap-4">
                <Phone size={18} className="text-gold shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+40720027027" className="hover:text-white">+40 720 027 027</a>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail size={18} className="text-gold shrink-0" />
                <a href="mailto:vilaflux@yahoo.com" className="hover:text-white">vilaflux@yahoo.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-serif text-xl mb-8">{t('footer.newsletter')}</h4>
            <p className="text-white/40 text-xs mb-6">{t('footer.newsletterDesc')}</p>
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                alert(language === 'RO' ? 'Mulțumim pentru abonare!' : 'Thank you for subscribing!');
              }}
              className="flex gap-2"
            >
              <input 
                type="email" 
                required
                placeholder={t('footer.emailPlaceholder')} 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm flex-1 focus:outline-none focus:border-gold transition-colors text-white"
              />
              <button 
                type="submit"
                className="bg-gold text-white p-3 rounded-xl hover:bg-gold-dark transition-all hover:scale-105 active:scale-95 shadow-lg shadow-gold/20"
              >
                <ChevronRight size={20} />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center md:justify-start gap-6 md:gap-12 text-white/20 text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold">
          <p className="text-center md:text-left">© 2026 Vila Flux Mamaia Nord. {t('footer.rights')}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-6 md:gap-12">
            <a href="#/privacy" className="hover:text-white transition-colors">{t('footer.privacy')}</a>
            <a href="#/terms" className="hover:text-white transition-colors">{t('footer.terms')}</a>
            <a href="#/admin" className="hover:text-white transition-colors">Admin</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const TikTokIcon = ({ size }: { size: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M9 12a4 4 0 1 0 4 4V2a5 5 0 0 0 5 5" />
  </svg>
);
