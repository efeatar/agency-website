export const languages = ['en', 'hu'] as const;
export type Language = (typeof languages)[number];
export const langPaths = () => languages.map((lang) => ({ params: { lang } }));

export type PageKey = 'services' | 'industries' | 'work' | 'about' | 'contact' | 'privacy' | 'terms' | 'imprint';

export const path = (lang: Language, page?: PageKey | '') => `/${lang}/${page ? `${page}/` : ''}`;

export type ConceptKind = 'auto' | 'barber' | 'beauty';
export type ServiceId = 'website' | 'seo' | 'marketing' | 'care';

interface Copy {
  nav: Record<'services' | 'industries' | 'work' | 'about' | 'contact', string>;
  ui: {
    skip: string; mainNav: string; menu: string; close: string; switchLabel: string; switchName: string;
    home: string; footerLine: string; location: string; conceptTag: string; conceptNote: string; quote: string;
  };
  cta: { title: string; text: string; button: string };
  home: {
    metaTitle: string; title: string; intro: string; primary: string; secondary: string;
    servicesTitle: string; industriesTitle: string; industriesText: string; industriesLink: string;
    processTitle: string; process: { title: string; text: string }[];
    promisesTitle: string; promises: { title: string; text: string }[];
  };
  services: { title: string; intro: string; includes: string; items: { id: ServiceId; name: string; summary: string; text: string; points: string[]; note: string }[] };
  industries: { title: string; intro: string; items: { id: ConceptKind; name: string; text: string; points: string[]; link: string }[] };
  work: { title: string; intro: string; items: { id: ConceptKind; name: string; trade: string; text: string; detail: string }[] };
  about: { title: string; intro: string; approachTitle: string; approach: string[]; valuesTitle: string; values: { title: string; text: string }[] };
  contact: {
    title: string; intro: string; asideTitle: string; steps: string[];
    fields: { name: string; email: string; business: string; service: string; details: string; detailsHint: string; select: string; unsure: string; trap: string };
    privacy: string; privacyLink: string; send: string; sending: string; sent: string; unavailable: string; noscript: string;
    errors: { required: string; email: string; summary: string; invalid: string; tooMany: string; failed: string };
  };
  notFound: { title: string; text: string; link: string };
}

