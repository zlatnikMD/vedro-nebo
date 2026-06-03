'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { Image, ZoomIn, X, ChevronLeft, ChevronRight, Plus, Trash2, ShieldAlert } from 'lucide-react';

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  isCustom?: boolean;
}

const STATIC_IMAGES: GalleryItem[] = [
  {
    id: 'static-1',
    src: '/gallery/foto-1.jpg',
    alt: 'Alpinista popravlja hidroizolaciju na strmom krovu u Beogradu',
    caption: 'Sanacija prokišnjavanja i zamena crepa na strmom krovu'
  },
  {
    id: 'static-2',
    src: '/gallery/foto-2.jpg',
    alt: 'Alpinista lepi mrežicu i malteriše fasadu stambene zgrade',
    caption: 'Termoizolacija i reparacija demit fasade na visini'
  },
  {
    id: 'static-3',
    src: '/gallery/foto-3.jpg',
    alt: 'Profil visinskog radnika sa žutim šlemom pod oblacima',
    caption: 'Sertifikovani alpinista sa kompletnom sigurnosnom opremom'
  },
  {
    id: 'static-4',
    src: '/gallery/foto-4.jpg',
    alt: 'Visinski radnik sedi na ivici krova i podešava opremu',
    caption: 'Priprema sidrenja i dvostrukog sistema užadi na krovu'
  },
  {
    id: 'static-5',
    src: '/gallery/foto-5.jpg',
    alt: 'Alpinista spušta se niz fasadu i nanosi farbu',
    caption: 'Molersko-farbarski radovi na visokoj zgradi'
  },
  {
    id: 'static-6',
    src: '/gallery/foto-6.png',
    alt: 'Alpinista krpi i vrši sanaciju fasade zgrade na užetu',
    caption: 'Sanacija pukotina i čišćenje fasade na visini'
  },
  {
    id: 'static-7',
    src: '/gallery/foto-7.jpg',
    alt: 'Pogled odozdo na visoku zgradu sa sveže urađenom belom fasadom',
    caption: 'Kompletno završena termoizolacija i reparacija visoke zgrade'
  }
];

