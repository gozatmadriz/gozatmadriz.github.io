/**
 * FIESTAS CONCRETAS (eventos con fecha).
 * Para añadir una: copia un bloque, cambia los datos y haz push. La web se
 * reconstruye sola cada día, así que las fiestas pasadas desaparecen solas.
 *
 * - id: único, en minúsculas con guiones (sale en la URL /fiesta/<id>/)
 * - club: el `slug` del local en clubs.ts
 * - date: día en que EMPIEZA la noche (YYYY-MM-DD)
 * - start/end: horas "HH:MM" si se conocen (end puede ser de madrugada)
 * - ticketUrl: enlace directo de compra (o la página de venta del local)
 * - source: dónde se ha comprobado la fiesta (no se muestra como enlace de compra)
 * - note: aviso visible si hay datos sin confirmar
 */
export interface PartyEvent {
  id: string;
  club: string;
  title: string;
  date: string;
  start?: string;
  end?: string;
  priceFrom?: number;
  priceText?: string;
  age?: string;
  lineup?: string;
  description?: string;
  tags: string[];
  ticketUrl?: string;
  infoUrl?: string;
  source: string;
  note?: string;
}

/** Fecha en que se revisaron por última vez */
/** Fecha en que se revisaron por última vez */
export const EVENTS_CHECKED = '01/12/2026';

