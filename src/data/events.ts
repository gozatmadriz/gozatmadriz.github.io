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
  /** id del evento en Fever (solo fiestas del robot) */
  mid?: string;
  /** fecha en que el robot la encontró por primera vez */
  firstSeen?: string;
}

import auto from './events-auto.json';

/**
 * Fiestas añadidas A MANO (las que no se venden en Fever, o las que quieras destacar).
 * Ejemplo:
 *   { id: 'sala-x-carnaval-2027-02-13', club: 'joy-eslava', title: 'Carnaval 2027', date: '2027-02-13',
 *     start: '23:59', end: '06:00', priceFrom: 15, tags: ['Carnaval', 'Especial'],
 *     ticketUrl: 'https://…enlace de compra…', source: 'https://…enlace de compra…' },
 */
const MANUAL_EVENTS: PartyEvent[] = [];

/**
 * Fiestas que mantiene el robot diario (scripts/update-events.ts) a partir de Fever:
 * añade las nuevas, quita las agotadas o pasadas. No edites events-auto.json a mano
 * salvo para mejorar títulos o descripciones (el robot los respeta).
 */
const AUTO_EVENTS = auto.events as PartyEvent[];

/** Última actualización automática, en formato dd/mm/aaaa */
export const EVENTS_CHECKED = new Date(auto.updatedAt).toLocaleDateString('es-ES', { timeZone: 'Europe/Madrid' });

export const EVENTS: PartyEvent[] = [
  ...MANUAL_EVENTS,
  ...AUTO_EVENTS.filter((a) => !MANUAL_EVENTS.some((m) => m.id === a.id || (m.ticketUrl && m.ticketUrl === a.ticketUrl))),
];

/** Etiquetas que convierten una fiesta en "especial" (Nochevieja, Carnaval, Halloween…) */
export const SPECIAL_TAGS = ['Especial', 'Nochevieja', 'Año Nuevo', 'Navidad', 'Carnaval', 'Halloween', 'Aniversario', 'Orgullo', 'San Isidro', 'Fin de año'];
export const isSpecial = (e: PartyEvent) => e.tags.some((t) => SPECIAL_TAGS.includes(t));

export const sortEvents = (a: PartyEvent, b: PartyEvent) => a.date.localeCompare(b.date) || (a.start ?? '99').localeCompare(b.start ?? '99');
export const eventsOf = (slug: string) => EVENTS.filter((e) => e.club === slug).sort(sortEvents);
