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
export const EVENTS_CHECKED = '01/12/2026';

export const EVENTS: PartyEvent[] = [
  {
    id: 'mondo-disko-eliza-rose-2026-12-03', club: 'mondo-disko', title: 'Mondo Disko: Eliza Rose',
    date: '2026-12-03', start: '23:59', lineup: 'Eliza Rose, Gerardo Niva, doccudder', tags: ['Techno', 'House'],
    ticketUrl: 'https://xceed.me/es/madrid/venue/mondo-disko',
    source: 'https://www.technoairlines.com/event/eliza-rose-gerardo-niva-doccudder-mondo-disko-2026-12-03',
    note: 'Algunas guías sitúan las noches de Mondo Disko en Sala But (Barceló 11): confirma la sala en la entrada.',
  },
  {
    id: 'fabrik-code-23-aniversario-2026-12-05', club: 'fabrik', title: 'CODE 23 aniversario: La Trilogía (3.ª parte)',
    date: '2026-12-05', start: '18:00', end: '06:00', priceFrom: 28, priceText: 'Desde 28 €; reservados VIP y backstage para grupos de 5',
    description: 'Cierre de la trilogía del 23.º aniversario de CODE: más de 12 horas de techno en más de cinco salas.',
    tags: ['Techno', 'Aniversario', 'Especial'], ticketUrl: 'https://feverup.com/m/664040',
    source: 'https://ra.co/events/2286402', note: 'Resident Advisor indica el día 6; Fever, el 5. Confirma la fecha al comprar.',
  },
  {
    id: 'mondo-disko-sam-alfred-the-trip-2026-12-12', club: 'mondo-disko', title: 'Mondo Disko: Sam Alfred b2b The Trip',
    date: '2026-12-12', lineup: 'Sam Alfred b2b The Trip, Gerardo Niva, doccudder', tags: ['Techno', 'House'],
    ticketUrl: 'https://xceed.me/es/madrid/venue/mondo-disko',
    source: 'https://www.technoairlines.com/event/sam-alfred-b2b-the-trip-gerardo-niva-doccudder-mondo-disko-2026-12-12',
    note: 'Confirma la sala en la entrada.',
  },
  {
    id: 'mondo-disko-newtone-freddi-2026-12-17', club: 'mondo-disko', title: 'Mondo Disko: NewTone b2b Freddi',
    date: '2026-12-17', lineup: 'NewTone b2b Freddi, Gerardo Niva, doccudder', tags: ['Techno', 'House'],
    ticketUrl: 'https://xceed.me/es/madrid/venue/mondo-disko',
    source: 'https://www.technoairlines.com/event/newtone-b2b-freddi-gerardo-niva-doccudder-mondo-disko-2026-12-17',
    note: 'Confirma la sala en la entrada.',
  },
  {
    id: 'fabrik-masters-of-hardcore-2026-12-19', club: 'fabrik', title: 'Masters of Hardcore',
    date: '2026-12-19', priceFrom: 28, priceText: 'Desde 28–30 € según la web de venta',
    description: 'La marca holandesa de hardcore vuelve a Fabrik.',
    tags: ['Hardcore', 'Especial'], ticketUrl: 'https://feverup.com/madrid/fabrik',
    source: 'https://feverup.com/madrid/fabrik', note: 'El horario varía entre fuentes: revísalo en la web de venta.',
  },
  {
    id: 'mondo-disko-pablo-bozzi-2026-12-19', club: 'mondo-disko', title: 'Mondo Disko: Pablo Bozzi',
    date: '2026-12-19', lineup: 'Pablo Bozzi, Gerardo Niva + artista por anunciar', tags: ['Techno'],
    ticketUrl: 'https://xceed.me/es/madrid/venue/mondo-disko',
    source: 'https://www.technoairlines.com/event/pablo-bozzi-gerardo-niva-tbc-mondo-disko-2026-12-19',
    note: 'Confirma la sala en la entrada.',
  },
  {
    id: 'mondo-disko-nochebuena-extended-2026-12-24', club: 'mondo-disko', title: 'Mondo Disko Nochebuena: Extended',
    date: '2026-12-24', lineup: 'Daria Kolosova, ØTTA, Gerardo Niva', tags: ['Techno', 'Navidad', 'Especial'],
    ticketUrl: 'https://xceed.me/es/madrid/venue/mondo-disko',
    source: 'https://www.technoairlines.com/event/extended-daria-kolosova-otta-gerardo-niva-mondo-2026-12-24',
    note: 'Confirma la sala en la entrada.',
  },
  {
    id: 'mondo-disko-john-talabot-2026-12-26', club: 'mondo-disko', title: 'Mondo Disko: John Talabot',
    date: '2026-12-26', lineup: 'John Talabot, Gerardo Niva, DJ SWISHERMAN', tags: ['House', 'Electrónica'],
    ticketUrl: 'https://xceed.me/es/madrid/venue/mondo-disko',
    source: 'https://www.technoairlines.com/club/mondo-disko-madrid',
    note: 'Confirma la sala en la entrada.',
  },
  {
    id: 'teatro-eslava-nochevieja-ochoymedio-2026-12-31', club: 'joy-eslava', title: 'Nochevieja en Teatro Eslava con Ochoymedio Club',
    date: '2026-12-31', description: 'Teatro Eslava y Ochoymedio Club se unen para la noche de fin de año. Las entradas anticipadas suben de precio según se acerca la fecha.',
    tags: ['Nochevieja', 'Especial', 'Indie', 'Pop'], infoUrl: 'https://www.madridhappypeople.com/ocio-madrid/nochevieja-teatro-eslava/',
    source: 'https://www.madridhappypeople.com/ocio-madrid/nochevieja-teatro-eslava/',
    note: 'Precio y horario sin confirmar: el enlace lleva a la información con acceso a la venta.',
  },
];

/** Etiquetas que convierten una fiesta en "especial" (Nochevieja, Carnaval, Halloween…) */
export const SPECIAL_TAGS = ['Especial', 'Nochevieja', 'Navidad', 'Carnaval', 'Halloween', 'Aniversario', 'Orgullo', 'San Isidro', 'Fin de año'];
export const isSpecial = (e: PartyEvent) => e.tags.some((t) => SPECIAL_TAGS.includes(t));

export const sortEvents = (a: PartyEvent, b: PartyEvent) => a.date.localeCompare(b.date) || (a.start ?? '99').localeCompare(b.start ?? '99');
export const eventsOf = (slug: string) => EVENTS.filter((e) => e.club === slug).sort(sortEvents);
