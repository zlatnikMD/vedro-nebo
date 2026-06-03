'use client';

import React from 'react';
import Navigation from '@/components/layout/Navigation';
import SocialSidebar from '@/components/layout/SocialSidebar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/layout/ScrollToTop';
import { useLanguage } from '@/context/LanguageContext';
import { 
  Building2, Umbrella, Shield, Paintbrush, Wind, Megaphone, 
  Wrench, Scissors, Snowflake, ShieldAlert, Phone 
} from 'lucide-react';

const SERVICES_LIST = [
  {
    title: 'Fugovanje dilatacija (zaptivanje spojeva)',
    slug: 'fugovanje-dilatacija-beograd',
    icon: Building2,
    tag: 'Fasade',
    desc: 'Sanacija i zaptivanje dilatacionih spojeva stambenih i poslovnih zgrada. Koristimo profesionalne poliuretanske mase (Sika) koje prate kretanje zgrade pri temperaturnim promenama i trajno sprečavaju curenje i buđ.'
  },
  {
    title: 'Hidroizolacija i popravka krovova',
    slug: 'hidroizolacija-krovova-beograd',
    icon: Umbrella,
    tag: 'Krovovi',
    desc: 'Zamena crepa, krpljenje i varenje limenih opšava oko dimnjaka, popravka spojeva i postavljanje novih hidroizolacionih premaza. Dolazimo do najstrmijih i najnepristupačnijih delova krova bez dizalica i skela.'
  },
  {
    title: 'Ugradnja termoizolacije (Demit fasade)',
    slug: 'termoizolacija-fasada-beograd',
    icon: Shield,
    tag: 'Termoizolacija',
    desc: 'Postavljanje stiropora ili kamene vune na spoljne zidove stanova ili cele vertikale. Takođe vršimo obijanje i sanaciju delova fasada koji se krune i prete da otpadnu na trotoar.'
  },
  {
    title: 'Farbarski radovi na visini',
    slug: 'molersko-farbarski-radovi-beograd',
    icon: Paintbrush,
    tag: 'Farbanje',
    desc: 'Priprema, uklanjanje rđe i bojenje industrijskih silosa, dimnjaka, visokih čeličnih stubova i fasada. Koristimo otporne industrijske premaze koji štite strukturu od korozije i vremenskih uticaja.'
  },
  {
    title: 'Pranje prozora na visini',
    slug: 'pranje-prozora-beograd',
    icon: Wind,
    tag: 'Staklo',
    desc: 'Profesionalno pranje prozora i održavanje staklenih zgrada, hotela i stambenih blokova. Radimo sa demineralizovanom vodom i ekološkim sredstvima koja ne ostavljaju fleke i duže štite staklo od prljanja.'
  },
  {
    title: 'Montaža i uklanjanje reklama',
    slug: 'postavljanje-reklama-beograd',
    icon: Megaphone,
    tag: 'Reklame',
    desc: 'Montaža i demontaža reklamnih cerada (mesh platna), svetlećih kutija i natpisa na fasadama, stubovima ili mostovima. Radimo brzo, bezbedno i bez ometanja saobraćaja.'
  },
  {
    title: 'Čišćenje i servis oluka',
    slug: 'ciscenje-oluka-beograd',
    icon: Wrench,
    tag: 'Oluci',
    desc: 'Čišćenje lišća i prljavštine, popravka naprslih delova, lemljenje pocinkovanih spojeva i montaža novih plastičnih ili limenih oluka na svim spratovima zgrade.'
  },
  {
    title: 'Seča i potkresivanje drveća',
    slug: 'secenje-drveca-beograd',
    icon: Scissors,
    tag: 'Seča',
    desc: 'Bezbedno orezivanje grana koje ugrožavaju krovove ili elektro-mreže. Kompletno uklanjanje opasnih i trulih stabala metodom seče deo-po-deo (arboristička tehnika) uz kontrolisano spuštanje užadima bez oštećenja okoline.'
  },
  {
    title: 'Uklanjanje snega i ledenica',
    slug: 'uklanjanje-snega-beograd',
    icon: Snowflake,
    tag: 'Zimski radovi',
    desc: 'Hitno skidanje ledenica i snežnih nanosa sa krovova, ivica i oluka zgrada. Brz izlazak na teren tokom zimskih nepogoda radi zaštite prolaznika i automobila.'
  },
  {
    title: 'Postavljanje snegobrana',
    slug: 'postavljanje-snegobrana-beograd',
    icon: ShieldAlert,
    tag: 'Krovovi',
    desc: 'Montaža snegobrana (linijskih i tačkastih) na krovovima sa crepom, tegolom ili limom. Sprečavamo klizanje snežnih lavina sa krova koje krive oluke i ugrožavaju prolaznike.'
  }
];