// Todas tienen entradas a la venta en Fever (comprobado el 01/12/2026).
export const EVENTS: PartyEvent[] = [
  { id: 'fabrik-code-23-aniversario-2026-12-05', club: 'fabrik', title: 'CODE 23 aniversario: La Trilogía (3.ª parte)', date: '2026-12-05', start: '18:00', end: '06:00', priceFrom: 45, priceText: 'Precio del tramo actual; sube según se agotan', age: '+18', lineup: 'Cloudy, Ben Sims, CHLÄR, Dax J, Oguz, 999999999, Colin Benders', description: 'Cierre de la trilogía del 23.º aniversario de CODE: más de 12 horas de techno en cinco salas.', tags: ['Techno', 'Aniversario', 'Especial'], ticketUrl: 'https://feverup.com/m/664040', source: 'https://feverup.com/m/664040' },
  { id: 'fabrik-masters-of-hardcore-2026-12-19', club: 'fabrik', title: 'Masters of Hardcore 2026', date: '2026-12-19', start: '18:00', end: '06:00', priceFrom: 38, age: '+18', description: '13 horas de hardcore y uptempo en más de 4 áreas, con la marca de referencia del género.', tags: ['Hardcore', 'Especial'], ticketUrl: 'https://feverup.com/m/590386', source: 'https://feverup.com/m/590386' },
  { id: 'fabrik-shark-nochevieja-2026-12-31', club: 'fabrik', title: 'SHARK en Nochevieja', date: '2026-12-31', start: '23:59', priceFrom: 40, age: '+18', description: 'Varias salas: de sonidos urbanos y comerciales a electrónica, con invitados especiales.', tags: ['Nochevieja', 'Especial', 'Comercial', 'Electrónica'], ticketUrl: 'https://feverup.com/m/704922', source: 'https://feverup.com/m/704922' },
  { id: 'fabrik-loop-nyd-2027-01-01', club: 'fabrik', title: 'LOOP NYD Festival 2027', date: '2027-01-01', start: '17:00', priceFrom: 45, age: '+18', lineup: 'Paco Osuna, Marco Carola y más', description: 'Más de 20 horas de festival en 6 áreas para empezar el año, hasta la mañana del 2 de enero.', tags: ['Techno', 'Año Nuevo', 'Especial'], ticketUrl: 'https://feverup.com/m/664036', source: 'https://feverup.com/m/664036' },
  { id: 'fabrik-fatima-hajji-2027-01-16', club: 'fabrik', title: 'Fatima Hajji All Night Long', date: '2027-01-16', start: '22:00', priceFrom: 38, age: '+18', lineup: 'Fatima Hajji b2b Héctor Oaks (vinilo)', description: 'La noche anual de Fatima Hajji en Fabrik, por quinto año consecutivo.', tags: ['Techno'], ticketUrl: 'https://feverup.com/m/704923', source: 'https://feverup.com/m/704923' },
  { id: 'fabrik-ar-gang-2027-01-23', club: 'fabrik', title: '150 x AR GANG', date: '2027-01-23', start: '22:00', end: '06:00', priceFrom: 25, age: '+18', lineup: 'Rooler, Sickmode, Krowdexx y más', description: 'Showcase de hardstyle y raw con AR GANG.', tags: ['Hardstyle'], ticketUrl: 'https://feverup.com/m/664037', source: 'https://feverup.com/m/664037' },
  { id: 'fabrik-remember-paradise-2027-01-30', club: 'fabrik', title: 'Remember Paradise: El Legado', date: '2027-01-30', start: '18:00', priceFrom: 30, age: '+18', description: 'Más de 50 artistas de la electrónica nacional en cuatro zonas durante más de 12 horas.', tags: ['Remember', 'Electrónica'], ticketUrl: 'https://feverup.com/m/745901', source: 'https://feverup.com/m/745901' },
  { id: 'fabrik-techno-flamenco-xxl-2027-02-06', club: 'fabrik', title: 'Techno Flamenco XXL', date: '2027-02-06', start: '20:00', priceFrom: 22, age: '+18', lineup: 'Marsal Ventura (set de 5 horas)', description: 'Techno Flamenco en su formato más grande, en la Main Room.', tags: ['Techno'], ticketUrl: 'https://feverup.com/m/745903', source: 'https://feverup.com/m/745903' },
  { id: 'fabrik-la-resistencia-2027-03-06', club: 'fabrik', title: 'La Resistencia: Dimensión Oculta', date: '2027-03-06', start: '18:00', end: '06:00', priceFrom: 20, age: '+18', lineup: 'Raúl Ortiz', description: 'El regreso de La Resistencia con su nueva propuesta.', tags: ['Remember', 'Electrónica'], ticketUrl: 'https://feverup.com/m/850814', source: 'https://feverup.com/m/850814' },
  { id: 'kapital-nochevieja-alvama-ice-2026-12-31', club: 'teatro-kapital', title: 'Fin de año 2026 con Alvama Ice', date: '2026-12-31', start: '00:30', end: '07:00', priceFrom: 75, priceText: 'Precio del segundo tramo', age: '+18', lineup: 'Alvama Ice', description: 'La última noche del año en las siete plantas de Kapital.', tags: ['Nochevieja', 'Especial', 'Comercial'], ticketUrl: 'https://feverup.com/m/802330', source: 'https://feverup.com/m/802330' },
  { id: 'kapital-world-levi-2027-01-15', club: 'teatro-kapital', title: 'Kapital World con Levi', date: '2027-01-15', start: '23:00', end: '06:00', priceFrom: 27, priceText: 'Primer tramo', age: '+18', lineup: 'Levi', tags: ['Comercial'], ticketUrl: 'https://feverup.com/m/842511', source: 'https://feverup.com/m/842511' },
  { id: 'independance-ruta-del-bacalao-2026-12-12', club: 'independance-club', title: 'Tardeo La Ruta del Bacalao', date: '2026-12-12', start: '17:00', end: '23:30', priceFrom: 11, priceText: 'Entrada preferente sin cola con 1 copa', age: '+18', description: 'Fiesta homenaje a la Ruta del Bacalao, de tarde.', tags: ['Tardeo', 'Remember', 'Electrónica'], ticketUrl: 'https://feverup.com/m/843804', source: 'https://feverup.com/m/843804' },
  { id: 'independance-nochevieja-2026-12-31', club: 'independance-club', title: 'Gran Fiesta de Nochevieja', date: '2026-12-31', start: '01:00', end: '07:00', priceFrom: 20, priceText: 'Entrada + copa + cotillón + kit de fiesta', age: '+18', tags: ['Nochevieja', 'Especial', 'Indie'], ticketUrl: 'https://feverup.com/m/828566', source: 'https://feverup.com/m/828566' },
  { id: 'independance-cyberian-2027-01-02', club: 'independance-club', title: 'Cyberian (tardeo)', date: '2027-01-02', start: '17:00', end: '23:30', priceFrom: 11, priceText: 'Gratis hasta las 20:00', age: '+18', tags: ['Tardeo', 'Electrónica'], ticketUrl: 'https://feverup.com/m/851910', source: 'https://feverup.com/m/851910' },
  { id: 'sala-el-sol-guacamayo-tropical-2026-12-04', club: 'sala-el-sol', title: 'Guacamayo Tropical', date: '2026-12-04', start: '23:59', end: '06:00', priceFrom: 14, priceText: 'Entrada + copa, 14 € + gastos (1.er tramo)', age: '+18', tags: ['Latino', 'Tropical'], ticketUrl: 'https://feverup.com/m/851954', source: 'https://feverup.com/m/851954' },
  { id: 'sala-el-sol-mimis-2026-12-10', club: 'sala-el-sol', title: 'Mimi\'s', date: '2026-12-10', start: '23:59', end: '05:30', priceFrom: 10, priceText: 'Entrada + copa, 10 € + gastos (1.er tramo)', age: '+18', tags: ['Pop', 'Indie'], ticketUrl: 'https://feverup.com/m/857391', source: 'https://feverup.com/m/857391' },
  { id: 'siroco-reverie-2026-12-05', club: 'siroco', title: 'Reverie', date: '2026-12-05', start: '23:59', end: '06:00', priceFrom: 16, priceText: 'Entrada + consumición', age: '+18', tags: ['Electrónica'], ticketUrl: 'https://feverup.com/m/836136', source: 'https://feverup.com/m/836136' },
  { id: 'siroco-minuendo-2026-12-05', club: 'siroco', title: 'Minuendo Nights', date: '2026-12-05', start: '23:59', end: '06:00', priceFrom: 16, priceText: 'Entrada + consumición', age: '+18', tags: ['Electrónica'], ticketUrl: 'https://feverup.com/m/843634', source: 'https://feverup.com/m/843634' },
  { id: 'siroco-citrus-only-acid-2026-12-06', club: 'siroco', title: 'Citrus Only Acid', date: '2026-12-06', start: '23:59', end: '06:00', priceFrom: 16, priceText: 'Entrada + consumición', age: '+18', tags: ['Techno', 'Acid'], ticketUrl: 'https://feverup.com/m/843447', source: 'https://feverup.com/m/843447' },
  { id: 'siroco-nowner-club-2026-12-07', club: 'siroco', title: 'Nowner Club', date: '2026-12-07', start: '23:59', end: '06:00', priceFrom: 12, priceText: 'Entrada sin consumición, válida hasta la 1:30', age: '+18', tags: ['Electrónica'], ticketUrl: 'https://feverup.com/m/852105', source: 'https://feverup.com/m/852105' },
  { id: 'siroco-raw-17-2026-12-10', club: 'siroco', title: 'Raw #17', date: '2026-12-10', start: '23:59', end: '05:00', priceFrom: 10, priceText: 'Entrada + consumición', age: '+18', tags: ['Techno'], ticketUrl: 'https://feverup.com/m/857466', source: 'https://feverup.com/m/857466' },
  { id: 'siroco-squalo-club-2026-12-12', club: 'siroco', title: 'Squalo Club', date: '2026-12-12', start: '23:59', end: '06:00', priceFrom: 14, priceText: 'Entrada con consumición', age: '+18', tags: ['Electrónica'], ticketUrl: 'https://feverup.com/m/857483', source: 'https://feverup.com/m/857483' },
  { id: 'siroco-ficus-2027-01-23', club: 'siroco', title: 'Ficus by Dani Mateos DJ', date: '2027-01-23', start: '23:59', end: '06:00', priceFrom: 13, priceText: 'Entrada + consumición (promo)', age: '+18', lineup: 'Dani Mateos', tags: ['Electrónica'], ticketUrl: 'https://feverup.com/m/857274', source: 'https://feverup.com/m/857274' },
  { id: 'cafe-berlin-la-ropa-2026-12-04', club: 'cafe-berlin', title: 'La Ropa', date: '2026-12-04', start: '23:45', end: '06:00', priceFrom: 10, priceText: 'Entrada sin bebida (+ gastos)', age: '+18', lineup: 'Miguel Agnes & Sasa Yagüe', tags: ['House'], ticketUrl: 'https://feverup.com/m/857350', source: 'https://feverup.com/m/857350' },
  { id: 'cafe-berlin-jazzy-club-2026-12-05', club: 'cafe-berlin', title: 'Jazzy Club', date: '2026-12-05', start: '23:45', end: '06:00', priceFrom: 10, priceText: 'Entrada sin bebida (+ gastos)', lineup: 'Dorian Paic, Álvaro Medina, Dhermida, Manu Rochina', tags: ['House'], ticketUrl: 'https://feverup.com/m/857313', source: 'https://feverup.com/m/857313' },
  { id: 'cafe-berlin-lescat-night-2026-12-06', club: 'cafe-berlin', title: 'Lescat Night', date: '2026-12-06', start: '23:45', end: '06:00', priceFrom: 10, priceText: 'Entrada sin bebida (+ gastos)', lineup: 'Demattei, Gino Gentili, Nahuel Farina b2b Nico Spina', tags: ['House', 'Techno'], ticketUrl: 'https://feverup.com/m/857355', source: 'https://feverup.com/m/857355' },
  { id: 'sala-morocco-rumba-colombiana-2026-12-06', club: 'sala-morocco', title: 'Rumba Colombiana: Día de las Velitas', date: '2026-12-06', start: '20:00', priceFrom: 13, priceText: 'Entrada + copa', tags: ['Latino', 'Especial'], ticketUrl: 'https://feverup.com/m/850244', source: 'https://feverup.com/m/850244' },
  { id: 'sala-morocco-nochevieja-2026-12-31', club: 'sala-morocco', title: 'Fiesta de Nochevieja 2026 por Gran Vía', date: '2026-12-31', priceFrom: 25, priceText: 'Anticipada: entrada + 2 consumiciones', tags: ['Nochevieja', 'Especial'], ticketUrl: 'https://feverup.com/m/853249', source: 'https://feverup.com/m/853249' },
  { id: 'la-riviera-hospitality-30-2026-12-05', club: 'sala-la-riviera', title: 'Hospitality 30th Anniversary', date: '2026-12-05', priceFrom: 22, priceText: 'Tramo 3', description: 'La fiesta de drum & bass de Hospital Records celebra 30 años en Madrid.', tags: ['Drum & Bass', 'Aniversario', 'Especial'], ticketUrl: 'https://feverup.com/m/768487', source: 'https://feverup.com/m/768487' },
  { id: 'areia-nochevieja-2026-12-31', club: 'areia', title: 'Fiesta de fin de año en Areia', date: '2026-12-31', start: '01:00', priceFrom: 23, priceText: 'Entrada general anticipada', tags: ['Nochevieja', 'Especial'], ticketUrl: 'https://feverup.com/m/822766', source: 'https://feverup.com/m/822766' },
  { id: 'ella-sky-bar-nochevieja-2026-12-31', club: 'ella-sky-bar', title: 'Nochevieja con barra libre en la azotea', date: '2026-12-31', start: '23:30', end: '04:30', priceFrom: 85, priceText: 'Barra libre, cotillón y uvas', age: '+18', description: 'Fiesta de fin de año con DJ y vistas a la Gran Vía.', tags: ['Nochevieja', 'Especial', 'Azotea'], ticketUrl: 'https://feverup.com/m/271988', source: 'https://feverup.com/m/271988' },
  { id: 'sala-strong-kinyxx-fetish-2026-12-04', club: 'sala-strong', title: 'KINYXX: Fet!sh Edition', date: '2026-12-04', start: '23:00', priceFrom: 17, age: '+18', description: 'Noche queer-fetish de house a techno, con dress code atrevido.', tags: ['House', 'Techno', 'LGTBIQ+'], ticketUrl: 'https://feverup.com/m/504135', source: 'https://feverup.com/m/504135' },
];

/** Etiquetas que convierten una fiesta en "especial" (Nochevieja, Carnaval, Halloween…) */
export const SPECIAL_TAGS = ['Especial', 'Nochevieja', 'Año Nuevo', 'Navidad', 'Carnaval', 'Halloween', 'Aniversario', 'Orgullo', 'San Isidro', 'Fin de año'];
export const isSpecial = (e: PartyEvent) => e.tags.some((t) => SPECIAL_TAGS.includes(t));

export const sortEvents = (a: PartyEvent, b: PartyEvent) => a.date.localeCompare(b.date) || (a.start ?? '99').localeCompare(b.start ?? '99');
export const eventsOf = (slug: string) => EVENTS.filter((e) => e.club === slug).sort(sortEvents);
