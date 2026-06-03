'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowDown, Phone, Award, Shield } from 'lucide-react';

export default function ScrollDrivenClimberHero() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Track mouse movement for wind sway
  const handleMouseMove = (e: React.MouseEvent) => {
    if (typeof window !== 'undefined') {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 30; // Max 15px sway
      const y = (clientY / window.innerHeight - 0.5) * 30;
      setMousePosition({ x, y });
    }
  };

  // Scroll tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth springs for animations
  const smoothProgress = useSpring(scrollYProgress, { damping: 25, stiffness: 120 });
  
  // Parallax calculations
  const skyY = useTransform(smoothProgress, [0, 1], ["0%", "-10%"]);
  const skylineY = useTransform(smoothProgress, [0, 1], ["0%", "-20%"]);
  const buildingY = useTransform(smoothProgress, [0, 1], ["10%", "-25%"]);
  
  // Climber descends as user scrolls
  const climberY = useTransform(smoothProgress, [0, 1], ["15vh", "75vh"]);
  
  // Text opacities and scales for cinematic reveals
  const text1Opacity = useTransform(smoothProgress, [0, 0.25], [1, 0]);
  const text1Y = useTransform(smoothProgress, [0, 0.25], [0, -50]);
  
  const text2Opacity = useTransform(smoothProgress, [0.25, 0.55, 0.8], [0, 1, 0]);
  const text2Y = useTransform(smoothProgress, [0.25, 0.55, 0.8], [30, 0, -30]);
  
  const text3Opacity = useTransform(smoothProgress, [0.8, 0.95, 1.0], [0, 1, 1]);
  const text3Y = useTransform(smoothProgress, [0.8, 0.95], [30, 0]);

  // Spring physics for mouse sway
  const swayX = useSpring(0, { damping: 15, stiffness: 80 });
  
  useEffect(() => {
    swayX.set(mousePosition.x);
  }, [mousePosition.x, swayX]);

  return (
    <div 
      ref={containerRef} 
      className="relative h-[135vh] bg-background dark:bg-black overflow-hidden select-none transition-colors duration-300"
      onMouseMove={handleMouseMove}
    >
      {/* Sticky viewport container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Layer 1: Cinematic Sky & Fog (Parallax 0.1) */}
        <motion.div 
          style={{ y: skyY }}
          className="absolute inset-0 bg-gradient-to-b from-zinc-300 via-zinc-200 to-background dark:from-[#020205] dark:via-[#0b0c16] dark:to-[#05060b] z-0 transition-colors duration-300"
        >
          {/* Subtle noise and light flare overlay */}
          <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] bg-radial from-primary/5 via-transparent to-transparent blur-3xl pointer-events-none" />
        </motion.div>

        {/* Layer 2: Belgrade Skyline Vector Outline (Parallax 0.2) */}
        <motion.div
          style={{ y: skylineY }}
          className="absolute bottom-0 left-0 right-0 h-[30vh] opacity-25 z-10 pointer-events-none flex items-end"
        >
          <svg className="w-full h-full text-zinc-500 dark:text-zinc-800 fill-current transition-colors" viewBox="0 0 1440 200" preserveAspectRatio="none">
            <path d="M0,200 L0,150 L30,150 L30,170 L80,170 L80,140 L120,140 L120,160 L180,160 L180,120 L220,120 L220,180 L280,180 L280,145 L320,145 L320,175 L380,175 L380,110 L440,110 L440,165 L500,165 L500,130 L560,130 L560,180 L620,180 L620,90 L680,90 L680,160 L740,160 L740,140 L800,140 L800,175 L860,175 L860,120 L920,120 L920,160 L980,160 L980,110 L1040,110 L1040,170 L1100,170 L1100,130 L1160,130 L1160,180 L1220,180 L1220,95 L1280,95 L1280,165 L1340,165 L1340,140 L1400,140 L1400,160 L1440,150 L1440,200 Z" />
          </svg>
        </motion.div>

        {/* Layer 3: Glass Skyscraper Facade (Parallax 0.6) */}
        <motion.div
          style={{ y: buildingY }}
          className="absolute right-[5%] md:right-[15%] top-[-20%] w-[320px] md:w-[480px] h-[180vh] border-x border-black/5 dark:border-white/5 bg-gradient-to-b from-zinc-300/20 via-zinc-400/10 to-zinc-300/40 dark:from-zinc-950/20 dark:via-zinc-900/10 dark:to-zinc-950/40 backdrop-blur-[2px] z-10 flex flex-col justify-between transition-colors duration-300"
        >
          {/* Vertical steel girders and glass window panes */}
          <div className="absolute inset-0 grid grid-cols-6 gap-x-2 md:gap-x-4 p-4 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-full border-r border-black/5 dark:border-white/5 relative flex flex-col justify-around transition-colors">
                {[...Array(20)].map((_, j) => (
                  <div 
                    key={j} 
                    className="h-10 border-b border-black/5 dark:border-white/5 bg-zinc-200/40 dark:bg-zinc-950/40 relative group overflow-hidden transition-colors"
                  >
                    {/* Simulated window reflections */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.02] to-white/0 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[2000ms]" />
                    {/* Random glowing room light (deterministic to avoid hydration mismatch) */}
                    {((i * 13 + j * 37) % 7 === 0) && (
                      <div className="absolute bottom-1 right-1 w-2 h-1 bg-amber-500/20 blur-[1px]" />
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Cinematic Linear Gradient Overlay for maximum text legibility */}
        <div className="absolute inset-y-0 left-0 w-full md:w-[60%] bg-gradient-to-r from-background via-background/85 to-transparent dark:from-black dark:via-black/85 dark:to-transparent pointer-events-none z-20 transition-all duration-300" />
        <div className="absolute inset-x-0 bottom-0 h-[20vh] bg-gradient-to-t from-background to-transparent dark:from-black dark:to-transparent pointer-events-none z-20 transition-all duration-300" />

        {/* Layer 4: The Abseiling Climber on the Rope */}
        <div className="absolute right-[12%] md:right-[25%] inset-y-0 w-[4px] z-30 pointer-events-none">
          {/* Safety Rope */}
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-zinc-400 dark:bg-zinc-700/60 shadow-[0_0_8px_rgba(255,255,255,0.1)] transition-colors" />
          
          {/* Climber Anchor Wire Frame */}
          <motion.div
            style={{ 
              y: climberY,
              x: swayX,
              rotate: useTransform(swayX, [-30, 30], [-8, 8])
            }}
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 flex items-center justify-center"
          >
            {/* Highly detailed Industrial Abseiler SVG */}
            <svg 
              viewBox="0 0 200 200" 
              className="w-full h-full text-primary filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.85)]"
            >
              {/* Harness ropes */}
              <line x1="100" y1="0" x2="100" y2="105" stroke="currentColor" strokeWidth="2" strokeDasharray="1 1" />
              <line x1="100" y1="105" x2="80" y2="125" stroke="currentColor" strokeWidth="3" />
              <line x1="100" y1="105" x2="120" y2="115" stroke="currentColor" strokeWidth="3" />
              
              {/* Body elements */}
              {/* Helmet */}
              <ellipse cx="100" cy="55" rx="14" ry="12" fill="#f97316" />
              <rect x="95" y="64" width="10" height="4" fill="#18181b" />
              
              {/* Torso/Harness jacket */}
              <path d="M80,75 C80,75 100,68 120,75 L125,110 C125,110 100,118 75,110 Z" fill="#27272a" stroke="currentColor" strokeWidth="2" />
              
              {/* Safety vest straps */}
              <path d="M88,73 L92,112 M112,73 L108,112" stroke="#f97316" strokeWidth="4" />
              
              {/* Left leg (bent, supporting against building) */}
              <path d="M80,110 L60,130 L95,160" fill="none" stroke="#27272a" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M80,110 L60,130 L95,160" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* Right leg (dangling slightly) */}
              <path d="M115,110 L125,140 L135,165" fill="none" stroke="#18181b" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* Right arm (holding descend control device) */}
              <path d="M118,80 L140,90 L102,104" fill="none" stroke="#27272a" strokeWidth="10" strokeLinecap="round" />
              <circle cx="102" cy="104" r="5" fill="#e4e4e7" />
              
              {/* Left arm (cleaning squeegee or roller in hand) */}
              <path d="M82,80 L55,75 L45,55" fill="none" stroke="#27272a" strokeWidth="10" strokeLinecap="round" />
              {/* Squeegee tool */}
              <line x1="30" y1="55" x2="60" y2="55" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
              <line x1="45" y1="55" x2="45" y2="65" stroke="#a1a1aa" strokeWidth="4" strokeLinecap="round" />

              {/* Water spray/sparkles micro-details */}
              <motion.circle 
                cx="35" cy="45" r="2" fill="#38bdf8" 
                animate={{ y: [0, 15], x: [0, -10], opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8, delay: 0.1 }}
              />
              <motion.circle 
                cx="42" cy="40" r="1.5" fill="#38bdf8" 
                animate={{ y: [0, 20], x: [0, -15], opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
              />
            </svg>
          </motion.div>
        </div>

        {/* Layer 5: Overlapping Cinematic Copy (Phase-by-Phase Screen Overlay) */}
        <div className="absolute inset-0 z-40 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col justify-center items-start pointer-events-none">
          
          {/* Phase 1: Main Landing Title */}
          <motion.div 
            style={{ opacity: text1Opacity, y: text1Y }}
            className="w-full md:max-w-2xl flex flex-col items-start text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-6">
              <Award className="w-3.5 h-3.5" />
              {t('Sertifikovani Visinski Radnici')}
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-black tracking-tight leading-none text-zinc-950 dark:text-white uppercase transition-colors">
              {t('RADOVI NA VISINI')}
              <span className="block mt-2 bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent">
                {t('BEZ SKELE.')}
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-zinc-700 dark:text-zinc-400 font-normal leading-relaxed max-w-lg transition-colors">
              {t('Profesionalni industrijski alpinizam i pristup užetom. Rešavamo sve probleme na fasadama, krovovima i nepristupačnim mestima u Beogradu i širom Srbije.')}
            </p>
            <div className="mt-10 flex flex-wrap gap-4 pointer-events-auto">
              <a 
                href="#kontakt" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-primary text-white hover:bg-primary/95 transition-all duration-300 hover:scale-105 active:scale-[0.98] shadow-lg shadow-primary/20"
              >
                <Phone className="w-4 h-4" />
                {t('Pozovite nas')}
              </a>
              <a 
                href="#usluge" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-700 transition-all duration-300"
              >
                {t('Naše Usluge')}
              </a>
            </div>
            
            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-6 sm:left-8 lg:left-12 flex items-center gap-3 text-zinc-500 dark:text-zinc-500 animate-pulse transition-colors">
              <span className="text-xs font-bold tracking-widest uppercase">{t('Skrolujte nadole')}</span>
              <ArrowDown className="w-4 h-4" />
            </div>
          </motion.div>

          {/* Phase 2: Core Rope Access Value */}
          <motion.div 
            style={{ opacity: text2Opacity, y: text2Y }}
            className="absolute left-6 sm:left-8 lg:left-12 max-w-xl text-left flex flex-col items-start justify-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-6">
              <Shield className="w-3.5 h-3.5" />
              {t('Maksimalna Efikasnost')}
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-black text-zinc-950 dark:text-white uppercase leading-tight transition-colors">
              {t('Efikasnost industrijskog užeta')}
            </h2>
            <p className="mt-6 text-base sm:text-lg text-zinc-700 dark:text-zinc-400 leading-relaxed transition-colors">
              {t('Zaboravite na dane montiranja i troškove skupih građevinskih skela. Pristup užetom omogućava našim alpinistima početak rada u roku od 30 minuta, uz nulto ometanje stanara i prolaznika.')}
            </p>
          </motion.div>

          {/* Phase 3: Bottom action prompt */}
          <motion.div 
            style={{ opacity: text3Opacity, y: text3Y }}
            className="absolute left-6 sm:left-8 lg:left-12 max-w-2xl text-left flex flex-col items-start justify-center"
          >
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-black text-zinc-950 dark:text-white uppercase leading-tight transition-colors">
              {t('Tamo gde je nemoguće prići')}
            </h2>
            <p className="mt-6 text-base sm:text-lg text-zinc-700 dark:text-zinc-400 leading-relaxed max-w-xl transition-colors">
              {t('Imate prokišnjavanje na nepristupačnom delu krova, oštećenu fasadu ili popucale dilatacije? Naš tim sertifikovanih profesionalaca Vedro Nebo rešava najzahtevnije projekte bezbedno i dugoročno.')}
            </p>
            <div className="mt-8 flex flex-wrap gap-4 pointer-events-auto">
              <a 
                href="#procena" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-primary text-white hover:bg-primary/95 transition-all duration-300 hover:scale-105 active:scale-[0.98] shadow-lg shadow-primary/25"
              >
                {t('Besplatna Procena Cene')}
              </a>
              <a 
                href="#usluge" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-700 transition-all duration-300"
              >
                {t('Pogledajte usluge')}
              </a>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