export default function Gallery() {
  const { t } = useLanguage();
  const [images, setImages] = useState<GalleryItem[]>(STATIC_IMAGES);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  
  // Owner Admin State
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [showPasscodeField, setShowPasscodeField] = useState(false);
  
  // Load custom images from localStorage on mount
  useEffect(() => {
    const savedCustomImages = localStorage.getItem('site-gallery-custom');
    if (savedCustomImages) {
      try {
        const parsed = JSON.parse(savedCustomImages) as GalleryItem[];
        setImages([...STATIC_IMAGES, ...parsed]);
      } catch (e) {
        console.error('Failed to parse custom images', e);
      }
    }
  }, []);

  // Lightbox controls
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? images.length - 1 : lightboxIndex - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === images.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowLeft') setLightboxIndex(lightboxIndex === 0 ? images.length - 1 : lightboxIndex - 1);
      if (e.key === 'ArrowRight') setLightboxIndex(lightboxIndex === images.length - 1 ? 0 : lightboxIndex + 1);
      if (e.key === 'Escape') setLightboxIndex(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, images.length]);

  // Handle Owner Image Upload (Converts to Base64 and saves to localStorage)
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();
    
    reader.onload = (event) => {
      if (event.target && typeof event.target.result === 'string') {
        const newImage: GalleryItem = {
          id: `custom-${Date.now()}`,
          src: event.target.result,
          alt: t('Slika sa terena koju je dodao vlasnik'),
          caption: t('Dodata fotografija sa izvedenih radova'),
          isCustom: true
        };

        const currentCustomStr = localStorage.getItem('site-gallery-custom');
        let currentCustom: GalleryItem[] = [];
        if (currentCustomStr) {
          try {
            currentCustom = JSON.parse(currentCustomStr);
          } catch (err) {}
        }

        const updatedCustom = [...currentCustom, newImage];
        localStorage.setItem('site-gallery-custom', JSON.stringify(updatedCustom));
        setImages([...STATIC_IMAGES, ...updatedCustom]);
      }
    };

    reader.readAsDataURL(file);
  };

  // Delete Custom Image
  const handleDeleteImage = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm(t('Da li ste sigurni da želite da obrišete ovu sliku iz galerije?'))) return;

    const currentCustomStr = localStorage.getItem('site-gallery-custom');
    if (currentCustomStr) {
      try {
        const currentCustom = JSON.parse(currentCustomStr) as GalleryItem[];
        const updatedCustom = currentCustom.filter(img => img.id !== id);
        localStorage.setItem('site-gallery-custom', JSON.stringify(updatedCustom));
        setImages([...STATIC_IMAGES, ...updatedCustom]);
      } catch (err) {}
    }
  };

  // Unlock Admin
  const handleUnlockAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'admin123') {
      setIsAdminUnlocked(true);
      setShowPasscodeField(false);
      setPasscode('');
    } else {
      alert(t('Pogrešna šifra! Pokušajte ponovo.'));
    }
  };

  return (
    <section id="galerija" className="py-24 sm:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-15 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-24 gap-6">
          <div className="max-w-xl text-left">
            <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-1.5 rounded-full">
              {t('Naši Projekti')}
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-zinc-950 dark:text-white uppercase mt-6">
              {t('Galerija sa terena')}
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-zinc-650 dark:text-zinc-400">
              {t('Pogledajte autentične fotografije naših alpinista na krovovima, fasadama i konstrukcijama u Beogradu.')}
            </p>
          </div>

          {/* Admin Toggle Trigger */}
          <div className="flex items-center gap-3">
            {!isAdminUnlocked ? (
              showPasscodeField ? (
                <form onSubmit={handleUnlockAdmin} className="flex gap-2 items-center bg-zinc-900/50 p-1.5 rounded-xl border border-white/5">
                  <input 
                    type="password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder={t('Šifra (admin123)')}
                    className="bg-zinc-950 border border-white/5 rounded-lg px-3 py-1.5 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button 
                    type="submit" 
                    className="px-3 py-1.5 bg-primary hover:bg-primary/90 text-white rounded-lg text-xs font-bold transition-all"
                  >
                    {t('Otključaj')}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setShowPasscodeField(false)} 
                    className="p-1.5 text-zinc-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setShowPasscodeField(true)}
                  className="px-4 py-2 rounded-xl border border-zinc-800 text-xs font-bold text-zinc-500 hover:text-white hover:border-zinc-700 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Image className="w-3.5 h-3.5" />
                  {t('Upravljanje Slikama')}
                </button>
              )
            ) : (
              <div className="flex items-center gap-3">
                {/* Admin Mode Controls */}
                <label className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-all flex items-center gap-2 cursor-pointer">
                  <Plus className="w-4 h-4" />
                  {t('Dodaj sliku')}
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageUpload} 
                    className="hidden" 
                  />
                </label>
                <button
                  onClick={() => setIsAdminUnlocked(false)}
                  className="px-4 py-2 rounded-xl border border-zinc-800 text-xs font-bold text-red-500 hover:border-red-500/30 transition-all cursor-pointer"
                >
                  {t('Zaključaj mod')}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Gallery Grid (Asymmetrical Grid) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {images.map((img, idx) => (
            <div
              key={img.id}
              onClick={() => setLightboxIndex(idx)}
              className={`group relative rounded-2xl overflow-hidden border border-white/5 aspect-square bg-zinc-900 cursor-zoom-in hover:border-primary/30 transition-all duration-300 ${
                idx === 2 ? 'col-span-2 aspect-auto h-[260px] md:h-full lg:col-span-2' : ''
              }`}
            >
              {/* Image object */}
              <img 
                src={img.src} 
                alt={img.alt} 
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              
              {/* Lightbox Zoom Icon Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10 pointer-events-none">
                <ZoomIn className="w-8 h-8 text-primary" />
              </div>

              {/* Bottom text overlay on hover */}
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black via-black/60 to-transparent z-15 transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all text-left">
                <span className="text-[9px] text-primary font-black uppercase tracking-wider block">
                  {t('RAD NA VISINI')}
                </span>
                <span className="text-xs font-bold text-white block mt-0.5 line-clamp-1">
                  {img.caption}
                </span>
              </div>

              {/* Owner Delete Button if admin mode unlocked */}
              {isAdminUnlocked && img.isCustom && (
                <button
                  onClick={(e) => handleDeleteImage(img.id, e)}
                  className="absolute top-3 right-3 p-2 rounded-xl bg-red-500 text-white z-20 hover:bg-red-600 transition-all cursor-pointer shadow-lg"
                  title={t('Obriši sliku')}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Informative text below grid about persistence in Admin Mode */}
        {isAdminUnlocked && (
          <div className="mt-8 p-4 rounded-xl border border-primary/20 bg-primary/5 text-xs text-zinc-400 text-left flex gap-3 items-start">
            <ShieldAlert className="w-5 h-5 text-primary flex-shrink-0" />
            <div>
              <span className="font-bold text-white block mb-0.5">{t('Uputstvo za vlasnika:')}</span>
              {t('Slike koje dodate ovde se čuvaju u memoriji vašeg trenutnog pretraživača (LocalStorage). Da biste trajno ugradili ove fotografije u izvorni kod sajta kako bi ih videli svi posetioci, prekopirajte željene slike u folder')} <code className="text-primary">apps/vedro-nebo/public/gallery/</code> {t('i registrujte ih u fajlu')} <code className="text-primary">Gallery.tsx</code>.
            </div>
          </div>
        )}

      </div>

      {/* Lightbox Modal overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          >
            {/* Close trigger button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-xl border border-white/10 hover:bg-white/5 text-zinc-400 hover:text-white transition-colors cursor-pointer z-55"
              aria-label="Zatvori galeriju"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev Image controller */}
            <button
              onClick={handlePrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-zinc-900/60 border border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer z-55"
              aria-label="Prethodna slika"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Main Visual content */}
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[80vh] flex flex-col items-center gap-4 cursor-default z-50"
            >
              <img 
                src={images[lightboxIndex].src} 
                alt={images[lightboxIndex].alt} 
                className="max-w-full max-h-[70vh] object-contain rounded-xl border border-white/10 shadow-2xl"
              />
              <div className="text-center max-w-md">
                <p className="text-sm font-bold text-white">{images[lightboxIndex].caption}</p>
                <p className="text-xs text-zinc-500 mt-1">{images[lightboxIndex].alt}</p>
              </div>
            </motion.div>

            {/* Next Image controller */}
            <button
              onClick={handleNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-zinc-900/60 border border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer z-55"
              aria-label="Sledeća slika"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