const en: Copy = {
  nav: { services: 'Services', industries: 'Industries', work: 'Work', about: 'About', contact: 'Contact' },
  ui: {
    skip: 'Skip to content', mainNav: 'Main navigation', menu: 'Menu', close: 'Close', switchLabel: 'Magyar', switchName: 'Oldal megnyitása magyarul',
    home: 'EA Agency, home page', footerLine: 'Websites and local growth for garages, barbers and beauty salons.', location: 'Budapest, Hungary',
    conceptTag: 'Concept project', conceptNote: 'These are fictional demonstration projects. They are not client work and do not represent real businesses.', quote: 'Ask for a quote',
  },
  cta: { title: 'Tell us about your business.', text: 'We reply with questions first, then a written quote with a clear scope.', button: 'Contact Us' },
  home: {
    metaTitle: 'Digital agency in Budapest for garages, barbers and salons',
    title: 'Websites for garages, barbers and beauty salons.',
    intro: 'EA Agency is a digital agency in Budapest. We build your website, help nearby customers find it, and look after it once it is live.',
    primary: 'Contact Us', secondary: 'See concept work',
    servicesTitle: 'Four services that work together',
    industriesTitle: 'Three trades, three different jobs for a website',
    industriesText: 'A garage has to earn trust, a barber has to show a style, a salon has to explain its treatments. We design each one around that.',
    industriesLink: 'How we approach each trade',
    processTitle: 'How a project runs',
    process: [
      { title: 'We talk', text: 'Your business, your customers and what you want to change.' },
      { title: 'You get it in writing', text: 'Scope, price, timeline and approval points, before any work starts.' },
      { title: 'We design and build', text: 'You see the work as it takes shape and give feedback.' },
      { title: 'You approve, we launch', text: 'Then we can keep it maintained, visible and up to date.' },
    ],
    promisesTitle: 'What stays true on every project',
    promises: [
      { title: 'Nothing is published without your approval', text: 'Pages, posts and ads go live after you say so.' },
      { title: 'Your accounts stay yours', text: 'Domain, business profile and ad accounts belong to your business. We get access, not ownership.' },
      { title: 'No invented results', text: 'We do not guarantee rankings or sales, and we do not make up reviews or numbers.' },
    ],
  },
  services: {
    title: 'Services', intro: 'Choose one or combine several. Every project is quoted individually, based on what your business needs.', includes: 'What it covers',
    items: [
      { id: 'website', name: 'Website Development', summary: 'A fast, mobile-first website that makes your offer and the next step obvious.', text: 'A website should do more than look good. It should say what you do, where you are and how to reach you within seconds.', points: ['Content structure and page planning', 'Responsive design in your brand', 'Clear contact and enquiry paths', 'Technical SEO foundations', 'Performance and accessibility checks'], note: 'You provide your photos, details and approvals. We tell you exactly what we need.' },
      { id: 'seo', name: 'SEO & Local Visibility', summary: 'Be easier to find when people nearby search for what you do.', text: 'Most local customers search before they visit. We work on your website and business listings so the information they find is complete and consistent.', points: ['Local search and competitor review', 'On-page structure and content improvements', 'Google Business Profile optimisation', 'Consistency across local listings', 'Progress reporting'], note: 'Search rankings and enquiry numbers are never guaranteed.' },
      { id: 'marketing', name: 'Digital Marketing', summary: 'Paid campaigns with a defined audience and a way to measure them.', text: 'Advertising should have a purpose. We agree what a campaign is for, who it should reach and how we will judge it.', points: ['Campaign strategy and account setup', 'Audience and location targeting', 'Ad creative and variations', 'Conversion measurement', 'Ongoing optimisation and reporting'], note: 'Advertising spend is separate from our fee and is not included in it.' },
      { id: 'care', name: 'Website Care', summary: 'Updates, backups and monitoring so your site keeps working.', text: 'A website needs attention after launch. Regular care keeps it current and catches problems early.', points: ['Routine updates and maintenance', 'Backups and backup checks', 'Basic security checks', 'Uptime monitoring, depending on the agreed scope', 'A clear support contact'], note: 'New pages, features and content changes are quoted separately.' },
    ],
  },
  industries: {
    title: 'Industries', intro: 'We focus on local, service-led businesses where a first impression decides who gets the call.',
    items: [
      { id: 'auto', name: 'Automotive', text: 'Drivers want to know you can handle their car and where to bring it. Your website should answer both before they ring.', points: ['Services and specialities listed clearly', 'Location, opening hours and directions up front', 'Simple enquiry path for a quote or appointment', 'Local visibility for the work you actually want'], link: 'Ask about an automotive website' },
      { id: 'barber', name: 'Barbers & hair salons', text: 'People choose a barber by the look of the work and the feel of the place. Photos and atmosphere carry the page.', points: ['Image-led service presentation', 'Profiles for barbers and stylists', 'Booking or contact within one tap', 'Designed for phones first'], link: 'Ask about a barber or hair salon website' },
      { id: 'beauty', name: 'Beauty salons', text: 'A new client has questions before a first treatment. Calm, clear information helps them feel ready to book.', points: ['Treatments explained in plain language', 'Answers to common questions', 'Photography-led, uncluttered layouts', 'Straightforward enquiry and booking journey'], link: 'Ask about a beauty salon website' },
    ],
  },
  work: {
    title: 'Concept work', intro: 'We have no client projects approved for publication yet, so we show how we would approach three fictional businesses.',
    items: [
      { id: 'auto', name: 'Northline Motorworks', trade: 'Automotive', text: 'A service-led site for an independent workshop.', detail: 'Dark, direct and built around one question: can you fix my car? Services come first, contact is never more than a tap away.' },
      { id: 'barber', name: 'Form & Fade', trade: 'Barbershop', text: 'A sharp, booking-led site for a contemporary barbershop.', detail: 'Big type, high contrast and a price-list style menu of services, with booking kept in reach.' },
      { id: 'beauty', name: 'Luma Skin Studio', trade: 'Beauty & skin', text: 'A calm, editorial direction for a skin studio.', detail: 'Soft colour, generous space and treatments explained before anyone is asked to book.' },
    ],
  },
  about: {
    title: 'About EA Agency', intro: 'A digital agency in Budapest for local businesses that want to be understood and contacted more easily.',
    approachTitle: 'Small, direct and written down',
    approach: ['We keep the process direct. You know what is being made, why it matters and what happens next.', 'We do not promise overnight rankings or guaranteed growth. We focus on careful work, clear communication and a digital foundation you can build on.'],
    valuesTitle: 'What we hold to',
    values: [
      { title: 'Clarity over complexity', text: 'Good digital work makes the next step easier for your customer.' },
      { title: 'Built around real needs', text: 'We start with your business and the problem that needs solving.' },
      { title: 'Transparent by design', text: 'Scope, responsibilities and approvals stay clear. Your accounts and assets remain yours.' },
    ],
  },
  contact: {
    title: 'Contact us', intro: 'Tell us a little about your business and what you would like to improve. You do not need a finished brief.',
    asideTitle: 'What happens next', steps: ['We read your message.', 'We ask what we need to know.', 'You get a written quote with a clear scope.'],
    fields: { name: 'Name', email: 'Email', business: 'Business name', service: 'Service interested in', details: 'Project details', detailsHint: 'What would you like to improve?', select: 'Choose a service', unsure: 'Not sure yet', trap: 'Leave this field empty' },
    privacy: 'We use these details only to reply to your enquiry. Please do not include sensitive personal information.', privacyLink: 'Privacy policy',
    send: 'Send enquiry', sending: 'Sending…', sent: 'Your enquiry has been sent. Thank you.',
    unavailable: 'This form cannot deliver messages yet, because our business inbox is not connected. Nothing you type here will reach us.',
    noscript: 'Sending this form may not work yet. You will see a clear result after you submit it.',
    errors: { required: 'Please fill in this field.', email: 'Enter an email address like name@example.com.', summary: 'Please check the highlighted fields.', invalid: 'Your message has not been sent. Please check the form and try again.', tooMany: 'Your message has not been sent. It was submitted too quickly; wait a few seconds and try again.', failed: 'Your message has not been sent. Delivery failed; please try again later.' },
  },
  notFound: { title: 'Page not found', text: 'The page you were looking for is not here.', link: 'Go to the home page' },
};

