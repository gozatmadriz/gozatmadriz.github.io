import type { DayKey } from './site';

export interface Session {
  day: DayKey;
  name: string; // nombre de la fiesta / sesión
  music: string;
}

export interface Club {
  slug: string;
  name: string;
  zone: string;
  address: string;
  genres: string[];
  sessions: Session[];
  open: string; // hora apertura
  close: string; // hora cierre
  priceFrom: number; // € entrada más barata
  drinkIncluded: boolean;
  dressCode: 'Informal' | 'Arreglado' | 'Estricto';
  minAge: number;
  rating: number | null; // 0-5
  reviews: number;
  ticketUrl?: string; // enlace de afiliado o venta de entradas
  description: string;
  demo?: boolean;
}

/**
 * DATOS DE EJEMPLO (ficticios). Sustitúyelos por locales reales verificados
 * antes de publicar. No publiques valoraciones inventadas de negocios reales:
 * usa tus propias reseñas de usuarios o una API con licencia (p. ej. Google Places,
 * respetando sus condiciones de atribución).
 */
export const CLUBS: Club[] = [
  {
    slug: 'sala-aurora',
    name: 'Sala Aurora',
    zone: 'Centro',
    address: 'Calle Ejemplo 12, Madrid',
    genres: ['Reggaeton', 'Comercial'],
    sessions: [
      { day: 'jueves', name: 'Jueves Universitario', music: 'Reggaeton' },
      { day: 'viernes', name: 'Aurora Friday', music: 'Comercial' },
      { day: 'sabado', name: 'Perreo Total', music: 'Reggaeton' },
    ],
    open: '00:00', close: '06:00', priceFrom: 12, drinkIncluded: true,
    dressCode: 'Informal', minAge: 18, rating: 4.3, reviews: 128,
    description: 'Club de tres plantas a dos pasos de Sol, con ambiente joven y sesiones de reggaeton y éxitos comerciales.',
    demo: true,
  },
  {
    slug: 'nave-subterranea',
    name: 'Nave Subterránea',
    zone: 'Lavapiés',
    address: 'Calle Ficticia 5, Madrid',
    genres: ['Techno', 'House'],
    sessions: [
      { day: 'viernes', name: 'Bunker Techno', music: 'Techno' },
      { day: 'sabado', name: 'Warehouse Night', music: 'Techno' },
      { day: 'domingo', name: 'Sunday Afters', music: 'House' },
    ],
    open: '23:59', close: '07:00', priceFrom: 15, drinkIncluded: false,
    dressCode: 'Informal', minAge: 18, rating: 4.6, reviews: 342,
    description: 'Espacio industrial con sistema de sonido potente y DJs de techno nacionales e internacionales.',
    demo: true,
  },
  {
    slug: 'terraza-cielo',
    name: 'Terraza Cielo',
    zone: 'Salamanca',
    address: 'Calle Inventada 40, Madrid',
    genres: ['Comercial', 'House'],
    sessions: [
      { day: 'miercoles', name: 'Afterwork Sunset', music: 'House' },
      { day: 'jueves', name: 'Cielo Thursday', music: 'Comercial' },
      { day: 'sabado', name: 'Rooftop Party', music: 'Comercial' },
    ],
    open: '20:00', close: '03:00', priceFrom: 20, drinkIncluded: true,
    dressCode: 'Arreglado', minAge: 21, rating: 4.1, reviews: 96,
    description: 'Azotea con vistas al skyline de Madrid, cócteles y música comercial. Reservado de mesas disponible.',
    demo: true,
  },
  {
    slug: 'la-indie',
    name: 'La Indie',
    zone: 'Malasaña',
    address: 'Plaza Ejemplo 3, Madrid',
    genres: ['Indie', 'Pop', 'Rock'],
    sessions: [
      { day: 'martes', name: 'Martes Indie', music: 'Indie' },
      { day: 'jueves', name: 'Pop Party', music: 'Pop' },
      { day: 'viernes', name: 'Brit Night', music: 'Rock' },
      { day: 'sabado', name: 'Indie Hits', music: 'Indie' },
    ],
    open: '23:30', close: '05:30', priceFrom: 8, drinkIncluded: true,
    dressCode: 'Informal', minAge: 18, rating: 4.4, reviews: 210,
    description: 'El clásico de Malasaña para bailar indie, pop y rock de los 2000 hasta hoy. Ambiente cercano.',
    demo: true,
  },
  {
    slug: 'palacio-noche',
    name: 'Palacio de la Noche',
    zone: 'Retiro',
    address: 'Paseo Demo 21, Madrid',
    genres: ['Comercial', 'Reggaeton', 'Latino'],
    sessions: [
      { day: 'jueves', name: 'Thursday Club', music: 'Comercial' },
      { day: 'viernes', name: 'Viernes Latino', music: 'Latino' },
      { day: 'sabado', name: 'Gran Sábado', music: 'Comercial' },
      { day: 'domingo', name: 'Domingo Remember', music: 'Comercial' },
    ],
    open: '00:30', close: '06:00', priceFrom: 18, drinkIncluded: true,
    dressCode: 'Estricto', minAge: 18, rating: 3.9, reviews: 540,
    description: 'Macrodiscoteca de varias salas en un antiguo teatro. Cada planta, un estilo distinto.',
    demo: true,
  },
  {
    slug: 'arcoiris-club',
    name: 'Arcoíris Club',
    zone: 'Chueca',
    address: 'Calle Muestra 8, Madrid',
    genres: ['Pop', 'House', 'Comercial'],
    sessions: [
      { day: 'miercoles', name: 'Miércoles Diva', music: 'Pop' },
      { day: 'viernes', name: 'Arcoíris Friday', music: 'House' },
      { day: 'sabado', name: 'Pop Explosion', music: 'Pop' },
      { day: 'domingo', name: 'Tea Dance', music: 'House' },
    ],
    open: '23:00', close: '06:00', priceFrom: 10, drinkIncluded: true,
    dressCode: 'Informal', minAge: 18, rating: 4.5, reviews: 287,
    description: 'Club LGTBIQ+ friendly en pleno Chueca, con shows en directo y sesiones de pop y house.',
    demo: true,
  },
  {
    slug: 'salsa-y-son',
    name: 'Salsa y Son',
    zone: 'Tetuán',
    address: 'Calle Prueba 77, Madrid',
    genres: ['Latino', 'Salsa', 'Bachata'],
    sessions: [
      { day: 'lunes', name: 'Lunes de Bachata', music: 'Bachata' },
      { day: 'miercoles', name: 'Clase + Social', music: 'Salsa' },
      { day: 'viernes', name: 'Noche Caribeña', music: 'Salsa' },
      { day: 'sabado', name: 'Latin Fever', music: 'Latino' },
    ],
    open: '22:00', close: '05:00', priceFrom: 6, drinkIncluded: false,
    dressCode: 'Informal', minAge: 18, rating: 4.2, reviews: 154,
    description: 'Para bailar salsa y bachata toda la semana. Clases gratuitas antes de la sesión algunos días.',
    demo: true,
  },
  {
    slug: 'electro-room',
    name: 'Electro Room',
    zone: 'Chamberí',
    address: 'Calle Simulada 15, Madrid',
    genres: ['Electrónica', 'House', 'Techno'],
    sessions: [
      { day: 'jueves', name: 'Deep Thursday', music: 'House' },
      { day: 'viernes', name: 'Room One', music: 'Electrónica' },
      { day: 'sabado', name: 'Late Techno', music: 'Techno' },
    ],
    open: '00:00', close: '06:30', priceFrom: 14, drinkIncluded: true,
    dressCode: 'Informal', minAge: 18, rating: 4.0, reviews: 75,
    description: 'Club íntimo para amantes de la electrónica con cabina en el centro de la pista.',
    demo: true,
  },
];

export const ZONES = [...new Set(CLUBS.map((c) => c.zone))].sort();
export const GENRES = [...new Set(CLUBS.flatMap((c) => c.genres))].sort();

export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const clubsOnDay = (day: string) => CLUBS.filter((c) => c.sessions.some((s) => s.day === day));
