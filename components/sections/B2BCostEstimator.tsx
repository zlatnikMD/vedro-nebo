'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { Calculator, CheckCircle2, ChevronRight, ChevronLeft, ArrowRight, ClipboardCheck } from 'lucide-react';

const SERVICES = [
  { id: 'dilatacije', name: 'Zaptivanje pukotina i dilatacija', unit: 'metara dužnih', basePrice: 10, placeholder: 'npr. 120' },
  { id: 'krovovi', name: 'Hidroizolacija i popravka krovova', unit: 'metara kvadratnih', basePrice: 15, placeholder: 'npr. 80' },
  { id: 'termoizolacija', name: 'Ugradnja termoizolacije', unit: 'metara kvadratnih', basePrice: 25, placeholder: 'npr. 200' },
  { id: 'pranje', name: 'Pranje prozora na visini', unit: 'metara kvadratnih', basePrice: 3, placeholder: 'npr. 350' },
  { id: 'oluci', name: 'Čišćenje i servis oluka', unit: 'metara dužnih', basePrice: 6, placeholder: 'npr. 50' },
  { id: 'molersko', name: 'Farbarski radovi na visini', unit: 'metara kvadratnih', basePrice: 12, placeholder: 'npr. 400' },
  { id: 'drvece', name: 'Potkresivanje i seča opasnog drveća', unit: 'stabala', basePrice: 150, placeholder: 'npr. 3' }
];

const ACCESS_TYPES = [
  { id: 'hatch', name: 'Izlaz na krov (krovni otvor)', difficulty: 1.0 },
  { id: 'terrace', name: 'Sidrenje sa terasa/prozora stanova', difficulty: 1.25 },
  { id: 'flat-roof', name: 'Ravan krov sa betonskim vencem', difficulty: 0.9 },
  { id: 'none', name: 'Nepoznat / Komplikovan pristup', difficulty: 1.15 }
];