export default function UslugePage() {
  const { t } = useLanguage();

  return (
    <>
      <Navigation />
      <SocialSidebar />
      
      <main className="flex-grow bg-background py-24 sm:py-32 relative">
        <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />
        
        {/* Decorative lighting */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          
          {/* Header */}
          <div className="max-w-3xl text-left mb-16 sm:mb-24">
            <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-1.5 rounded-full">
              {t('Katalog radova')}
            </span>
            <h1 className="text-4xl sm:text-6xl font-display font-black tracking-tight text-zinc-950 dark:text-white uppercase mt-6 transition-colors">
              {t('Profesionalni visinski radovi bez skele')}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-zinc-650 dark:text-zinc-400 transition-colors">
              {t('Korišćenjem alpinističke opreme i užadi možemo bezbedno, brzo i po povoljnim cenama da izvedemo popravke, održavanje i hitne intervencije na bilo kom delu zgrade – bez troškova montiranja skele.')}
            </p>
          </div>

          {/* Grid list of services */}
          <div className="grid sm:grid-cols-2 gap-8">
            {SERVICES_LIST.map((srv) => {
              const IconComponent = srv.icon;
              return (
                <div 
                  key={srv.slug}
                  className="p-8 rounded-2xl border border-border/40 bg-white/50 dark:bg-zinc-900/10 hover:bg-white/80 dark:hover:bg-zinc-900/20 hover:border-primary/20 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="flex flex-col gap-5 text-left">
                    <div className="flex justify-between items-start">
                      <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-black text-primary tracking-widest uppercase bg-primary/10 px-3 py-1 rounded-full">
                        {t(srv.tag)}
                      </span>
                    </div>

                    <h2 className="text-xl font-display font-bold text-zinc-950 dark:text-white uppercase mt-2 transition-colors">
                      {t(srv.title)}
                    </h2>
                    
                    <p className="text-xs text-zinc-800 dark:text-zinc-400 leading-relaxed font-normal transition-colors">
                      {t(srv.desc)}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border/40 flex items-center justify-between">
                    <a 
                      href={`/usluge/${srv.slug}`}
                      className="text-xs font-bold text-primary hover:text-zinc-950 dark:hover:text-white uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                    >
                      {t('Prikaži detalje')}
                      <ChevronRightIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Contact CTA box at bottom */}
          <div className="mt-20 p-8 sm:p-12 rounded-2xl border border-border/40 bg-white/50 dark:bg-zinc-900/30 backdrop-blur-sm text-center flex flex-col items-center transition-colors">
            <h3 className="text-2xl sm:text-3xl font-display font-black text-zinc-950 dark:text-white uppercase transition-colors">
              {t('Želite besplatan pregled i procenu na terenu?')}
            </h3>
            <p className="mt-4 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-lg leading-relaxed transition-colors">
              {t('Naši alpinisti dolaze na lokaciju, pregledaju detalje objekta, procenjuju bezbednosne zahteve i pripremaju vam preciznu pisanu ponudu – potpuno besplatno.')}
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <a 
                href="/#procena" 
                className="px-6 py-3 rounded-xl font-bold bg-primary text-white hover:bg-primary/95 transition-all hover:scale-105 active:scale-[0.98]"
              >
                {t('Proračunajte cenu')}
              </a>
              <a 
                href="tel:0640028111" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-zinc-100 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-700 transition-all"
              >
                <Phone className="w-4 h-4 text-primary" />
                {t('Pozovite nas: 064 00 28 111')}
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

// Inline icon helper
function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}
