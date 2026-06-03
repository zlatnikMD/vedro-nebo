'use client';

import React from 'react';
import Navigation from '@/components/layout/Navigation';
import SocialSidebar from '@/components/layout/SocialSidebar';
import ScrollDrivenClimberHero from '@/components/sections/ScrollDrivenClimberHero';
import ScaffoldingVsRopeAccess from '@/components/sections/ScaffoldingVsRopeAccess';
import B2BCostEstimator from '@/components/sections/B2BCostEstimator';
import Gallery from '@/components/sections/Gallery';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/layout/ScrollToTop';
import { useLanguage } from '@/context/LanguageContext';
import { 
  Shield, CheckCircle2, HardHat, Compass, Users, 
  MapPin, Mail, Phone, Clock, ArrowUpRight 
} from 'lucide-react';

// List of services for the landing grid - Humanized Serbian Latin
const HOMEPAGE_SERVICES = [
  {
    title: 'Zaptivanje pukotina i dilatacija',
    slug: 'fugovanje-dilatacija-beograd',
    desc: 'Ako vam kroz pukotine na fasadi ili spojevima zgrade ulaze vetar i vlaga, mi ih čistimo i zaptivamo vrhunskim elastičnim materijalima koji prate kretanje zgrade i rešavaju problem dugoročno.',
    tag: 'FASADE'
  },
  {
    title: 'Hidroizolacija i popravka krovova',
    slug: 'hidroizolacija-krovova-beograd',
    desc: 'Bilo da je reč o strmom krovu na kući ili vrhu višespratnice, menjamo polomljene crepove, rešavamo prokišnjavanja oko dimnjaka i postavljamo pouzdanu hidroizolaciju.',
    tag: 'KROVOVI'
  },
  {
    title: 'Ugradnja termoizolacije',
    slug: 'termoizolacija-fasada-beograd',
    desc: 'Ugrađujemo stiropor ili kamenu vunu na delovima fasade gde vam se javlja buđ i hladnoća, ili saniramo delove zida koji prete da otpadnu i ugroze prolaznike. Sve to radimo direktno sa užeta, bez cene zakupa skele.',
    tag: 'TERMOIZOLACIJA'
  },
  {
    title: 'Pranje prozora na visini',
    slug: 'pranje-prozora-beograd',
    desc: 'Vraćamo sjaj prozorima i staklenim portalima na stambenim zgradama, kućama ili velikim poslovnim centrima. Koristimo čistu demineralizovanu vodu koja ne ostavlja tragove sušenja.',
    tag: 'STAKLO'
  },
  {
    title: 'Čišćenje i servis oluka',
    slug: 'ciscenje-oluka-beograd',
    desc: 'Čistimo nagomilano lišće i zemlju iz oluka kako bismo sprečili prelivanje vode na fasadu, krpimo spojeve koji cure ili montiramo potpuno nove oluke na bilo kojoj visini.',
    tag: 'OLUCI'
  },
  {
    title: 'Farbarski radovi na visini',
    slug: 'molersko-farbarski-radovi-beograd',
    desc: 'Pripremamo i farbamo visoke metalne konstrukcije, stubove, silose ili delove fasada. Koristimo profesionalne antikorozivne premaze za dugotrajnu zaštitu od vremenskih nepogoda.',
    tag: 'FARBANJE'
  }
];

