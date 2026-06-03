'use client';

import React from 'react';
import Navigation from '@/components/layout/Navigation';
import SocialSidebar from '@/components/layout/SocialSidebar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/layout/ScrollToTop';
import { useLanguage } from '@/context/LanguageContext';
import { ShieldCheck, HardHat, Sparkles, HelpCircle, Phone, ArrowLeft } from 'lucide-react';

interface ServiceDetail {
  title: string;
  category: string;
  cityName: string;
  problemTitle: string;
  problemDesc: string;
  solutionTitle: string;
  solutionDesc: string;
  steps: string[];
  faqs: { q: string; a: string }[];
}

interface ServiceDetailClientProps {
  data: ServiceDetail;
  slug: string;
}

export default function ServiceDetailClient({ data, slug }: ServiceDetailClientProps) {
  const { t } = useLanguage();

  return (
    <>
      <Navigation />
      <SocialSidebar />

      <main className="flex-grow py-20 bg-background relative overflow-hidden text-left">
        <div className="absolute inset-0 bg-noise opacity-15 pointer-events-none" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
          
          {/* Back button */}
          <a 
            href="/usluge" 
            className="inline-flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-white uppercase tracking-wider mb-10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('Nazad na sve usluge')}
          </a>

          {/* Page Header */}
          <div className="border-b border-white/5 pb-12 mb-16">
            <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-1.5 rounded-full">
              {t(data.category)} • {t(data.cityName)}
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-black tracking-tight text-white uppercase mt-6 leading-tight">
              {t(data.title)}
            </h1>
          </div>

          {/* Problem & Solution */}
          <div className="grid lg:grid-cols-12 gap-12 items-start mb-20">
            
            {/* Left: Problem */}
            <div className="lg:col-span-6 p-8 rounded-2xl border border-red-500/10 bg-red-500/5 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-red-500/10 rounded-full blur-2xl pointer-events-none" />
              <h2 className="text-lg font-display font-bold text-red-400 uppercase mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-red-500 rotate-180" />
                {t(data.problemTitle)}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                {t(data.problemDesc)}
              </p>
            </div>

            {/* Right: Solution */}
            <div className="lg:col-span-6 p-8 rounded-2xl border border-primary/15 bg-primary/5 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
              <h2 className="text-lg font-display font-bold text-primary uppercase mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                {t(data.solutionTitle)}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                {t(data.solutionDesc)}
              </p>
            </div>

          </div>

          {/* Method Statement / Steps */}
          <div className="border-t border-white/5 pt-16 mb-20">
            <h2 className="text-2xl sm:text-3xl font-display font-black text-white uppercase mb-10 flex items-center gap-3">
              <HardHat className="w-6 h-6 text-primary" />
              {t('Operativna Metodologija Rada (Metodika)')}
            </h2>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.steps.map((step, idx) => (
                <div key={idx} className="p-6 rounded-xl border border-white/5 bg-zinc-900/10 text-left relative flex flex-col gap-4">
                  <span className="text-xs font-black text-primary/30 tracking-widest uppercase">
                    {t('KORAK')} 0{idx + 1}
                  </span>
                  <p className="text-xs text-zinc-300 leading-relaxed font-normal">
                    {t(step)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Localized FAQ Section */}
          <div className="border-t border-white/5 pt-16 mb-16">
            <h2 className="text-2xl sm:text-3xl font-display font-black text-white uppercase mb-10 flex items-center gap-3">
              <HelpCircle className="w-6 h-6 text-primary" />
              {t('Često postavljana pitanja (FAQ)')}
            </h2>
            
            <div className="flex flex-col gap-6">
              {data.faqs.map((faq, idx) => (
                <div 
                  key={idx} 
                  className="p-6 rounded-2xl border border-white/5 bg-zinc-900/20 text-left"
                >
                  <h3 className="text-base sm:text-lg font-display font-bold text-white uppercase mb-3">
                    {t(faq.q)}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {t(faq.a)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Inline CTA box */}
          <div className="p-8 sm:p-12 rounded-3xl border border-white/5 bg-zinc-900/40 text-center flex flex-col items-center relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <Sparkles className="w-10 h-10 text-primary mb-4" />
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase">
              {t('Sanirajte problem na vreme')}
            </h3>
            <p className="mt-4 text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed">
              {t('Pozovite nas ili popunite upit za besplatnu tehničku procenu na terenu u')} {t(data.cityName)}.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center relative z-10">
              <a 
                href="/#procena" 
                className="px-6 py-3 rounded-xl font-bold bg-primary text-white hover:bg-primary/95 transition-all hover:scale-105 active:scale-[0.98]"
              >
                {t('Izračunajte procenu')}
              </a>
              <a 
                href="tel:0640028111" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-all"
              >
                <Phone className="w-4 h-4 text-primary" />
                064 00 28 111
              </a>
            </div>
          </div>

        </div>
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}