const hu: Copy = {
  nav: { services: 'Szolgáltatások', industries: 'Iparágak', work: 'Munkák', about: 'Rólunk', contact: 'Kapcsolat' },
  ui: {
    skip: 'Ugrás a tartalomhoz', mainNav: 'Fő navigáció', menu: 'Menü', close: 'Bezárás', switchLabel: 'English', switchName: 'Open this page in English',
    home: 'EA Agency, kezdőlap', footerLine: 'Weboldalak és helyi növekedés szervizeknek, borbélyoknak és szépségszalonoknak.', location: 'Budapest, Magyarország',
    conceptTag: 'Koncepcióprojekt', conceptNote: 'Ezek fiktív bemutató projektek. Nem ügyfélmunkák, és nem valós vállalkozásokat mutatnak be.', quote: 'Kérj ajánlatot',
  },
  cta: { title: 'Mesélj a vállalkozásodról.', text: 'Először kérdéseket teszünk fel, utána írásos ajánlatot küldünk világos feladatkörrel.', button: 'Kapcsolatfelvétel' },
  home: {
    metaTitle: 'Digitális ügynökség Budapesten szervizeknek, borbélyoknak és szalonoknak',
    title: 'Weboldalak szervizeknek, borbélyoknak és szépségszalonoknak.',
    intro: 'Az EA Agency budapesti digitális ügynökség. Elkészítjük a weboldaladat, segítünk, hogy a közeledben élők megtaláljanak, és az indulás után is gondoskodunk róla.',
    primary: 'Kapcsolatfelvétel', secondary: 'Koncepciómunkák',
    servicesTitle: 'Négy egymásra épülő szolgáltatás',
    industriesTitle: 'Három szakma, háromféle feladat egy weboldalnak',
    industriesText: 'Egy szerviznek bizalmat kell ébresztenie, egy borbélynak stílust kell mutatnia, egy szalonnak el kell magyaráznia a kezeléseit. Mindegyiket eszerint tervezzük.',
    industriesLink: 'Így közelítünk az egyes szakmákhoz',
    processTitle: 'Így zajlik egy projekt',
    process: [
      { title: 'Beszélgetünk', text: 'A vállalkozásodról, az ügyfeleidről és arról, min szeretnél változtatni.' },
      { title: 'Írásban megkapod', text: 'Feladatkör, ár, ütemezés és jóváhagyási pontok, még a munka megkezdése előtt.' },
      { title: 'Tervezünk és fejlesztünk', text: 'Menet közben látod a munkát, és visszajelzést adsz.' },
      { title: 'Jóváhagyod, elindítjuk', text: 'Utána karbantartjuk, láthatóvá és naprakésszé tesszük.' },
    ],
    promisesTitle: 'Ami minden projektre igaz',
    promises: [
      { title: 'Jóváhagyásod nélkül semmi nem jelenik meg', text: 'Oldalak, bejegyzések és hirdetések csak a te jóváhagyásod után indulnak el.' },
      { title: 'A fiókok a tieid maradnak', text: 'A domain, a cégprofil és a hirdetési fiók a vállalkozásodé. Mi hozzáférést kapunk, nem tulajdont.' },
      { title: 'Nincsenek kitalált eredmények', text: 'Nem garantálunk helyezést vagy bevételt, és nem gyártunk értékeléseket vagy számokat.' },
    ],
  },
  services: {
    title: 'Szolgáltatások', intro: 'Választhatsz egyet, vagy többet is kombinálhatsz. Minden projektre egyedi ajánlatot adunk a vállalkozásod igényei alapján.', includes: 'Mit tartalmaz',
    items: [
      { id: 'website', name: 'Weboldal-fejlesztés', summary: 'Gyors, mobilra tervezett weboldal, amelyen egyértelmű, mit kínálsz és mi a következő lépés.', text: 'Egy weboldalnak többet kell nyújtania a jó megjelenésnél: másodperceken belül derüljön ki, mivel foglalkozol, hol vagy, és hogyan lehet elérni.', points: ['Tartalmi struktúra és oldaltervezés', 'Reszponzív design a saját arculatodban', 'Egyértelmű kapcsolatfelvételi utak', 'Technikai SEO-alapok', 'Teljesítmény- és akadálymentességi ellenőrzés'], note: 'A fotókat, adatokat és jóváhagyásokat te adod. Pontosan megmondjuk, mire van szükségünk.' },
      { id: 'seo', name: 'SEO és helyi láthatóság', summary: 'Legyél könnyebben megtalálható, amikor a környéken a szolgáltatásodra keresnek.', text: 'A helyi ügyfelek többsége keres, mielőtt elindul. A weboldaladon és a céges adatlapokon dolgozunk, hogy teljes és egységes információt találjanak.', points: ['Helyi keresési és versenytársi áttekintés', 'Oldalszerkezet és tartalom fejlesztése', 'Google Cégprofil optimalizálása', 'Egységes adatok a helyi adatlapokon', 'Rendszeres beszámoló'], note: 'Keresési helyezést és érdeklődőszámot nem garantálunk.' },
      { id: 'marketing', name: 'Digitális marketing', summary: 'Fizetett kampányok meghatározott célközönséggel és mérhetően.', text: 'A hirdetésnek célja kell legyen. Megállapodunk, mire való a kampány, kit érjen el, és mi alapján ítéljük meg.', points: ['Kampánystratégia és fiókbeállítás', 'Célközönség- és földrajzi célzás', 'Hirdetési kreatívok és változatok', 'Konverziómérés', 'Folyamatos optimalizálás és beszámoló'], note: 'A hirdetési keret nem része a díjunknak, külön fizetendő.' },
      { id: 'care', name: 'Weboldal-karbantartás', summary: 'Frissítések, biztonsági mentések és figyelés, hogy az oldalad működjön.', text: 'A weboldal az indulás után is figyelmet igényel. A rendszeres karbantartás naprakészen tartja, és időben jelzi a hibákat.', points: ['Rendszeres frissítés és karbantartás', 'Biztonsági mentések és ellenőrzésük', 'Alapvető biztonsági ellenőrzés', 'Elérhetőség-figyelés a megállapodott feladatkör szerint', 'Egyértelmű támogatási kapcsolat'], note: 'Új oldalakra, funkciókra és tartalmi módosításokra külön ajánlatot adunk.' },
    ],
  },
  industries: {
    title: 'Iparágak', intro: 'Helyi, szolgáltató vállalkozásokkal foglalkozunk, ahol az első benyomás dönti el, kit hívnak fel.',
    items: [
      { id: 'auto', name: 'Autóipar', text: 'Az autós tudni akarja, hogy értesz-e az autójához, és hová vigye. A weboldalad mindkettőre feleljen még a telefonhívás előtt.', points: ['Átlátható szolgáltatás- és szakterületlista', 'Cím, nyitvatartás és útvonal jól látható helyen', 'Egyszerű út ajánlatkéréshez vagy időpontkéréshez', 'Helyi láthatóság a valóban kívánt munkákra'], link: 'Érdeklődés autóipari weboldalról' },
      { id: 'barber', name: 'Borbélyok és fodrászatok', text: 'A borbélyt a munkái és a hely hangulata alapján választják. Az oldalt a fotók és az atmoszféra viszik.', points: ['Képközpontú szolgáltatásbemutatás', 'Borbély- és fodrászprofilok', 'Foglalás vagy kapcsolat egy érintéssel', 'Elsősorban telefonra tervezve'], link: 'Érdeklődés borbély- vagy fodrászweboldalról' },
      { id: 'beauty', name: 'Szépségszalonok', text: 'Az új vendégnek kérdései vannak az első kezelés előtt. A nyugodt, érthető tájékoztatás segít, hogy foglaljon.', points: ['Közérthető kezelésleírások', 'Válaszok a gyakori kérdésekre', 'Fotókra épülő, letisztult elrendezés', 'Egyszerű érdeklődési és foglalási út'], link: 'Érdeklődés szépségszalon-weboldalról' },
    ],
  },
  work: {
    title: 'Koncepciómunkák', intro: 'Még nincs közzétételre jóváhagyott ügyfélprojektünk, ezért három fiktív vállalkozáson mutatjuk meg, hogyan dolgoznánk.',
    items: [
      { id: 'auto', name: 'Northline Motorworks', trade: 'Autóipar', text: 'Szolgáltatásközpontú oldal egy független szerviznek.', detail: 'Sötét, egyenes, és egy kérdésre épül: meg tudjátok javítani az autómat? A szolgáltatások vannak elöl, a kapcsolat mindig egy érintésre.' },
      { id: 'barber', name: 'Form & Fade', trade: 'Borbélyüzlet', text: 'Karakteres, foglalásközpontú oldal egy modern borbélyüzletnek.', detail: 'Nagy betűk, erős kontraszt és árlapszerű szolgáltatáslista, kéznél lévő foglalással.' },
      { id: 'beauty', name: 'Luma Skin Studio', trade: 'Szépség és bőrápolás', text: 'Nyugodt, magazinos irány egy skin stúdiónak.', detail: 'Lágy színek, tágas elrendezés, és a kezelések magyarázata megelőzi a foglalást.' },
    ],
  },
  about: {
    title: 'Az EA Agencyről', intro: 'Budapesti digitális ügynökség helyi vállalkozásoknak, amelyek azt szeretnék, hogy könnyebben megértsék és elérjék őket.',
    approachTitle: 'Kicsi, közvetlen és írásba foglalt',
    approach: ['Közvetlenül dolgozunk. Tudod, mi készül, miért fontos, és mi következik utána.', 'Nem ígérünk egyik napról a másikra elért helyezést vagy garantált növekedést. Gondos munkára, világos kommunikációra és továbbépíthető digitális alapokra törekszünk.'],
    valuesTitle: 'Amihez tartjuk magunkat',
    values: [
      { title: 'Egyszerűség a bonyolultság helyett', text: 'A jó digitális munka megkönnyíti a vendégednek a következő lépést.' },
      { title: 'Valódi igényekre építve', text: 'A vállalkozásodból és a megoldandó problémából indulunk ki.' },
      { title: 'Átlátható működés', text: 'A feladatkör, a felelősségek és a jóváhagyások világosak. A fiókjaid és eszközeid a tieid maradnak.' },
    ],
  },
  contact: {
    title: 'Kapcsolat', intro: 'Írj pár sort a vállalkozásodról és arról, min szeretnél javítani. Nem kell kész brief.',
    asideTitle: 'Mi történik ezután', steps: ['Elolvassuk az üzenetedet.', 'Megkérdezzük, amit tudnunk kell.', 'Írásos ajánlatot kapsz világos feladatkörrel.'],
    fields: { name: 'Név', email: 'E-mail-cím', business: 'Vállalkozás neve', service: 'Melyik szolgáltatás érdekel?', details: 'A projekt részletei', detailsHint: 'Min szeretnél javítani?', select: 'Válassz szolgáltatást', unsure: 'Még nem tudom', trap: 'Hagyd üresen ezt a mezőt' },
    privacy: 'Az adatokat csak a megkeresésed megválaszolására használjuk. Kérjük, ne adj meg érzékeny személyes adatot.', privacyLink: 'Adatkezelési tájékoztató',
    send: 'Megkeresés küldése', sending: 'Küldés…', sent: 'A megkeresésedet elküldtük. Köszönjük.',
    unavailable: 'Az űrlap még nem tud üzenetet kézbesíteni, mert az üzleti postafiókunk nincs összekötve. Amit ide beírsz, nem jut el hozzánk.',
    noscript: 'Előfordulhat, hogy az űrlap küldése még nem működik. A beküldés után egyértelmű visszajelzést kapsz.',
    errors: { required: 'Kérjük, töltsd ki ezt a mezőt.', email: 'Adj meg egy e-mail-címet, például nev@example.com.', summary: 'Kérjük, ellenőrizd a megjelölt mezőket.', invalid: 'Az üzeneted nem ment el. Ellenőrizd az űrlapot, és próbáld újra.', tooMany: 'Az üzeneted nem ment el. Túl gyorsan küldted be; várj néhány másodpercet, és próbáld újra.', failed: 'Az üzeneted nem ment el. A kézbesítés sikertelen volt; próbáld meg később.' },
  },
  notFound: { title: 'Az oldal nem található', text: 'A keresett oldal nincs itt.', link: 'Ugrás a kezdőlapra' },
};

export const site: Record<Language, Copy> = { en, hu };
