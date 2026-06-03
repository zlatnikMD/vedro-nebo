'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useLanguage } from '@/context/LanguageContext';
import { Menu, X, Sun, Moon, Phone, Construction } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

export default function Navigation() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Prevent hydration mismatch & track scroll
  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLanguageChange = (newLang: 'lat' | 'cir' | 'ru') => {
    setLanguage(newLang);
    if (newLang === 'ru') {
      if (!pathname.startsWith('/ru')) {
        const newPath = pathname === '/' ? '/ru' : `/ru${pathname}`;
        router.push(newPath);
      }
    } else {
      if (pathname.startsWith('/ru')) {
        const newPath = pathname.replace(/^\/ru/, '') || '/';
        router.push(newPath);
      }
    }
  };

  const LINKS = [
    { label: t('Početna'), href: language === 'ru' ? '/ru' : '/' },
    { label: t('Skela vs Uže'), href: language === 'ru' ? '/ru#skela-vs-uze' : '/#skela-vs-uze' },
    { label: t('Usluge'), href: language === 'ru' ? '/ru/usluge' : '/usluge' },
    { label: t('Procena cene'), href: language === 'ru' ? '/ru#procena' : '/#procena' },
    { label: t('Kontakt'), href: language === 'ru' ? '/ru#kontakt' : '/#kontakt' }
  ];

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled 
          ? 'backdrop-blur-lg bg-background/95 dark:bg-background/85 border-b border-border/80 shadow-lg shadow-zinc-950/5' 
          : 'backdrop-blur-md bg-background/60 border-b border-border/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href={language === 'ru' ? '/ru' : '/'} className="flex items-center gap-2.5 group">
          <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:scale-105 transition-all">
            <Construction className="w-5 h-5" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-display font-black text-lg leading-none uppercase tracking-tight text-zinc-950 dark:text-white transition-colors">
              {t('VEDRO NEBO')}
            </span>
            <span className="text-[10px] font-bold text-primary tracking-widest uppercase mt-0.5">
              {t('Visinski Radovi')}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-xs font-bold tracking-wider uppercase text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors duration-200 py-2 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions (Phone / Language Switcher / Theme Toggle / Hamburger) */}
        <div className="flex items-center gap-3">
          
          {/* Quick Call */}
          <a
            href="tel:0640028111"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-all active:scale-95"
          >
            <Phone className="w-3.5 h-3.5 text-primary" />
            064 00 28 111
          </a>

          {/* Serbian language switcher: Segmented ЋИР / LAT */}
          {mounted && (
            <div className="flex items-center bg-zinc-100 dark:bg-zinc-900/60 border border-border/40 rounded-xl p-0.5">
              <button
                onClick={() => handleLanguageChange('cir')}
                className={`px-2.5 py-1.5 rounded-lg text-[10px] font-extrabold tracking-wider transition-all cursor-pointer ${
                  language === 'cir'
                    ? 'bg-primary text-white shadow-sm shadow-primary/10'
                    : 'text-zinc-550 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-300'
                }`}
                title={t('Srpski jezik - Ćirilica')}
              >
                ЋИР
              </button>
              <div className="h-3.5 w-[1px] bg-border/40 mx-0.5" />
              <button
                onClick={() => handleLanguageChange('lat')}
                className={`px-2.5 py-1.5 rounded-lg text-[10px] font-extrabold tracking-wider transition-all cursor-pointer ${
                  language === 'lat'
                    ? 'bg-primary text-white shadow-sm shadow-primary/10'
                    : 'text-zinc-550 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-300'
                }`}
                title={t('Srpski jezik - Latinica')}
              >
                LAT
              </button>
            </div>
          )}

          {/* Russian language button */}
          {mounted && (
            <button
              onClick={() => handleLanguageChange('ru')}

              className={`px-3 py-2 rounded-xl border transition-all text-xs font-bold cursor-pointer ${
                language === 'ru'
                  ? 'bg-primary border-primary text-white shadow-md shadow-primary/10'
                  : 'border-border/40 bg-zinc-100 dark:bg-zinc-900/60 hover:bg-zinc-200 dark:hover:bg-zinc-900 text-zinc-650 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
              title={t('Ruski jezik')}
            >
              РУС
            </button>
          )}

          {/* Theme Toggle Button */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="relative h-10 w-10 flex items-center justify-center rounded-xl border border-border/40 hover:bg-zinc-200 dark:hover:bg-zinc-900 transition-colors text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
              aria-label={t('Prebaci temu')}
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </button>
          )}

          {/* Hamburger Menu Trigger */}
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden p-2.5 rounded-xl border border-border/40 hover:bg-zinc-200 dark:hover:bg-zinc-900 transition-colors text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
            aria-label={t('Otvori meni')}
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>

      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {open && (
          <>
            {/* Dark background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setOpen(false)}
            />

            {/* Sliding Drawer */}
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-80 bg-background dark:bg-zinc-950 border-l border-border/40 dark:border-white/5 z-50 p-8 lg:hidden flex flex-col justify-between"
            >
              <div className="flex flex-col gap-8">
                
                {/* Header inside drawer */}
                <div className="flex items-center justify-between border-b border-border/40 dark:border-white/5 pb-6">
                  <div className="flex items-center gap-2">
                    <Construction className="w-5 h-5 text-primary" />
                    <span className="font-display font-black text-zinc-950 dark:text-white text-sm uppercase">{t('Meni')}</span>
                  </div>
                  <button
                    onClick={() => setOpen(false)}
                    className="p-2 rounded-lg border border-border/40 dark:border-white/5 hover:bg-zinc-200 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Mobile Links */}
                <div className="flex flex-col gap-5">
                  {LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-sm font-bold tracking-wider uppercase text-zinc-750 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Mobile Drawer Footer */}
              <div className="border-t border-border/40 dark:border-white/5 pt-6 flex flex-col gap-4">
                <a
                  href="tel:0640028111"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-primary text-white hover:bg-primary/95 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  {t('Pozovite nas')}
                </a>
                <span className="text-[10px] text-center text-zinc-500 dark:text-zinc-650 font-bold uppercase tracking-wider">
                  © {new Date().getFullYear()} {t('Vedro Nebo Beograd')}
                </span>
              </div>

            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
