'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ShieldAlert, ShieldCheck, DollarSign, Clock, EyeOff, LayoutGrid } from 'lucide-react';

export default function ScaffoldingVsRopeAccess() {
  const { t } = useLanguage();
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0-100
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(position);
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (isDragging && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section id="skela-vs-uze" className="py-24 sm:py-32 bg-zinc-100 dark:bg-zinc-950 border-t border-border/40 transition-colors duration-300 relative overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-red-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-24">
          <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-1.5 rounded-full">
            {t('Skela košta i kada niko ne radi. Uže štedi vreme i novac.')}
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-zinc-950 dark:text-white uppercase mt-6 transition-colors">
            {t('Zašto biste plaćali skupu skelu kada možete platiti samo efektivni rad?')}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 transition-colors">
            {t('Prevucite slajder levo-desno i pogledajte razliku između skele i industrijskog užeta.')}
          </p>
        </div>

        {/* Dynamic Comparison Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Comparison Slider */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            <div 
              ref={containerRef}
              className="relative w-full h-[400px] md:h-[480px] rounded-2xl border border-white/10 overflow-hidden cursor-ew-resize select-none"
              onMouseDown={(e) => {
                setIsDragging(true);
                handleMove(e.clientX);
              }}
              onTouchStart={(e) => {
                setIsDragging(true);
                if (e.touches[0]) handleMove(e.touches[0].clientX);
              }}
            >
              
              {/* Left Side Panel: Scaffolding */}
              <div 
                className="absolute inset-0 bg-zinc-900 flex flex-col justify-end p-8 md:p-12"
                style={{ width: `${sliderPosition}%`, transition: isDragging ? 'none' : 'transform 0.1s ease-out' }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                
                {/* Scaffolding overlay */}
                <div className="absolute inset-0 opacity-20 pointer-events-none" 
                  style={{
                    backgroundImage: 'radial-gradient(circle, #ef4444 1px, transparent 1px), linear-gradient(0deg, transparent 24%, #ef4444 25%, #ef4444 26%, transparent 27%, transparent 74%, #ef4444 75%, #ef4444 76%, transparent 77%), linear-gradient(90deg, transparent 24%, #ef4444 25%, #ef4444 26%, transparent 27%, transparent 74%, #ef4444 75%, #ef4444 76%, transparent 77%)',
                    backgroundSize: '40px 40px'
                  }} 
                />

                <div className="relative z-20 max-w-sm">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-wider mb-4">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    {t('Građevinske skele')}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display font-black text-white uppercase leading-none">
                    {t('Spora i skupa')}
                    <span className="block text-red-500">{t('montaža')}</span>
                  </h3>
                  <p className="mt-3 text-xs md:text-sm text-zinc-400 leading-relaxed">
                    {t('Skele blokiraju prozore i sunčevu svetlost nedeljama. Zahtevaju skupe dozvole za zauzeće trotoara i povećavaju rizik od provalnika.')}
                  </p>
                </div>
              </div>

              {/* Right Side Panel: Rope Access */}
              <div className="absolute inset-y-0 right-0 bg-[#0c0d15] flex flex-col justify-end p-8 md:p-12 text-right"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                
                {/* Clean structural overlay */}
                <div className="absolute inset-0 opacity-10 pointer-events-none"
                  style={{
                    backgroundImage: 'linear-gradient(90deg, #f97316 1px, transparent 1px)',
                    backgroundSize: '60px 100%'
                  }}
                />

                <div className="relative z-20 max-w-sm ml-auto">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {t('Naš pristup užetom')}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display font-black text-white uppercase leading-none">
                    {t('Brz, bezbedan')}
                    <span className="block text-primary">{t('i čist rad')}</span>
                  </h3>
                  <p className="mt-3 text-xs md:text-sm text-zinc-400 leading-relaxed">
                    {t('Dolazimo na krov, montiramo bezbedno sidrište i krećemo sa radom u roku od pola sata. Na kraju dana sklanjamo svu opremu i vaša zgrada ostaje slobodna.')}
                  </p>
                </div>
              </div>

              {/* Slider Drag Handler Bar */}
              <div 
                className="absolute inset-y-0 w-[4px] bg-primary z-30 flex items-center justify-center pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-8 h-8 rounded-full bg-primary border-4 border-zinc-950 flex items-center justify-center text-zinc-950 shadow-lg shadow-primary/40 transform -translate-x-[14px]">
                  <LayoutGrid className="w-4 h-4" />
                </div>
              </div>

            </div>
          </div>

          {/* Detailed Metric comparison */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Metric 1 */}
            <div className="p-6 rounded-2xl border border-border/40 bg-white/50 dark:bg-zinc-900/40 relative overflow-hidden group hover:border-primary/20 transition-all duration-300">
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-xl bg-red-500/10 text-red-500 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300">
                  <DollarSign className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg text-zinc-950 dark:text-white uppercase transition-colors">{t('Trošak projekta')}</h4>
                  <div className="mt-2 flex flex-col sm:flex-row sm:items-center gap-2 text-xs font-bold text-left">
                    <span className="text-red-500 dark:text-red-400">{t('Skele: Ogromni troškovi zakupa, dovoza i opštinskih taksi')}</span>
                    <span className="hidden sm:inline text-zinc-400 dark:text-zinc-500">|</span>
                    <span className="text-primary">{t('Uže: Plaćate isključivo sate rada alpinista na problemu')}</span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-800 dark:text-zinc-400 leading-relaxed text-left transition-colors">
                    {t('Kod skela često potrošite preko 50% budžeta pre nego što majstor uopšte pipne vaš zid. Kod nas plaćate samo efektivno vreme izvođenja radova.')}
                  </p>
                </div>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="p-6 rounded-2xl border border-border/40 bg-white/50 dark:bg-zinc-900/40 relative overflow-hidden group hover:border-primary/20 transition-all duration-300">
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-xl bg-red-500/10 text-red-500 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg text-zinc-950 dark:text-white uppercase transition-colors">{t('Vreme realizacije')}</h4>
                  <div className="mt-2 flex flex-col sm:flex-row sm:items-center gap-2 text-xs font-bold text-left">
                    <span className="text-red-500 dark:text-red-400">{t('Skele: Danima se montiraju i demontiraju')}</span>
                    <span className="hidden sm:inline text-zinc-400 dark:text-zinc-500">|</span>
                    <span className="text-primary">{t('Uže: Početak rada za 30 minuta')}</span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-800 dark:text-zinc-400 leading-relaxed text-left transition-colors">
                    {t('Dok se skela montira, mi smo već na pola puta da rešimo vaš problem. Naše sidrenje traje pola sata i odmah krećemo sa radom.')}
                  </p>
                </div>
              </div>
            </div>

            {/* Metric 3 */}
            <div className="p-6 rounded-2xl border border-border/40 bg-white/50 dark:bg-zinc-900/40 relative overflow-hidden group hover:border-primary/20 transition-all duration-300">
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-xl bg-red-500/10 text-red-500 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300">
                  <EyeOff className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg text-zinc-950 dark:text-white uppercase transition-colors">{t('Bezbednost i privatnost')}</h4>
                  <div className="mt-2 flex flex-col sm:flex-row sm:items-center gap-2 text-xs font-bold text-left">
                    <span className="text-red-500 dark:text-red-400">{t('Skele: Blokiran pogled, zatvoreni prozori i rizik od krađa')}</span>
                    <span className="hidden sm:inline text-zinc-400 dark:text-zinc-500">|</span>
                    <span className="text-primary">{t('Uže: Diskretan rad i sklapanje opreme svakog dana')}</span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-800 dark:text-zinc-400 leading-relaxed text-left transition-colors">
                    {t('Skela vam zaklanja dnevno svetlo i narušava privatnost nedeljama. Naša užad se namotavaju i zaključavaju čim se radni dan završi, ostavljajući vašu zgradu slobodnom.')}
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
