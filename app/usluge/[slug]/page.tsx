import React from 'react';
import { notFound } from 'next/navigation';
import ServiceDetailClient from '@/components/sections/ServiceDetailClient';
import { Metadata } from 'next';

// Comprehensive service data map
export interface ServiceDetail {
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

export const SERVICES_DATA: Record<string, ServiceDetail> = {
  'fugovanje-dilatacija-beograd': {
    title: 'Fugovanje dilatacija (popunjavanje spojeva) Beograd',
    category: 'Sanacija Fasada',
    cityName: 'Beograd',
    problemTitle: 'Zašto dilatacioni spojevi pucaju i prokišnjavaju?',
    problemDesc: 'Dilatacije ili spojevi između betonskih ploča i zgrada konstantno se šire i skupljaju usled promena temperatura. Stari malteri i jeftini silikoni vremenom gube elastičnost i pucaju. Kroz ove pukotine ulazi voda koja tokom zime mrzne, razara strukturu betona i prodire direktno u stanove, uzrokujući vlagu, buđ i otpadanje gleta.',
    solutionTitle: 'Naše rešenje: Profesionalno zaptivanje sa poliuretanima',
    solutionDesc: 'Problem rešavamo pristupom sa užeta direktno na visini pukotine. Čistimo kompletan spoj, nanosimo specijalni prajmer, ugrađujemo poliuretanski elastični gajtan koji amortizuje kretanje ploča, a zatim ceo spoj zatvaramo vrhunskim trajno-elastičnim poliuretanskim kitom (Sika Flex) koji garantuje decenijsku vodonepropusnost.',
    steps: [
      'Uklanjanje starog zaptivnog materijala, prašine i krunjenog maltera iz pukotine.',
      'Nanošenje specijalnog prajmera za maksimalnu adheziju novog materijala.',
      'Postavljanje PE zaptivnog gajtana odgovarajućeg promera radi pravilnog formiranja fuga.',
      'Ekstrudiranje trajno-elastične poliuretanske mase (Sika) i završno estetsko peglanje.',
    ],
    faqs: [
      { q: 'Da li se mora fugovati cela vertikala zgrade ili može samo naš stan?', a: 'Moguće je raditi samo lokalnu sanaciju spojeva oko vašeg stana. Ipak, za dugoročno rešenje i garantovanu sigurnost preporučuje se fugovanje kompletne vertikale jer se voda može slivati sa viših spratova kroz unutrašnjost zida.' },
      { q: 'Koliki je vek trajanja poliuretanskog fugovanja?', a: 'Koristimo isključivo profesionalne Sika elastične mase koje imaju deklarisani vek trajanja preko 15 godina u ekstremnim vremenskim uslovima.' },
      { q: 'Da li je za ovaj rad potrebna skela?', a: 'Ne. Rad se u potpunosti obavlja iz alpinističkog užeta, što štedi vreme montaže skele i smanjuje ukupne troškove projekta za preko 50%.' }
    ]
  },
  'hidroizolacija-krovova-beograd': {
    title: 'Popravka i hidroizolacija krovova Beograd',
    category: 'Krovni Radovi',
    cityName: 'Beograd',
    problemTitle: 'Zašto krovovi prokišnjavaju i kako nastaje šteta?',
    problemDesc: 'Krovovi su direktno izloženi udarima vetra, suncu i snežnim nanosima. Do prokišnjavanja dolazi usled pomeranja ili lomljenja crepova, pucanja limenih opšava oko dimnjaka i olučnjaka, ili starenja hidroizolacionih membrana. Voda koja uđe u krovnu konstrukciju truli drvene grede i stvara trajnu štetu na plafonima stanova.',
    solutionTitle: 'Naše rešenje: Precizna sanacija i savremeni materijali',
    solutionDesc: 'Pristupom sa užeta možemo da dođemo do najstrmijih i najopasnijih krovnih kosina bez potrebe za auto-dizalicama. Menjamo polomljeni crep, popravljamo i lemimo limene opšave, te postavljamo tečne poliuretanske membrane koje stvaraju bešavni vodonepropusni sloj preko kritičnih tačaka.',
    steps: [
      'Detaljan pregled kosina i lociranje mesta prodora vode na krovu.',
      'Čišćenje površine od mahovine, prljavštine i zamena polomljenih crepova.',
      'Reparacija limarije, opšava oko dimnjaka i ventilacionih otvora.',
      'Nanošenje višeslojne tečne hidroizolacije sa ojačanjem od staklene mrežice.',
    ],
    faqs: [
      { q: 'Koje materijale koristite za hidroizolaciju krova?', a: 'Koristimo savremene elastomerna jedinjenja i tečne poliuretanske premaze koji imaju visoku elastičnost i otpornost na UV zrake.' },
      { q: 'Da li radite na zgradama sa ravnim krovovima?', a: 'Da, radimo i sanaciju ravnih krovova (zamena kondor traka, popravka slivnika i hidroizolacioni premazi).' },
      { q: 'Šta se dešava ako padne kiša tokom radova?', a: 'Naši alpinisti prate vremensku prognozu i preduzimaju privremene zaštitne mere (prekrivanje ciradama) kako zgrada ne bi pokisla dok se radovi ne završe.' }
    ]
  },
  'termoizolacija-fasada-beograd': {
    title: 'Termoizolacija i reparacija fasada (Demit) Beograd',
    category: 'Termoizolacija',
    cityName: 'Beograd',
    problemTitle: 'Gubici energije i opadanje fasadnog maltera',
    problemDesc: 'Nedostatak termoizolacije na starijim zgradama dovodi do ogromnih toplotnih gubitaka zimi i pregrevanja leti. Takođe, pukotine u fasadnom malteru omogućavaju ulazak vlage koja mrzne i dovodi do otpadanja delova fasade, što predstavlja veliku bezbednosnu opasnost za prolaznike i automobile ispod zgrade.',
    solutionTitle: 'Naše rešenje: Ugradnja termoizolacije sa užeta',
    solutionDesc: 'Ugrađujemo stiropor ili kamenu vunu metodom rada sa užeta. Postupak obuhvata lepljenje izolacionih ploča, tiplovanje, postavljanje staklene mrežice sa dva sloja lepka i završno nanošenje dekorativnog akrilnog maltera (bavalita). Na ovaj način možete izolovati samo vaš stan ili celu vertikalu zgrade.',
    steps: [
      'Obijanje labavih delova fasade i popunjavanje pukotina.',
      'Lepljenje izolacionih ploča (stiropor/kamena vuna) i dodatno mehaničko tiplovanje.',
      'Postavljanje zaštitne mrežice i utiskivanje u sloj građevinskog lepka.',
      'Gletovanje i nanošenje dekorativnog završnog bavalit maltera u željenoj boji.',
    ],
    faqs: [
      { q: 'Da li je izolacija sa užeta podjednako kvalitetna kao sa skele?', a: 'Da, kvalitet je identičan. Naši alpinisti su obučeni fasaderi koji koriste iste materijale i prate identičnu tehnologiju nanošenja kao i kod rada na skeli.' },
      { q: 'Koliko košta izolacija samo jednog stana u zgradi?', a: 'Izolacija jednog stana je znatno jeftinija sa užeta jer nema troškova transporta i zakupa tona metalne skele koja bi morala da ide od zemlje do vašeg sprata.' },
      { q: 'Koji stiropor preporučujete za demit fasadu?', a: 'Preporučujemo falcovani stiropor gustine 17g/m2 ili grafitni stiropor debljine od 8cm do 12cm za optimalnu energetsku efikasnost.' }
    ]
  },
  'pranje-prozora-beograd': {
    title: 'Pranje prozora i staklenih fasada Beograd',
    category: 'Održavanje Stakla',
    cityName: 'Beograd',
    problemTitle: 'Prljanje staklenih fasada usled smoga i padavina',
    problemDesc: 'Visoke staklene zgrade i panoramski prozori konstantno sakupljaju čađ, smog i kamenac od kiše. Obično pranje stakla sa unutrašnje strane ne rešava problem spoljne zaprljanosti, a spoljni pristup je fizički nemoguć bez specijalne alpinističke opreme.',
    solutionTitle: 'Naše rešenje: Profesionalno pranje i zaštita stakla',
    solutionDesc: 'Naš tim obavlja pranje staklenih površina koristeći demineralizovanu vodu i profesionalne hemijske agense koji uklanjaju masnoće i prljavštinu, a ne ostavljaju fleke i tragove sušenja. Nakon pranja, staklo tretiramo antistatičkim premazom koji odbija prašinu i produžava čistoću.',
    steps: [
      'Postavljanje sigurnosnih sidrišta na krovu zgrade i spuštanje alpinista.',
      'Ručno uklanjanje tvrdokornih nečistoća (kamenca, građevinskog lepka) žiletima.',
      'Pranje stakla hemijskim rastvorom koji efikasno razlaže smog i masnoće.',
      'Uklanjanje vode brisačima (squeegee) i poliranje mikrofiber krpama.',
    ],
    faqs: [
      { q: 'Koliko često treba prati staklene fasada na poslovnim zgradama?', a: 'Za optimalan izgled i održavanje stakla preporučuje se pranje dva puta godišnje (na proleće i jesen).' },
      { q: 'Da li perete prozore na stambenim zgradama?', a: 'Da, peremo prozore i na stambenim zgradama, pogotovo na penthausima i stanovima sa velikim staklenim portalima.' },
      { q: 'Da li je vaša hemija bezbedna za okolinu?', a: 'Koristimo isključivo ekološki sertifikovana biorazgradiva sredstva koja ne oštećuju aluminijumske profile niti zelenilo oko objekta.' }
    ]
  },
  'ciscenje-oluka-beograd': {
    title: 'Čišćenje, popravka i zamena oluka Beograd',
    category: 'Limarija',
    cityName: 'Beograd',
    problemTitle: 'Zapušeni i polomljeni oluci uzrokuju poplave',
    problemDesc: 'Lišće, grane i pesak sa krova se sakupljaju u olucima, stvarajući čepove. Kada padne velika kiša, voda preliva iz oluka direktno na fasadu, uzrokujući vlaženje zidova i prokišnjavanje u stanove na poslednjim spratovima. Zimi se voda u zapušenim olucima pretvara u led, širi se i lomi spojeve oluka.',
    solutionTitle: 'Naše rešenje: Kompletno čišćenje i limarski radovi',
    solutionDesc: 'Alpinisti iz tima Vedro Nebo čiste i ispiraju olučne cevi pod pritiskom. Takođe vršimo lemljenje popucalih spojeva, zamenu trulih limenih delova ili ugradnju potpuno novih horizontalnih i vertikalnih olučnih sistema od plastike ili pocinkovanog lima.',
    steps: [
      'Uklanjanje krupnog otpada, lišća i prljavštine iz oluka.',
      'Ispiranje olučnih vertikala vodom pod pritiskom kako bi se proverila prohodnost.',
      'Zamena oštećenih držača (kuka) i lemljenje limenih spojeva.',
      'Montaža zaštitnih mrežica protiv ponovnog upadanja lišća.',
    ],
    faqs: [
      { q: 'Kada je najbolje vreme za čišćenje oluka?', a: 'Najbolje je čistiti oluke kasno u jesen nakon opadanja lišća, kao i u proleće kako bi se krov pripremio za obilne letnje pljuskove.' },
      { q: 'Šta raditi ako je oluk potpuno truo?', a: 'U tom slučaju naši alpinisti demontiraju stari oluk i montiraju novi oluk u dogovoru sa stanarima (pocinkovani, plastificirani ili bakarni).' },
      { q: 'Da li čistite vertikale koje idu kroz zid zgrade?', a: 'Čistimo spoljne vertikale. Ako je zapušenje unutar zida, radimo ispiranje pod visokim pritiskom kako bismo probili čep.' }
    ]
  },
  'molersko-farbarski-radovi-beograd': {
    title: 'Molersko-farbarski radovi na visini Beograd',
    category: 'Farbarski Radovi',
    cityName: 'Beograd',
    problemTitle: 'Korozija i propadanje visokih metalnih konstrukcija',
    problemDesc: 'Visoki stubovi, dimnjaci, silosi i metalne konstrukcije konstantno su izloženi kiši, vetru i industrijskim gasovima. Bez adekvatne antikorozivne zaštite, metal rđa, gubi statičku čvrstoću i propada, što može izazvati katastrofalna oštećenja.',
    solutionTitle: 'Naše rešenje: Antikorozivna zaštita i farbanje',
    solutionDesc: 'Naši visinski radnici vrše ručno i mašinsko čišćenje rđe (peskarenje/čelične četke), odmašćivanje površine, nanošenje osnovne antikorozivne boje i završno farbanje otpornim poliuretanskim ili epoksidnim premazima koji garantuju višegodišnju zaštitu.',
    steps: [
      'Priprema metalnih površina brušenjem i uklanjanjem rđe i stare boje.',
      'Odmašćivanje i nanošenje osnovnog antikorozivnog prajmera.',
      'Farbarsko nanošenje međuslojeva i završnog laka.',
      'Kontrola debljine nanesenog sloja i atestiranje radova.',
    ],
    faqs: [
      { q: 'Koje boje koristite za farbanje silosa?', a: 'Koje boje koristite za farbanje silosa?' },
      { q: 'Da li radite peskarenje na visini?', a: 'Da, posedujemo opremu za peskarenje i čišćenje površina pod visokim pritiskom pre nanošenja boje.' },
      { q: 'Kolika je garancija na farbarske radove?', a: 'U zavisnosti od izabranog sistema zaštite i stanja metala, garancija na antikorozivnu zaštitu iznosi od 5 do 10 godina.' }
    ]
  },
  'postavljanje-reklama-beograd': {
    title: 'Postavljanje i uklanjanje reklama Beograd',
    category: 'Montaža',
    cityName: 'Beograd',
    problemTitle: 'Komplikovana montaža reklama na fasadama i mostovima',
    problemDesc: 'Brendiranje visokih fasada, montaža svetlećih reklama i banera velikih dimenzija (mesh platna) fizički je nemoguća bez specijalne opreme. Korišćenje dizalica je često preskupo, a ponekad i tehnički neizvodljivo zbog nemogućnosti prilaska vozila.',
    solutionTitle: 'Naše rešenje: Brza montaža reklamnih sistema',
    solutionDesc: 'Naš alpinistički tim vrši montažu svih vrsta reklama brzo i bez ikakvog ometanja saobraćaja. Postavljamo metalne podkonstrukcije, montiramo banere, razvlačimo elektro-instalacije za svetleće reklame i vršimo zamenu LED modula.',
    steps: [
      'Bušenje fasade i postavljanje nosećih ankera i sajli za reklamu.',
      'Podizanje i zatezanje reklamnog platna (mesh-a) pomoću vitla i alpinističkih kolotura.',
      'Montaža svetlećih elemenata i povezivanje na električnu mrežu.',
      'Uklanjanje starih banera i čišćenje tragova lepljenja sa fasada.',
    ],
    faqs: [
      { q: 'Da li vršite servisiranje svetlećih reklama na visinama?', a: 'Da, menjamo pregorele LED module, transformatore i popravljamo elektro-instalacije na svim visinama.' },
      { q: 'Kako se zatežu veliki baneri da ih vetar ne pocepa?', a: 'Koristimo specijalne sisteme sa elastičnim užadima (španerima) i čeličnim sajlama koji amortizuju udare vetra.' },
      { q: 'Da li radite montažu reklama noću?', a: 'Da, ukoliko je u pitanju lokacija u prometnoj ulici gde je preko dana zabranjeno ili otežano izvođenje radova.' }
    ]
  },
  'secenje-drveca-beograd': {
    title: 'Seča i potkresivanje drveća na visini Beograd',
    category: 'Komunalni Radovi',
    cityName: 'Beograd',
    problemTitle: 'Opasne i suve grane prete da padnu na krovove i ljude',
    problemDesc: 'Visoka i trula stabla koja se nalaze blizu kuća ili dalekovoda predstavljaju konstantnu pretnju. Pad stabla ili velikih grana tokom oluja može izazvati ogromnu materijalnu štetu na krovovima, automobilima ili povrediti prolaznike. Klasična seča od korena je nemoguća zbog nedostatka prostora.',
    solutionTitle: 'Naše rešenje: Precizna seča deo po deo sa spuštanjem',
    solutionDesc: 'Naši alpinisti koriste specijalne penjačke tehnike za drveće (arboristi). Penjemo se u krošnju, odsecamo grane i delove debla jedan po jedan, a zatim ih pomoću kočionih sistema i užadi bezbedno i polako spuštamo na zemlju, sprečavajući bilo kakvo oštećenje okolnih objekata.',
    steps: [
      'Izrada plana seče i osiguranje zone oko stabla.',
      'Penjanje arboriste u krošnju i postavljanje bezbednosnih sistema sidrenja.',
      'Orezivanje i sečenje grana i delova debla motornom testerom na visini.',
      'Kontrolisano spuštanje odsečenih delova drveta užadima na zemlju.',
    ],
    faqs: [
      { q: 'Da li čistite i odnosite odsečene grane sa lokacije?', a: 'Da, u dogovoru sa klijentom vršimo kompletno čišćenje terena, sečenje drveta na trupce i odvoz granja.' },
      { q: 'Da li je potrebna dozvola za seču stabla na privatnom posedu?', a: 'U nekim opštinama je potrebna saglasnost komunalne inspekcije ili Zelenila, posebno ako drvo ugrožava javne površine.' },
      { q: 'Da li oštećujete travnjak ili ogradu tokom seče?', a: 'Ne. Svaka grana i deo debla se vezuje užetom i kontrolisano spušta, tako da nema slobodnog pada drveta koji bi oštetio travnjak ili ogradu.' }
    ]
  },
  'uklanjanje-snega-beograd': {
    title: 'Uklanjanje snega i leda sa krovova Beograd',
    category: 'Zimski Radovi',
    cityName: 'Beograd',
    problemTitle: 'Ledene stene na krovovima i smrtonosne ledenice',
    problemDesc: 'Tokom obilnih zimskih padavina, sneg se nagomilava na krovovima i olucima. Usled topljenja i ponovnog mržnjenja stvaraju se velike ledene gromade (ledenice) koje vise sa oluka i ivica zgrada. Ove ledenice u svakom trenutku mogu pasti i izazvati smrtne povrede prolaznika ili uništiti automobile na parkingu.',
    solutionTitle: 'Naše rešenje: Brzo i bezbedno uklanjanje ledenica',
    solutionDesc: 'Naš tim dežura tokom zimskih meseci i izlazi na teren po hitnim pozivima. Vezani na užadima sa krova, naši alpinisti bezbedno obijaju ledenice i uklanjaju teške naslage snega sa krovnih ivica, dok članovi tima na zemlji obezbeđuju i ograđuju prostor.',
    steps: [
      'Obezbeđivanje i ograđivanje prostora ispod zgrade radi zaštite prolaznika.',
      'Izlazak alpinista na krov i sidrenje sa sigurnosnim pojasevima.',
      'Pažljivo obijanje ledenica pomoću specijalnih teleskopskih motki ili sekirica.',
      'Čišćenje naslaga snega sa kritičnih krovnih ivica i oluka.',
    ],
    faqs: [
      { q: 'Koliko brzo možete izaći na teren u slučaju hitne potrebe za uklanjanjem ledenica?', a: 'Trudimo se da na hitne pozive zbog ledenica koje ugrožavaju živote reagujemo u roku od nekoliko sati od poziva.' },
      { q: 'Ko je zakonski odgovoran za štetu nastalu od pada ledenica sa zgrade?', a: 'Prema zakonu, stambena zajednica i vlasnici stanova su odgovorni za štetu i povrede. Angažovanjem nas skidate tu odgovornost i rešavate problem bezbedno.' },
      { q: 'Da li tokom uklanjanja leda možete oštetiti oluk?', a: 'Naši radnici su iskusni i pažljivo obijaju led kako ne bi naneli štetu limariji i plastici oluka.' }
    ]
  },
  'postavljanje-snegobrana-beograd': {
    title: 'Postavljanje snegobrana na krovovima Beograd',
    category: 'Krovni Radovi',
    cityName: 'Beograd',
    problemTitle: 'Klizanje lavina sa krova kvari oluke i ograde',
    problemDesc: 'Kada sneg počne da se topi, velike naslage snega mogu naglo skliznuti sa strmog krova u vidu lavine. Ova snežna masa svojom težinom iskrivljuje ili potpuno kida oluke, a pad na tlo može uništiti ograde, tende i ugroziti prolaznike.',
    solutionTitle: 'Naše rešenje: Ugradnja tačkastih i linijskih snegobrana',
    solutionDesc: 'Ugrađujemo kvalitetne metalne snegobrane na krovovima sa crepom, limom ili tegolom. Alpinisti se sidre sa vrha krova i montiraju snegobrane u šahovskom rasporedu (tačkasti) ili montiraju linijske pregrade, čime se sneg zadržava i lagano otapa kroz oluk.',
    steps: [
      'Proračun potrebnog broja snegobrana na osnovu nagiba krova i površine.',
      'Sidrenje i pristup alpinista na krovnu kosinu.',
      'Montaža snegobrana (bušenje/zakačinjanje za letve u zavisnosti od tipa pokrivača).',
      'Zaptivanje mesta prodora tečnim zaptivačima radi sprečavanja curenja.',
    ],
    faqs: [
      { q: 'Koji tip snegobrana je najbolji za crepni krov?', a: 'Za krovove sa crepom se najčešće koriste tačkasti snegobrani koji se kače direktno za krovnu letvu ispod crepa u šahovskom rasporedu.' },
      { q: 'Da li se snegobrani mogu montirati i na limene krovove?', a: 'Da, za limene krovove se koriste specijalni linijski snegobrani koji se šrafe na rebra lima uz obavezno gumeno zaptivanje.' },
      { q: 'Koliko snegobrana je potrebno po kvadratu krova?', a: 'To zavisi od nagiba krova, prosečno se kreće od 2 do 4 snegobrana po kvadratnom metru na donjim zonama krova.' }
    ]
  }
};

export async function generateStaticParams() {
  return Object.keys(SERVICES_DATA).map((slug) => ({
    slug,
  }));
}

// Generate metadata dynamically
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const data = SERVICES_DATA[resolvedParams.slug];
  if (!data) {
    return {};
  }
  return {
    title: `${data.title} | Vedro Nebo`,
    description: data.problemDesc.substring(0, 155) + '...',
    openGraph: {
      title: `${data.title} | Vedro Nebo`,
      description: data.problemDesc.substring(0, 155) + '...',
      url: `https://visinskiradovibeograd.rs/usluge/${resolvedParams.slug}`,
    }
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const data = SERVICES_DATA[slug];

  if (!data) {
    notFound();
  }

  return (
    <>
      {/* Structural Schema Markup for the Service & Location */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            'name': `Vedro Nebo ${data.category} ${data.cityName}`,
            'image': 'https://visinskiradovibeograd.rs/hero-meta.jpg',
            'telephone': '+381640028111',
            'email': 'info@visinskiradovibeograd.rs',
            'address': {
              '@type': 'PostalAddress',
              'addressLocality': data.cityName,
              'addressCountry': 'RS'
            },
            'description': data.problemDesc.substring(0, 160),
            'areaServed': {
              '@type': 'AdministrativeArea',
              'name': data.cityName
            }
          })
        }}
      />

      {/* Structural Schema Markup for FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            'mainEntity': data.faqs.map(f => ({
              '@type': 'Question',
              'name': f.q,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': f.a
              }
            }))
          })
        }}
      />

      <ServiceDetailClient data={data} slug={slug} />
    </>
  );
}