export default function B2BCostEstimator() {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(SERVICES[0].id);
  const [quantity, setQuantity] = useState('');
  const [height, setHeight] = useState('5'); // in floors
  const [accessType, setAccessType] = useState(ACCESS_TYPES[2].id);
  
  // Lead details
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  
  // Submit state
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentService = SERVICES.find(s => s.id === selectedService) || SERVICES[0];
  const currentAccess = ACCESS_TYPES.find(a => a.id === accessType) || ACCESS_TYPES[2];

  // Calculate estimated complexity
  const parsedQty = parseFloat(quantity) || 0;
  const floors = parseFloat(height) || 1;
  
  // Rigging complexity calculation
  let recommendedCrew = 2;
  if (floors > 10 || parsedQty > 200) recommendedCrew = 3;
  if (floors > 20 || parsedQty > 500) recommendedCrew = 4;

  let estimatedDays = '1-2';
  if (parsedQty > 150) estimatedDays = '2-3';
  if (parsedQty > 350) estimatedDays = '4-6';
  if (parsedQty > 1000) estimatedDays = '7+';

  const handleNext = () => {
    if (step === 1 && !quantity) {
      alert(t('Molimo unesite okvirnu količinu.'));
      return;
    }
    setStep(prev => prev + 1);
  };

  const handlePrev = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone || !clientEmail || !location) {
      alert(t('Molimo popunite sva obavezna polja.'));
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <section id="procena" className="py-24 sm:py-32 bg-background border-t border-border/40 transition-colors duration-300 relative">
      <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-1.5 rounded-full">
            {t('Interaktivni modul')}
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-zinc-950 dark:text-white uppercase mt-6 transition-colors">
            {t('Besplatna procena radova')}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-800 dark:text-zinc-300 max-w-2xl mx-auto transition-colors">
            {t('Odaberite vrstu radova i unesite osnovne podatke o zgradi. Naš kalkulator će odmah proceniti optimalan broj alpinista i vreme trajanja, a mi ćemo vam pripremiti tačnu ponudu.')}
          </p>
        </div>

        {/* Calculator Card Container */}
        <div className="rounded-2xl border border-border/40 bg-white/50 dark:bg-zinc-900/30 backdrop-blur-md overflow-hidden shadow-2xl shadow-black/5 dark:shadow-black/40 transition-colors duration-300">
          
          {/* Progress Bar */}
          <div className="h-1 w-full bg-zinc-200 dark:bg-zinc-800 transition-colors">
            <div 
              className="h-full bg-primary transition-all duration-500 ease-out" 
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          <div className="p-8 sm:p-12">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <div key="form">
                  {/* STEP 1: Service selection and dimensions */}
                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col gap-6"
                    >
                      <h3 className="text-xl font-display font-bold text-zinc-950 dark:text-white uppercase flex items-center gap-2 transition-colors">
                        <span className="h-6 w-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center border border-primary/20">1</span>
                        {t('Odaberite vrstu posla i dimenzije')}
                      </h3>
                      
                      <div className="grid sm:grid-cols-2 gap-6 mt-2">
                        {/* Select Service */}
                        <div className="flex flex-col gap-2 text-left">
                          <label className="text-xs font-bold text-zinc-950 dark:text-zinc-200 tracking-wider uppercase transition-colors">
                            {t('Šta treba da se radi?')}
                          </label>
                          <select 
                            value={selectedService}
                            onChange={(e) => {
                              setSelectedService(e.target.value);
                              setQuantity('');
                            }}
                            className="w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950 px-4 py-3.5 text-sm text-zinc-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all cursor-pointer"
                          >
                            {SERVICES.map(s => (
                              <option key={s.id} value={s.id} className="text-zinc-950 dark:text-white bg-white dark:bg-zinc-950">{t(s.name)}</option>
                            ))}
                          </select>
                        </div>

                        {/* Input Quantity */}
                        <div className="flex flex-col gap-2 text-left">
                          <label className="text-xs font-bold text-zinc-950 dark:text-zinc-200 tracking-wider uppercase transition-colors">
                            {t('Okvirna količina (dužina/površina):')} ({t(currentService.unit)}):
                          </label>
                          <input 
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            placeholder={t(currentService.placeholder)}
                            min="1"
                            className="w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6 mt-2">
                        {/* Height of Building */}
                        <div className="flex flex-col gap-2 text-left">
                          <label className="text-xs font-bold text-zinc-950 dark:text-zinc-200 tracking-wider uppercase transition-colors">
                            {t('Koliko zgrada ima spratova?')}
                          </label>
                          <input 
                            type="number"
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                            placeholder="npr. 5"
                            min="1"
                            className="w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          />
                        </div>

                        {/* Access Type */}
                        <div className="flex flex-col gap-2 text-left">
                          <label className="text-xs font-bold text-zinc-950 dark:text-zinc-200 tracking-wider uppercase transition-colors">
                            {t('Kakav je pristup krovu zgrade?')}
                          </label>
                          <select 
                            value={accessType}
                            onChange={(e) => setAccessType(e.target.value)}
                            className="w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950 px-4 py-3.5 text-sm text-zinc-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all cursor-pointer"
                          >
                            {ACCESS_TYPES.map(a => (
                              <option key={a.id} value={a.id} className="text-zinc-950 dark:text-white bg-white dark:bg-zinc-950">{t(a.name)}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="mt-8 flex justify-end">
                        <button
                          type="button"
                          onClick={handleNext}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-primary text-white hover:bg-primary/95 transition-all hover:scale-105 active:scale-[0.98] cursor-pointer"
                        >
                          {t('Sledeći Korak')}
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: Complexity review */}
                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col gap-6"
                    >
                      <h3 className="text-xl font-display font-bold text-zinc-950 dark:text-white uppercase flex items-center gap-2 transition-colors">
                        <span className="h-6 w-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center border border-primary/20">2</span>
                        {t('Planiranje izvođenja radova')}
                      </h3>
                      
                      <p className="text-sm text-zinc-800 dark:text-zinc-300 text-left transition-colors">
                        {t('Na osnovu visine zgrade i načina pristupa, evo prve stručne procene potrebnih resursa za bezbedan rad:')}
                      </p>

                      <div className="grid sm:grid-cols-3 gap-4 mt-2">
                        {/* Box 1: Team size */}
                        <div className="p-5 rounded-xl border border-border/40 bg-zinc-100/50 dark:bg-zinc-950/50 flex flex-col justify-center items-center text-center transition-colors">
                          <span className="text-zinc-850 dark:text-zinc-300 text-xs font-bold uppercase tracking-wider transition-colors">{t('Potreban broj ljudi')}</span>
                          <span className="text-2xl font-display font-black text-primary mt-2">{recommendedCrew} {t('Alpinista')}</span>
                          <span className="text-[10px] text-zinc-800 dark:text-zinc-300 mt-1">{t('Bezbednosni minimum')}</span>
                        </div>
                        {/* Box 2: Duration */}
                        <div className="p-5 rounded-xl border border-border/40 bg-zinc-100/50 dark:bg-zinc-950/50 flex flex-col justify-center items-center text-center transition-colors">
                          <span className="text-zinc-850 dark:text-zinc-300 text-xs font-bold uppercase tracking-wider transition-colors">{t('Vreme trajanja radova')}</span>
                          <span className="text-2xl font-display font-black text-zinc-950 dark:text-white mt-2 transition-colors">{estimatedDays} {t('Dana')}</span>
                          <span className="text-[10px] text-zinc-800 dark:text-zinc-300 mt-1">{t('Efektivnog rada')}</span>
                        </div>
                        {/* Box 3: Rigging level */}
                        <div className="p-5 rounded-xl border border-border/40 bg-zinc-100/50 dark:bg-zinc-950/50 flex flex-col justify-center items-center text-center transition-colors">
                          <span className="text-zinc-850 dark:text-zinc-300 text-xs font-bold uppercase tracking-wider transition-colors">{t('Zahtevnost sidrenja')}</span>
                          <span className="text-2xl font-display font-black text-amber-500 mt-2">
                            {floors > 10 ? t('Visoka') : t('Standardna')}
                          </span>
                          <span className="text-[10px] text-zinc-800 dark:text-zinc-300 mt-1">{t('Pristup:')} {t(currentAccess.name.split(' (')[0])}</span>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-xs text-zinc-800 dark:text-zinc-300 leading-relaxed mt-2 flex gap-3 items-start text-left transition-colors">
                        <ClipboardCheck className="w-5 h-5 text-primary flex-shrink-0" />
                        <div>
                          <span className="font-bold text-zinc-950 dark:text-white block mb-0.5 transition-colors">{t('Operativna napomena:')}</span>
                          {t('Radovi na zgradi od')} {floors} {t('spratova pristupom preko')} &quot;{t(currentAccess.name.toLowerCase())}&quot; {t('zahtevaju uspostavljanje dvostrukog sigurnosnog sidrišta po standardu SRPS EN 795 i korišćenje isključivo statičkih užadi promera 10.5mm.')}
                        </div>
                      </div>

                      <div className="mt-8 flex justify-between">
                        <button
                          type="button"
                          onClick={handlePrev}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-700 transition-all cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          {t('Nazad')}
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-primary text-white hover:bg-primary/95 transition-all hover:scale-105 active:scale-[0.98] cursor-pointer"
                        >
                          {t('Zatražite Ponudu')}
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: Quote Request Form */}
                  {step === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-xl font-display font-bold text-zinc-950 dark:text-white uppercase flex items-center gap-2 mb-6 transition-colors">
                        <span className="h-6 w-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center border border-primary/20">3</span>
                        {t('Gde dolazimo i kome šaljemo ponudu')}
                      </h3>

                      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        
                        <div className="grid sm:grid-cols-2 gap-5">
                          <div className="flex flex-col gap-2 text-left">
                            <label className="text-[10px] font-bold text-zinc-950 dark:text-zinc-200 tracking-wider uppercase transition-colors">
                              {t('Vaše ime i prezime / Naziv firme ili stambene zajednice:')}
                            </label>
                            <input 
                              type="text"
                              required
                              value={clientName}
                              onChange={(e) => setClientName(e.target.value)}
                              placeholder={t('npr. Stambena zajednica Požeška 45, Banovo brdo')}
                              className="w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            />
                          </div>
                          
                          <div className="flex flex-col gap-2 text-left">
                            <label className="text-[10px] font-bold text-zinc-950 dark:text-zinc-200 tracking-wider uppercase transition-colors">
                              {t('Broj telefona:')}
                            </label>
                            <input 
                              type="tel"
                              required
                              value={clientPhone}
                              onChange={(e) => setClientPhone(e.target.value)}
                              placeholder="npr. 064 XXXXXXX"
                              className="w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-5">
                          <div className="flex flex-col gap-2 text-left">
                            <label className="text-[10px] font-bold text-zinc-950 dark:text-zinc-200 tracking-wider uppercase transition-colors">
                              {t('E-mail adresa:')}
                            </label>
                            <input 
                              type="email"
                              required
                              value={clientEmail}
                              onChange={(e) => setClientEmail(e.target.value)}
                              placeholder="npr. upravnik@gmail.com"
                              className="w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            />
                          </div>

                          <div className="flex flex-col gap-2 text-left">
                            <label className="text-[10px] font-bold text-zinc-950 dark:text-zinc-200 tracking-wider uppercase transition-colors">
                              {t('Adresa na kojoj se nalazi zgrada:')}
                            </label>
                            <input 
                              type="text"
                              required
                              value={location}
                              onChange={(e) => setLocation(e.target.value)}
                              placeholder={t('npr. Jurija Gagarina 12, Novi Beograd')}
                              className="w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            />
                          </div>
                        </div>

                        <div className="flex flex-col gap-2 text-left">
                          <label className="text-[10px] font-bold text-zinc-950 dark:text-zinc-200 tracking-wider uppercase transition-colors">
                            {t('Dodatne napomene ili specifičnosti (opciono):')}
                          </label>
                          <textarea 
                            rows={3}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder={t('npr. Voda se javlja iznad stana broj 14 pri jačim kišama, krov je prekriven crepom...')}
                            className="w-full rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                          />
                        </div>

                        {/* Summary of calculations */}
                        <div className="p-4 rounded-xl bg-zinc-200/50 dark:bg-zinc-950 border border-border/40 text-xs text-zinc-800 dark:text-zinc-300 flex flex-wrap justify-between items-center gap-3 text-left transition-colors">
                          <div>
                            <span className="font-bold text-zinc-950 dark:text-white block transition-colors">{t('Usluga:')} {t(currentService.name)}</span>
                            {t('Količina:')} {parsedQty} {t(currentService.unit)} | {floors} {t('spratova')}
                          </div>
                          <div className="text-right">
                            {t('Procenjen tim:')} <span className="font-bold text-zinc-950 dark:text-white transition-colors">{recommendedCrew} {t('alpinista')}</span>
                          </div>
                        </div>

                        <div className="mt-4 flex justify-between">
                          <button
                            type="button"
                            onClick={handlePrev}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-700 transition-all cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            {t('Nazad')}
                          </button>
                          <button
                            type="submit"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-primary text-white hover:bg-primary/95 transition-all hover:scale-105 active:scale-[0.98] cursor-pointer"
                          >
                            {t('Pošaljite Upit')}
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>

                      </form>
                    </motion.div>
                  )}
                </div>
              ) : (
                /* SUCCESS SCREEN */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center text-center py-12"
                >
                  <div className="h-16 w-16 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-zinc-950 dark:text-white uppercase leading-none transition-colors">
                    {t('Upit je uspešno poslat!')}
                  </h3>
                  
                  <p className="mt-4 text-sm text-zinc-850 dark:text-zinc-300 max-w-md leading-relaxed transition-colors">
                    {t('Hvala vam na poverenju,')} **{clientName}**. {t('Naš tehnički vođa alpinističkog tima će detaljno pregledati specifikacije objekta u')} **{location}** {t('i poslati vam pisanu procenu i ponudu na')} **{clientEmail}** {t('ili vas kontaktirati telefonom u roku od 24h.')}
                  </p>

                  <div className="p-6 rounded-xl border border-border/40 bg-zinc-100/50 dark:bg-zinc-950/30 text-left text-xs text-zinc-800 dark:text-zinc-300 max-w-lg mt-8 flex flex-col gap-2 transition-colors">
                    <div className="flex justify-between border-b border-border/40 pb-2">
                      <span className="font-bold text-zinc-500 dark:text-zinc-405">{t('Šifra upita:')}</span>
                      <span className="font-mono text-zinc-900 dark:text-zinc-200">VN-{Math.floor(100000 + Math.random() * 900000)}</span>
                    </div>
                    <div className="flex justify-between border-b border-border/40 pb-2">
                      <span className="font-bold text-zinc-500 dark:text-zinc-405">{t('Usluga:')}</span>
                      <span className="text-zinc-900 dark:text-zinc-200">{t(currentService.name)}</span>
                    </div>
                    <div className="flex justify-between pb-1">
                      <span className="font-bold text-zinc-500 dark:text-zinc-405">{t('Procenjeno vreme izlaska:')}</span>
                      <span className="text-primary font-bold">{t('Danas / sutra')}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setQuantity('');
                      setClientName('');
                      setClientPhone('');
                      setClientEmail('');
                      setLocation('');
                      setNotes('');
                      setIsSubmitted(false);
                    }}
                    className="mt-10 px-6 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-800 text-xs font-bold text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-700 transition-all cursor-pointer"
                  >
                    {t('Izračunajte ponovo')}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