export default function HomepageClient() {
  const { t } = useLanguage();

  return (
    <>
      <Navigation />
      <SocialSidebar />
      
      <main className="flex-grow">
        
        {/* Cinematic Scroll-Driven Climber Hero */}
        <ScrollDrivenClimberHero />
        
        {/* Scaffolding Vs Rope Access Interactive Comparison */}
        <ScaffoldingVsRopeAccess />

        {/* Dynamic Services Section */}
        <section id="usluge" className="py-24 sm:py-32 bg-background relative overflow-hidden">
          <div className="absolute inset-0 bg-noise opacity-15 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-24 gap-6">
              <div className="max-w-xl text-left">
                <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-1.5 rounded-full">
                  {t('Naše usluge')}
                </span>
                <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-zinc-950 dark:text-white uppercase mt-6">
                  {t('Šta sve radimo sa užeta')}
                </h2>
              </div>
              <div>
                <a 
                  href="/usluge" 
                  className="inline-flex items-center gap-1 text-xs font-bold tracking-wider text-primary uppercase group"
                >
                  {t('Sve naše usluge')}
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Asymmetrical Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {HOMEPAGE_SERVICES.map((srv, idx) => (
                <a 
                  key={srv.slug}
                  href={`/usluge/${srv.slug}`}
                  className={`group rounded-2xl border border-border/40 bg-white/50 dark:bg-zinc-900/10 hover:bg-white/80 dark:hover:bg-zinc-900/20 p-8 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:border-primary/20 hover:shadow-2xl hover:shadow-black/5 min-h-[250px] ${
                    idx === 0 || idx === 5 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div className="flex flex-col gap-4 text-left">
                    <span className="text-[10px] font-black text-primary tracking-widest uppercase">
                      {t(srv.tag)}
                    </span>
                    <h3 className="text-xl font-display font-bold text-zinc-950 dark:text-white uppercase group-hover:text-primary transition-colors">
                      {t(srv.title)}
                    </h3>
                    <p className="text-xs text-zinc-800 dark:text-zinc-400 leading-relaxed font-normal">
                      {t(srv.desc)}
                    </p>
                  </div>
                  <div className="mt-8 flex items-center justify-end">
                    <span className="text-[10px] font-bold tracking-widest text-zinc-500 group-hover:text-zinc-950 dark:group-hover:text-white uppercase transition-colors flex items-center gap-1">
                      {t('Detaljnije')}
                      <ChevronRightIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>
              ))}
            </div>

          </div>
        </section>

        {/* Safety & Compliance Trust Section */}
        <section className="py-24 sm:py-32 bg-zinc-100 dark:bg-zinc-950 border-t border-border/40 relative overflow-hidden">
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
            
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              
              {/* Left Column */}
              <div className="lg:col-span-5 flex flex-col gap-6 items-start text-left">
                <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-1.5 rounded-full">
                  {t('Bezbednost nam je na prvom mestu')}
                </span>
                <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-zinc-950 dark:text-white uppercase">
                  {t('Bezbednost nam je u krvi – jer nas kod kuće čekaju porodice')}
                </h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {t('Rad na konopcu ne trpi improvizaciju ni "lako ćemo" mentalitet. Svaki naš spust je detaljno isplaniran, a oprema koju koristimo je atestirana i redovno proveravana. Ne oslanjamo se na sreću, već na čistu tehniku, dvostruko osiguranje i dugogodišnje iskustvo.')}
                </p>
                <div className="flex gap-4 p-5 rounded-xl border border-border/40 bg-white/50 dark:bg-zinc-900/30 backdrop-blur-sm max-w-sm mt-2">
                  <Shield className="w-8 h-8 text-primary flex-shrink-0" />
                  <div className="text-left">
                    <span className="text-xs font-bold text-zinc-950 dark:text-white block">{t('Osigurani radovi')}</span>
                    <span className="text-[10px] text-zinc-500 dark:text-zinc-500 mt-1 block">{t('Iako radimo bez greške, svaki naš projekat je pokriven polisom osiguranja od odgovornosti. Vaša imovina i treća lica su potpuno bezbedni.')}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Grid metrics */}
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
                
                {/* Metric 1 */}
                <div className="p-6 rounded-2xl border border-border/40 bg-white/30 dark:bg-zinc-900/10 flex flex-col gap-4 text-left">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
                    <HardHat className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-zinc-950 dark:text-white uppercase">{t('Oprema bez greške')}</h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-500 leading-relaxed">
                    {t('Koristimo isključivo profesionalnu opremu (Petzl, Camp, Beal) koja prolazi rigorozne ateste na svakih 6 meseci. Svaki karabiner i uže se pregledaju pre spusta.')}
                  </p>
                </div>

                {/* Metric 2 */}
                <div className="p-6 rounded-2xl border border-border/40 bg-white/30 dark:bg-zinc-900/10 flex flex-col gap-4 text-left">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-zinc-950 dark:text-white uppercase">{t('Dva nezavisna užeta')}</h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-500 leading-relaxed">
                    {t('Svaki naš alpinista je uvek povezan na dva odvojena konopca – radni i sigurnosni. Čak i u teorijskom slučaju otkazivanja jednog sistema, drugi vas drži potpuno bezbednim.')}
                  </p>
                </div>

                {/* Metric 3 */}
                <div className="p-6 rounded-2xl border border-border/40 bg-white/30 dark:bg-zinc-900/10 flex flex-col gap-4 text-left">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-zinc-950 dark:text-white uppercase">{t('Ljudstvo sa iskustvom')}</h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-500 leading-relaxed">
                    {t('Mi nismo sezonski radnici koji su juče obukli pojas. Naš tim čine obučeni profesionalci koji iza sebe imaju stotine uspešno saniranih zgrada, krovova i fasada.')}
                  </p>
                </div>

                {/* Metric 4 */}
                <div className="p-6 rounded-2xl border border-border/40 bg-white/30 dark:bg-zinc-900/10 flex flex-col gap-4 text-left">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-zinc-950 dark:text-white uppercase">{t('Čisti papiri')}</h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-500 leading-relaxed">
                    {t('Pre početka radova izrađujemo Elaborat o bezbednosti na radu i Procenu rizika. Sve radimo po zakonu i propisanim standardima, pružajući mir investitorima i upravnicima.')}
                  </p>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* Dynamic Image Gallery */}
        <Gallery />

        {/* Interactive B2B Cost Estimator */}
        <B2BCostEstimator />

        {/* B2B Testimonials Section */}
        <section className="py-24 sm:py-32 bg-zinc-100 dark:bg-zinc-950 border-t border-border/40 relative overflow-hidden">
          <div className="absolute inset-0 bg-noise opacity-15 pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
            
            {/* Header */}
            <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-24">
              <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-1.5 rounded-full">
                {t('Svedočanstva')}
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-zinc-950 dark:text-white uppercase mt-6">
                {t('Šta kažu upravnici zgrada i klijenti koji su radili sa nama')}
              </h2>
            </div>

            {/* Testimonials Grid */}
            <div className="grid md:grid-cols-3 gap-8">
              
              {/* Testimonial 1 */}
              <div className="p-8 rounded-2xl border border-border/40 bg-white/30 dark:bg-zinc-900/10 hover:bg-zinc-900/20 transition-all flex flex-col justify-between text-left animate-fade-in">
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed italic">
                  &quot;{t('Kao profesionalni upravnik zgrade u Požeškoj, sarađivao sam sa Vedrim Nebom na popravci oluka i čišćenju ledenica. Ljudi su došli, bezbedno se usidrili i završili posao za dva sata. Nema montiranja skele, nema blokiranja parking mesta ispred ulaza. Sve je odrađeno brzo i pošteno.')}&quot;
                </p>
                <div className="mt-8 border-t border-border/40 pt-4 flex flex-col">
                  <span className="text-xs font-bold text-zinc-950 dark:text-white uppercase">{t('Milan Kostić')}</span>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase mt-1">{t('Profesionalni Upravnik, Čukarica')}</span>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="p-8 rounded-2xl border border-border/40 bg-white/30 dark:bg-zinc-900/10 hover:bg-zinc-900/20 transition-all flex flex-col justify-between text-left animate-fade-in">
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed italic">
                  &quot;{t('Imali smo opasno prokišnjavanje krova na devetom spratu zgrade na Novom Beogradu. Nekoliko firmi je tražilo ogromne iznose za skele. Momci iz Vedrog Neba su problem rešili pristupom sa krova. Zamenili su crep i stavili hidroizolaciju za delić te cene.')}&quot;
                </p>
                <div className="mt-8 border-t border-border/40 pt-4 flex flex-col">
                  <span className="text-xs font-bold text-zinc-950 dark:text-white uppercase">{t('Marija Stanković')}</span>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase mt-1">{t('Predsednica stambene zajednice')}</span>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="p-8 rounded-2xl border border-border/40 bg-white/30 dark:bg-zinc-900/10 hover:bg-zinc-900/20 transition-all flex flex-col justify-between text-left animate-fade-in">
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed italic">
                  &quot;{t('Sarađujemo sa njima već tri sezone na pranju i održavanju staklene fasade našeg poslovnog centra. Apsolutno su pouzdani, poseduju sve bezbednosne elaborate i tehničku dokumentaciju. Radove obavljaju brzo i diskretno, bez ometanja naših zaposlenih u kancelarijama.')}&quot;
                </p>
                <div className="mt-8 border-t border-border/40 pt-4 flex flex-col">
                  <span className="text-xs font-bold text-zinc-950 dark:text-white uppercase">{t('Igor Radovanović')}</span>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase mt-1">{t('Fm Menadžer, Novi Beograd')}</span>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* Contact Section */}
        <section id="kontakt" className="py-24 sm:py-32 bg-background relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
            
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              
              {/* Left Column */}
              <div className="flex flex-col gap-6 text-left">
                <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-1.5 rounded-full w-max">
                  {t('Brzi Kontakt')}
                </span>
                <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-zinc-950 dark:text-white uppercase">
                  {t('Imate hitan problem na visini ili dugoročni projekat?')}
                </h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {t('Bilo da vam hitno treba uklanjanje ledenica ili opasnih grana koje prete da padnu, ili planirate veće radove poput fugovanja dilatacija ili popravke fasade – tu smo da pomognemo. Pišite nam ili nas pozovite za direktan dogovor.')}
                </p>
                
                <div className="flex flex-col gap-4 mt-4">
                  <a href="tel:0640028111" className="flex gap-4 items-center group w-max">
                    <div className="h-12 w-12 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-border/40 text-primary group-hover:border-primary flex items-center justify-center transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">{t('Pozovite nas:')}</span>
                      <span className="text-lg font-display font-bold text-zinc-950 dark:text-white block mt-0.5 group-hover:text-primary transition-colors">064 00 28 111</span>
                    </div>
                  </a>

                  <a href="mailto:info@visinskiradovibeograd.rs" className="flex gap-4 items-center group w-max">
                    <div className="h-12 w-12 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-border/40 text-primary group-hover:border-primary flex items-center justify-center transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">{t('Pišite nam:')}</span>
                      <span className="text-lg font-display font-bold text-zinc-950 dark:text-white block mt-0.5 group-hover:text-primary transition-colors">info@visinskiradovibeograd.rs</span>
                    </div>
                  </a>

                  <div className="flex gap-4 items-center w-max">
                    <div className="h-12 w-12 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-border/40 text-primary flex items-center justify-center">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">{t('Radno vreme:')}</span>
                      <span className="text-lg font-display font-bold text-zinc-950 dark:text-white block mt-0.5">{t('Svakim danom 07:00 - 20:00 h')}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="relative p-8 rounded-2xl border border-border/40 bg-zinc-100/30 dark:bg-zinc-900/10 overflow-hidden flex flex-col justify-center items-center text-center min-h-[300px]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
                <MapPin className="w-12 h-12 text-primary mb-4" />
                <h3 className="font-display font-bold text-lg text-zinc-950 dark:text-white uppercase">{t('Radimo na teritoriji cele Srbije')}</h3>
                <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 max-w-sm leading-relaxed">
                  {t('Naša baza je u')} **{t('Beogradu')}**, {t('ali sa našom opremom i mobilnim alpinističkim timovima redovno izlazimo na teren širom Srbije – od Novog Sada i Pančeva, preko Kragujevca, pa sve do Niša za veće projekte i intervencije.')}
                </p>
              </div>

            </div>

          </div>
        </section>

      </main>

      <Footer />
      
      {/* Back to top scroll button */}
      <ScrollToTop />
    </>
  );
}

// Inline helper component for arrow chevron
function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}
