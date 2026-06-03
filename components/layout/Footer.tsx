'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Phone, Mail, Clock, Construction, ShieldAlert, Award } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const [currentUrl, setCurrentUrl] = React.useState('https://visinskiradovibeograd.rs');

  React.useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  return (
    <footer className="pt-24 pb-12 border-t border-border/40 bg-zinc-950 text-left relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Multi-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Column 1: Info and Brand */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <a href="/" className="flex items-center gap-2.5">
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-white">
                <Construction className="w-5 h-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-display font-black text-lg leading-none uppercase tracking-tight text-white">
                  {t('VEDRO NEBO')}
                </span>
                <span className="text-[10px] font-bold text-primary tracking-widest uppercase mt-0.5">
                  {t('Visinski Radovi')}
                </span>
              </div>
            </a>
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
              {t('Profesionalne visinske usluge sa industrijskog užeta. Pružamo bezbedna i pristupačna rešenja za stambene zgrade, poslovne zgrade i industrijske silose bez upotrebe građevinskih skela.')}
            </p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/5 border border-white/5 text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5 text-primary" />
                {t('Sertifikovano')}
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/5 border border-white/5 text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                <ShieldAlert className="w-3.5 h-3.5 text-primary" />
                {t('Osigurano')}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2.5 flex flex-col gap-5">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">{t('Informacije')}</h4>
            <div className="flex flex-col gap-3">
              <a href="/#skela-vs-uze" className="text-xs text-zinc-500 hover:text-white transition-colors">{t('Skela vs Uže')}</a>
              <a href="/#procena" className="text-xs text-zinc-500 hover:text-white transition-colors">{t('Besplatna Procena')}</a>
              <a href="/#kontakt" className="text-xs text-zinc-500 hover:text-white transition-colors">{t('Kontakt Podaci')}</a>
              <a href="/usluge" className="text-xs text-zinc-500 hover:text-white transition-colors">{t('Naše Usluge')}</a>
            </div>
          </div>

          {/* Column 3: Key Services */}
          <div className="lg:col-span-3.5 flex flex-col gap-5">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">{t('Ključne Usluge')}</h4>
            <div className="flex flex-col gap-3">
              <a href="/usluge/fugovanje-dilatacija-beograd" className="text-xs text-zinc-500 hover:text-white transition-colors">{t('Fugovanje Dilatacija Beograd')}</a>
              <a href="/usluge/hidroizolacija-krovova-beograd" className="text-xs text-zinc-500 hover:text-white transition-colors">{t('Reparacija Krovova Beograd')}</a>
              <a href="/usluge/termoizolacija-fasada-beograd" className="text-xs text-zinc-500 hover:text-white transition-colors">{t('Termoizolacija Fasada (Demit)')}</a>
              <a href="/usluge/pranje-prozora-beograd" className="text-xs text-zinc-500 hover:text-white transition-colors">{t('Pranje Prozora na Visini')}</a>
              <a href="/usluge/ciscenje-oluka-beograd" className="text-xs text-zinc-500 hover:text-white transition-colors">{t('Čišćenje i Popravka Oluka')}</a>
            </div>
          </div>

          {/* Column 4: Contact & Sharing */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="flex flex-col gap-5">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest">{t('Kontakt')}</h4>
              <div className="flex flex-col gap-3">
                <a href="tel:0640028111" className="text-xs text-zinc-500 hover:text-white flex items-center gap-2 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  064 00 28 111
                </a>
                <a href="mailto:info@visinskiradovibeograd.rs" className="text-xs text-zinc-500 hover:text-white flex items-center gap-2 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  info@visinskiradovibeograd.rs
                </a>
                <span className="text-xs text-zinc-500 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  {t('07:00 - 20:00 h')}
                </span>
              </div>
            </div>

            {/* Premium Social Share Panel */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase">{t('Podelite sajt:')}</span>
              <div className="flex items-center gap-2">
                
                {/* LinkedIn Share */}
                <a 
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="h-9 w-9 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-primary flex items-center justify-center text-zinc-400 hover:text-white transition-all shadow hover:scale-105 duration-300"
                  aria-label={t('Podelite na LinkedIn')}
                >
                  <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>

                {/* WhatsApp Share */}
                <a 
                  href={`https://api.whatsapp.com/send?text=Pogledajte%20profesionalne%20visinske%20radove%20u%20Beogradu%20-%20Vedro%20Nebo:%20${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 w-9 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-primary flex items-center justify-center text-zinc-400 hover:text-white transition-all shadow hover:scale-105 duration-300"
                  aria-label={t('Podelite na WhatsApp')}
                >
                  <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.488 2.015 14.05 1.02 11.452 1.02c-5.44 0-9.866 4.372-9.87 9.802 0 1.698.455 3.355 1.32 4.822L1.87 20.317l4.777-1.163z" />
                  </svg>
                </a>

                {/* Viber Share */}
                <a 
                  href={`viber://forward?text=Pogledajte%20profesionalne%20visinske%20radove%20u%20Beogradu%20-%20Vedro%20Nebo:%20${encodeURIComponent(currentUrl)}`}
                  className="h-9 w-9 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-primary flex items-center justify-center text-zinc-400 hover:text-white transition-all shadow hover:scale-105 duration-300"
                  aria-label={t('Podelite na Viber')}
                >
                  <span className="text-xs font-black tracking-tighter">V</span>
                </a>

              </div>
            </div>

          </div>

        </div>

        {/* Footer bottom */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex flex-col gap-1 text-left">
            <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-wider">
              © {currentYear} {t('VEDRO NEBO. Sva prava zadržana.')}
            </span>
            <span className="text-[9px] text-zinc-700 flex items-center gap-1.5 mt-1 max-w-2xl leading-normal">
              {t('Pravne napomene: Izvođenje radova na visini se realizuje u potpunosti u skladu sa Zakonom o bezbednosti i zdravlju na radu i važećim SRPS/EN standardima za opremu za ličnu zaštitu od pada sa visine (SRPS EN 363, SRPS EN 795).')}
            </span>
          </div>
          <div className="flex gap-4">
            <a href="/robots.txt" className="text-[10px] font-bold text-zinc-600 hover:text-white uppercase tracking-widest">Robots</a>
            <a href="/sitemap.xml" className="text-[10px] font-bold text-zinc-600 hover:text-white uppercase tracking-widest">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
