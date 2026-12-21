export type TourLevel = 'all' | 'nyborjare' | 'medel' | 'erfaren';

export interface TourItem {
  id: string;
  name: string;
  level: Exclude<TourLevel, 'all'>;
  levelLabel: string;
  duration: string;
  elevation: string;
  groupSize: string;
  price: number;
  priceLabel: string;
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
}

export interface SnowMetric {
  label: string;
  value: string;
  detail: string;
}

export interface PassTier {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  period: string;
  featured?: boolean;
  summary: string;
  includes: string[];
  note: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const HERO_ALPINE_IMAGE = '/src/assets/images/hero_alpine_skier_1797870239125.jpg';
export const RIDGE_IMAGE = '/src/assets/images/tour_backcountry_ridge_1797870237761.jpg';
export const SAUNA_IMAGE = '/src/assets/images/tour_mountain_sauna_1797870237407.jpg';
export const FIKA_IMAGE = '/src/assets/images/tour_cabin_fika_1797870237363.jpg';

export const LEVEL_FILTERS: { id: TourLevel; label: string }[] = [
  { id: 'all', label: 'Alla turer' },
  { id: 'nyborjare', label: 'Nybörjare' },
  { id: 'medel', label: 'Medel' },
  { id: 'erfaren', label: 'Erfaren' },
];

export const SNOW_CONDITIONS: SnowMetric[] = [
  { label: 'Snödjup topp', value: '148 cm', detail: 'Packad bas & lössnö' },
  { label: 'Nysnö 24 tim', value: '+18 cm', detail: 'Torr kallsnö' },
  { label: 'Temperatur', value: '-6 °C', detail: 'Strålande sol' },
  { label: 'Vind på kam', value: '4 m/s', detail: 'Nordvästlig' },
  { label: 'Lavinfara', value: 'Nivå 2', detail: 'Måttlig risk' },
];

export const TOURS: TourItem[] = [
  {
    id: 'fjallpremiaren',
    name: 'Fjällpremiären',
    level: 'nyborjare',
    levelLabel: 'Nybörjare',
    duration: '4 timmar',
    elevation: '420 hm',
    groupSize: 'Max 8 pers',
    price: 990,
    priceLabel: '990 kr',
    image: '/src/assets/images/tour_cabin_fika_1797870237363.jpg',
    imageAlt: 'Ljus skandinavisk fjällstuga med panoramafönster, kaffepanna och nybakade bullar',
    description:
      'En trygg och naturnära introduktion till topptur i mjuk fjällterräng. Vi går igenom stighudar, teknik och avslutar med nykokt kaffe i stugan.',
    highlights: ['Grundkurs i lavinsäkerhet', 'Fika i panoramastugan ingår', 'Låna stighudar & stavar'],
  },
  {
    id: 'skarsfjallets-kam',
    name: 'Skarsfjällets Kam',
    level: 'medel',
    levelLabel: 'Medel',
    duration: '6 timmar',
    elevation: '780 hm',
    groupSize: 'Max 6 pers',
    price: 1690,
    priceLabel: '1 690 kr',
    image: '/src/assets/images/tour_backcountry_ridge_1797870237761.jpg',
    imageAlt: 'Tre skidåkare som går på stighudar uppför en solbelyst snökam mot klarblå vinterhimmel',
    description:
      'Vår mest uppskattade heldagstur längs vidsträckta kammar med milsvid utsikt mot norska gränsen och långa, orörda åk tillbaka ner i dalen.',
    highlights: ['Certifierad svensk bergsguide', 'Varm sopplunch på fjället', 'Två långa nedfarter i orörd snö'],
  },
  {
    id: 'puder-och-bastu',
    name: 'Puder & Fjällbastu',
    level: 'erfaren',
    levelLabel: 'Erfaren',
    duration: 'Heldag + kväll',
    elevation: '1 120 hm',
    groupSize: 'Max 6 pers',
    price: 2290,
    priceLabel: '2 290 kr',
    image: '/src/assets/images/tour_mountain_sauna_1797870237407.jpg',
    imageAlt: 'Minimalistisk mörk träbastu med panoramafönster och ångande badtunna över frusen fjällsjö',
    description:
      'Två tekniska åk i brantare rännor följt av vedeldad cederbastu, varm badtunna och kvällsmål med utsikt över den frusna sjön.',
    highlights: ['Transceiver, spade & sond ingår', 'Privat bastu & badtunna i 2 tim', 'Trerätters kvällsmiddag'],
  },
];

export const PASS_TIERS: PassTier[] = [
  {
    id: 'halvdag',
    name: 'Halvdagspass',
    price: 990,
    priceLabel: '990 kr',
    period: 'Per person · 4 timmars guidning',
    summary: 'Perfekt för dig som vill testa topptur för första gången i lugnt tempo.',
    includes: [
      'Auktoriserad guide under hela turen',
      'Genomgång av utrustning och säkra vägval',
      'Kaffe och kardemummabulle vid återkomst',
    ],
    note: 'Dagliga avgångar kl. 09:00 och 12:30',
  },
  {
    id: 'dagspass',
    name: 'Dagspass Topptur',
    price: 1690,
    priceLabel: '1 690 kr',
    period: 'Per person · Heldag 08:30–15:30',
    featured: true,
    summary: 'Vårt signaturpass med dagens bästa snö, lunch ute och säkerhetspaket.',
    includes: [
      'Allt i halvdagspasset plus heldagsrutt',
      'Fullt lavinpaket (transceiver, sond, spade)',
      'Varm fjällunch och transport till startpunkten',
      'Bilder från dagen levererade efter turen',
    ],
    note: 'Mest bokade passet säsongen 2025/26',
  },
  {
    id: 'fjallhelg',
    name: 'Fjällhelg & Bastu',
    price: 4490,
    priceLabel: '4 490 kr',
    period: 'Per person · Fre–sön inkl. boende',
    summary: 'Två fulla dagar på skidor, två nätter i timmerstuga och kvällar vid elden.',
    includes: [
      'Två guidade toppturer efter snöläge',
      'Boende i delad tvåbäddsstuga med frukost',
      'Fri tillgång till fjällbastu och badtunna',
      'Avslutande tvårätters middag på lördagen',
    ],
    note: 'Begränsat till 12 gäster per helg',
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'utrustning',
    question: 'Behöver jag ha egen topptursutrustning?',
    answer:
      'Nej. Har du egna skidor med gåbindning och pjäxor går det utmärkt att ta med dem, annars kan du hyra komplett paket av oss direkt vid bokning för 450 kr per dag.',
  },
  {
    id: 'nivakrav',
    question: 'Hur duktig skidåkare behöver man vara?',
    answer:
      'För nybörjarturen räcker det att du åker bekvämt i röda backar och har normal kondition. Till våra längre och brantare turer bör du trivas i ojämn snö utanför pisten.',
  },
  {
    id: 'avbokning',
    question: 'Vad händer om vädret blir för hårt?',
    answer:
      'Säkerheten kommer alltid först. Vid kraftig storm eller ogynnsamt lavinläge lägger vi om turen till skyddad fjällbjörkskog — eller erbjuder fri ombokning och full återbetalning.',
  },
  {
    id: 'plats',
    question: 'Var ligger VINDÅS basläger?',
    answer:
      'Vi utgår från Fjällvägen 12 i Funäsdalen, Härjedalen. Direktbuss från Stockholm och Östersund stannar i byn, fem minuter från vår skidbod.',
  },
];
