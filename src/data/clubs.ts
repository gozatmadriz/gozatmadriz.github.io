import type { DayKey } from './site';

export interface Rating { rating: number; reviews: number | null; note?: string }

export interface Club {
  slug: string;
  name: string;
  type: 'Discoteca' | 'Bar musical' | 'Sala' | 'Sala de fiestas';
  zone: string;
  barrio?: string;
  address: string;
  /** Coordenadas aproximadas. Refínalas con `npm run geocode`. null = no sale en el mapa */
  lat: number | null;
  lng: number | null;
  genres: string[];
  tags?: string[];
  music: string;
  /** Días confirmados de apertura */
  days: DayKey[];
  /** true si `days` es la lista completa; false si puede abrir otros días */
  daysComplete: boolean;
  hours?: string;
  priceFrom: number | null;
  priceText?: string;
  age?: string;
  google?: Rating;
  tripadvisor?: Rating;
  status: 'abierta' | 'dudosa' | 'sin-verificar';
  warning?: string;
  tip?: string;
  ticketUrl?: string;
}

const ALL: DayKey[] = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];

/** Fecha de recogida de las valoraciones públicas */
export const RATINGS_DATE = '30/11/2026';

export const CLUBS: Club[] = [
  // ───────── Centro ─────────
  {
    slug: 'discoteca-el-son', name: 'Discoteca El Son', type: 'Discoteca', zone: 'Centro', barrio: 'Sol',
    address: 'C. de la Victoria 6', lat: 40.41665, lng: -3.70185,
    genres: ['Latino', 'Salsa', 'Bachata'], music: 'Salsa, bachata y merengue, con clases',
    days: [], daysComplete: false, priceFrom: 10, priceText: 'Gasto de 10 a 20 € por persona según reseñas',
    google: { rating: 4.1, reviews: 3671 }, tripadvisor: { rating: 3.8, reviews: 32 }, status: 'abierta',
  },
  {
    slug: 'samsara', name: 'Samsara', type: 'Discoteca', zone: 'Centro', barrio: 'Sol',
    address: 'C. de la Cruz 7', lat: 40.41615, lng: -3.70125,
    genres: ['Comercial', 'Electrónica'], music: 'Comercial y electrónica, cachimbas y cócteles; público de 20 a 30 y pocos años',
    days: [], daysComplete: false, priceFrom: null, priceText: 'Precio asequible',
    google: { rating: 4.0, reviews: 3307 }, status: 'abierta',
  },
  {
    slug: 'joy-eslava', name: 'Joy Eslava', type: 'Discoteca', zone: 'Centro', barrio: 'Ópera',
    address: 'C. del Arenal 11', lat: 40.41725, lng: -3.70760,
    genres: ['Comercial'], music: 'Comercial; teatro de 1871 convertido en club y sala de conciertos',
    days: ALL, daysComplete: true, priceFrom: null, priceText: 'Jueves universitarios',
    google: { rating: 3.8, reviews: 5270, note: 'Otra fuente: 3,9 (6.103)' }, status: 'abierta',
  },
  {
    slug: 'medias-puri', name: 'Medias Puri', type: 'Discoteca', zone: 'Centro', barrio: 'Tirso de Molina',
    address: 'Pl. de Tirso de Molina 1', lat: 40.41215, lng: -3.70445,
    genres: ['Electrónica', 'Hip-hop / R&B', 'Años 80-90'], tags: ['Shows en directo'],
    music: 'Tres salas: shows en directo, electrónica, R&B y disco de los 80',
    days: [], daysComplete: false, priceFrom: 3, priceText: '3 € solo entrada o 15 € con dos copas reservando en su web; copas a unos 10 €',
    google: { rating: 3.8, reviews: 7054 }, tripadvisor: { rating: 2.5, reviews: 233 }, status: 'abierta',
  },
  {
    slug: 'mondo-disko', name: 'Mondo Disko (Sala Cocó)', type: 'Discoteca', zone: 'Centro', barrio: 'Sevilla',
    address: 'C. de Alcalá 20', lat: 40.41860, lng: -3.69935,
    genres: ['Techno', 'House', 'Electrónica'], music: 'Techno, electro, house y funk; club de electrónica desde 1999',
    days: ['jueves', 'sabado'], daysComplete: true, hours: 'También vísperas de festivo',
    priceFrom: 25, priceText: '25–38 € con copa; más con cabezas de cartel',
    google: { rating: 3.8, reviews: 906 }, tripadvisor: { rating: 3.5, reviews: 23 }, status: 'abierta',
    tip: 'Algunas fichas antiguas aún muestran su vieja dirección de Barceló 11.',
  },
  {
    slug: 'independance-club', name: 'Independance Club', type: 'Discoteca', zone: 'Centro', barrio: 'Atocha',
    address: 'C. de Atocha 127', lat: 40.40950, lng: -3.69365,
    genres: ['Indie', 'Rock'], music: 'Indie y rock alternativo',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 3.7, reviews: 3278 }, tripadvisor: { rating: 2.7, reviews: 56 }, status: 'abierta',
  },
  {
    slug: 'teatro-kapital', name: 'Teatro Kapital', type: 'Discoteca', zone: 'Centro', barrio: 'Atocha',
    address: 'C. de Atocha 125', lat: 40.40975, lng: -3.69390,
    genres: ['Comercial', 'Hip-hop / R&B', 'Latino', 'Electrónica'], tags: ['Karaoke', 'Azotea'],
    music: 'Siete plantas: comercial y EDM, R&B y hip-hop, latino, karaoke y azotea',
    days: [], daysComplete: false, priceFrom: 17, priceText: 'Entradas desde 17–25 €; copas hasta 16 €',
    google: { rating: 3.7, reviews: 9970 }, tripadvisor: { rating: 3.2, reviews: 814 }, ticketUrl: 'https://feverup.com/m/121772', status: 'abierta',
    warning: 'Muchas reseñas recientes se quejan del trato en la puerta.',
  },
  {
    slug: 'discoteca-velvet', name: 'Discoteca Velvet', type: 'Discoteca', zone: 'Centro', barrio: 'Gran Vía',
    address: 'C. de Jacometrezo 6', lat: 40.42050, lng: -3.70640,
    genres: ['Reggaeton', 'Latino'], music: 'Reguetón latino; abre hasta tarde',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 3.7, reviews: 1764 }, tripadvisor: { rating: 3.3, reviews: 24 }, status: 'abierta',
  },
  {
    slug: 'lula-club', name: 'Lula Club', type: 'Discoteca', zone: 'Centro', barrio: 'Gran Vía',
    address: 'Gran Vía 54', lat: 40.42135, lng: -3.70800,
    genres: ['House', 'Reggaeton', 'Comercial'], music: 'House, afrohouse, reguetón y comercial; público internacional',
    days: [], daysComplete: false, priceFrom: 12, priceText: '12–18 € con copa', age: '+18 (+21 en algunos eventos)',
    google: { rating: 3.5, reviews: 1650 }, status: 'abierta',
    tip: 'Colas de 1:30 a 2:30 en puerta: compra anticipada.',
  },
  {
    slug: 'shoko-madrid', name: 'Shôko Madrid', type: 'Discoteca', zone: 'Centro', barrio: 'La Latina',
    address: 'C. de Toledo 86', lat: 40.40790, lng: -3.71060,
    genres: ['Hip-hop / R&B', 'Reggaeton'], tags: ['Conciertos'], music: 'Urbana, R&B, hip-hop y conciertos; más de 1.000 de aforo',
    days: ['lunes', 'jueves', 'viernes', 'sabado', 'domingo'], daysComplete: true, priceFrom: null,
    google: { rating: 3.5, reviews: 5787, note: 'Entre 3,4 y 3,5 según fuente' }, tripadvisor: { rating: 2.1, reviews: 113 }, status: 'abierta',
  },
  {
    slug: 'planet-club', name: 'Planet Club', type: 'Discoteca', zone: 'Centro', barrio: 'Huertas',
    address: 'C. del Príncipe 20', lat: 40.41525, lng: -3.69990,
    genres: ['Comercial'], music: 'Discoteca del centro', days: [], daysComplete: false,
    priceFrom: null, priceText: 'Entrada con copa y chupito incluidos',
    tripadvisor: { rating: 4.5, reviews: 176 }, status: 'abierta',
  },
  {
    slug: 'cafe-berlin', name: 'Café Berlín', type: 'Sala', zone: 'Centro', barrio: 'Ópera',
    address: 'Costanilla de los Ángeles 20', lat: 40.41959, lng: -3.70794,
    genres: ['Pop', 'Rock'], tags: ['Conciertos'], music: 'Concierto y club', days: [], daysComplete: false, priceFrom: null,
    tripadvisor: { rating: 4.2, reviews: 276 }, status: 'abierta',
  },
  {
    slug: 'commo', name: 'Commo', type: 'Discoteca', zone: 'Centro', barrio: 'Sol',
    address: 'C. de Espoz y Mina 22', lat: 40.41532, lng: -3.70240,
    genres: ['Comercial'], music: 'Discoteca del centro', days: [], daysComplete: false, priceFrom: null,
    tripadvisor: { rating: 4.0, reviews: 173 }, ticketUrl: 'https://feverup.com/m/257747', status: 'abierta',
  },
  {
    slug: 'thundercat-club', name: 'ThunderCat Club', type: 'Discoteca', zone: 'Centro', barrio: 'Alonso Martínez',
    address: 'C. de Campoamor 11', lat: 40.42520, lng: -3.69560,
    genres: ['Rock'], music: 'Club de rock', days: [], daysComplete: false, priceFrom: 11, priceText: '11 € con copa',
    tripadvisor: { rating: 3.9, reviews: 27 }, status: 'abierta',
  },
  {
    slug: 'sala-el-sol', name: 'Sala El Sol', type: 'Sala', zone: 'Centro', barrio: 'Gran Vía',
    address: 'C. de los Jardines 3', lat: 40.41895, lng: -3.70187,
    genres: ['Indie', 'Rock', 'Pop'], tags: ['Conciertos'], music: 'Sala histórica de la Movida: conciertos y club después',
    days: [], daysComplete: false, priceFrom: null, status: 'abierta',
  },

  // ───────── Malasaña y Tribunal ─────────
  {
    slug: 'tupperware', name: 'Tupperware', type: 'Bar musical', zone: 'Malasaña y Tribunal', barrio: 'Malasaña',
    address: 'C. de la Corredera Alta de San Pablo 26', lat: 40.42520, lng: -3.70390,
    genres: ['Indie', 'Pop', 'Rock'], music: 'Indie y pop-rock de los 60 a los 2010; más bar musical que discoteca',
    days: [], daysComplete: false, priceFrom: 0, priceText: 'Entrada gratis; precios rebajados antes de las 23:00',
    google: { rating: 4.1, reviews: 1199 }, status: 'abierta', tip: 'Cola desde la 1:00.',
  },
  {
    slug: 'maravillas-club', name: 'Maravillas Club', type: 'Discoteca', zone: 'Malasaña y Tribunal', barrio: 'Malasaña',
    address: 'C. de San Vicente Ferrer 33', lat: 40.42620, lng: -3.70420,
    genres: ['Indie', 'Rock'], tags: ['Conciertos'], music: 'Indie, rock y conciertos; pista iluminada estilo disco',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 3.8, reviews: null }, status: 'abierta',
  },
  {
    slug: 'siroco', name: 'Siroco', type: 'Sala', zone: 'Malasaña y Tribunal', barrio: 'Noviciado',
    address: 'C. de San Dimas 3', lat: 40.42691, lng: -3.70774,
    genres: ['Indie', 'Pop', 'Electrónica'], tags: ['Conciertos'], music: 'Conciertos y sesiones de club indie/pop',
    days: [], daysComplete: false, priceFrom: null, status: 'abierta',
  },
  {
    slug: 'cafe-la-palma', name: 'Café La Palma', type: 'Sala', zone: 'Malasaña y Tribunal', barrio: 'Malasaña',
    address: 'C. de la Palma 62', lat: 40.42710, lng: -3.70840,
    genres: ['Indie', 'Pop'], tags: ['Conciertos'], music: 'Bar-sala con conciertos y sesiones de DJ',
    days: [], daysComplete: false, priceFrom: null, status: 'sin-verificar',
  },
  {
    slug: 'sala-but', name: 'Sala But', type: 'Sala', zone: 'Malasaña y Tribunal', barrio: 'Tribunal',
    address: 'C. de Barceló 11', lat: 40.42745, lng: -3.70000,
    genres: ['Electrónica'], tags: ['Conciertos'], music: 'Sala de conciertos y eventos',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 3.9, reviews: 1305 }, status: 'dudosa',
    warning: 'Mismo edificio que el Teatro Barceló (precintado). Acogió eventos en 2026, pero no hay sesiones regulares confirmadas.',
  },

  // ───────── Chueca y Colón ─────────
  {
    slug: 'black-and-white', name: 'Black & White', type: 'Discoteca', zone: 'Chueca y Colón', barrio: 'Chueca',
    address: 'C. de la Libertad 34', lat: 40.42185, lng: -3.69700,
    genres: ['Pop', 'Reggaeton', 'House'], tags: ['LGTBIQ+', 'Show drag'],
    music: 'Pop, reguetón y dance arriba; house abajo (viernes y sábado). Show drag hacia las 2:30',
    days: ['viernes', 'sabado'], daysComplete: false, priceFrom: 10, priceText: '10–20 € con copa (normalmente 12 €)',
    google: { rating: 4.0, reviews: 734 }, status: 'abierta',
  },
  {
    slug: 'delirio-dance-club', name: 'Delirio Dance Club', type: 'Discoteca', zone: 'Chueca y Colón', barrio: 'Chueca',
    address: 'C. de Pelayo 59', lat: 40.42470, lng: -3.69800,
    genres: ['House', 'Pop'], tags: ['LGTBIQ+'], music: 'Pachanga, house y dance',
    days: ALL, daysComplete: true, priceFrom: null,
    google: { rating: 3.8, reviews: 1410 }, status: 'abierta',
  },
  {
    slug: 'gunilla-club', name: 'Gunilla Club', type: 'Discoteca', zone: 'Chueca y Colón', barrio: 'Recoletos',
    address: 'P.º de Recoletos 16', lat: 40.42230, lng: -3.69200,
    genres: ['House', 'Comercial'], tags: ['VIP'], music: 'House comercial y zonas VIP',
    days: ['jueves', 'viernes', 'sabado'], daysComplete: true, priceFrom: null,
    google: { rating: 3.3, reviews: 1375 }, status: 'abierta', warning: 'Puerta selectiva.',
  },
  {
    slug: 'bling-bling', name: 'Bling Bling', type: 'Discoteca', zone: 'Chueca y Colón', barrio: 'Colón',
    address: 'C. de Génova 28', lat: 40.42640, lng: -3.69330,
    genres: ['Comercial', 'Hip-hop / R&B'], music: 'Comercial', age: '+25 los sábados (anunciado)',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 3.3, reviews: 1127 }, status: 'dudosa',
    warning: 'Time Out y otras guías lo marcan como cerrado, pero aún hay webs vendiendo entradas.',
  },

  // ───────── Chamberí ─────────
  {
    slug: 'la-pocha', name: 'La Pocha', type: 'Sala de fiestas', zone: 'Chamberí', barrio: 'Ríos Rosas',
    address: 'C. de Ponzano 95', lat: 40.44290, lng: -3.70210,
    genres: ['Comercial', 'Pop'], tags: ['Tardeo', 'Despedidas'], music: 'Tardeo, sala de fiestas y despedidas',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 4.6, reviews: 5989, note: 'Dato de 2024' }, status: 'abierta',
  },
  {
    slug: 'chango-club', name: 'Changó Club', type: 'Discoteca', zone: 'Chamberí', barrio: 'Almagro',
    address: 'C. de Covarrubias 42', lat: 40.43090, lng: -3.69590,
    genres: ['Comercial', 'Reggaeton', 'House'], music: 'Comercial, hits, reguetón y house',
    days: ['jueves'], daysComplete: false, hours: 'Jueves 23:59–05:30', priceFrom: null, priceText: 'Entradas en Fourvenues', age: '+18',
    google: { rating: 3.9, reviews: 1513 }, tripadvisor: { rating: 1.6, reviews: 39 }, status: 'abierta',
  },
  {
    slug: 'mymo-madrid', name: 'MYMO Madrid', type: 'Discoteca', zone: 'Chamberí', barrio: 'Almagro',
    address: 'C. de Miguel Ángel 3', lat: 40.43320, lng: -3.69270,
    genres: ['Comercial'], music: 'Comercial; en el antiguo Vanity Club',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 3.3, reviews: 565 }, status: 'abierta',
  },

  // ───────── Salamanca y Retiro ─────────
  {
    slug: 'gabana-music-club', name: 'Gabana Music Club', type: 'Discoteca', zone: 'Salamanca y Retiro', barrio: 'Castellana',
    address: 'C. de María de Molina 39', lat: 40.43890, lng: -3.68280,
    genres: ['Comercial', 'House', 'Electrónica'], tags: ['Premium'], music: 'Hits internacionales, house y electrónica comercial',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 4.0, reviews: 1433 }, status: 'abierta', warning: 'Puerta y dress code estrictos.',
  },
  {
    slug: 'florida-park-pompa', name: 'Florida Park / POMPÄ Club', type: 'Discoteca', zone: 'Salamanca y Retiro', barrio: 'Retiro',
    address: 'P.º de Panamá 1 (Parque del Retiro)', lat: 40.41480, lng: -3.67760,
    genres: ['Comercial', 'Pop', 'Indie'], tags: ['Tardeo'], music: 'Comercial y pop; tardeo indie los sábados (POMPÄ)',
    days: ['sabado'], daysComplete: false, priceFrom: null,
    google: { rating: 3.9, reviews: 11576, note: 'Nota de todo el recinto' }, tripadvisor: { rating: 3.9, reviews: 1521 }, status: 'abierta',
  },
  {
    slug: 'istar', name: 'Ištar', type: 'Discoteca', zone: 'Salamanca y Retiro', barrio: 'Milla de Oro',
    address: 'C. de Serrano 41', lat: 40.42640, lng: -3.68730,
    genres: ['House', 'Electrónica'], tags: ['Premium'], music: 'Afro house, house y electrónica; club exclusivo',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 3.5, reviews: 994, note: 'Otra fuente: 2,8 (604)' }, status: 'abierta', warning: 'Puerta exigente.',
  },
  {
    slug: 'goya-social-club', name: 'Goya Social Club', type: 'Discoteca', zone: 'Salamanca y Retiro', barrio: 'Goya',
    address: 'C. de Goya 43', lat: 40.42455, lng: -3.67820,
    genres: ['House', 'Electrónica'], music: 'Deep house, nu-disco y tech house; 400 de aforo',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 3.5, reviews: 399 }, tripadvisor: { rating: 3.0, reviews: 27 }, status: 'abierta',
  },
  {
    slug: 'vandido', name: 'Vandido', type: 'Discoteca', zone: 'Salamanca y Retiro', barrio: 'Goya',
    address: 'C. de Goya 79', lat: 40.42460, lng: -3.67300,
    genres: ['Comercial', 'Años 80-90'], music: 'Comercial con estética de los 80',
    days: ['jueves', 'viernes', 'sabado'], daysComplete: false, priceFrom: null,
    google: { rating: 2.9, reviews: 1142, note: 'Entre 2,8 y 2,9 según fuente' }, status: 'abierta',
    warning: 'Muchas quejas por la selección en la puerta y el dress code.',
  },
  {
    slug: 'rubicon', name: 'Rubicon', type: 'Discoteca', zone: 'Salamanca y Retiro', barrio: 'Recoletos',
    address: 'C. del Cid 7', lat: 40.42420, lng: -3.69050,
    genres: ['Reggaeton', 'House', 'Comercial'], music: 'Reguetón, house y comercial',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 2.4, reviews: 1000, note: 'Entre 2,3 y 2,4 según fuente' }, status: 'abierta', warning: 'Calidad-precio criticada.',
  },

  // ───────── Tetuán y Chamartín ─────────
  {
    slug: 'gayarre', name: 'Gayarre', type: 'Discoteca', zone: 'Tetuán y Chamartín', barrio: 'Chamartín',
    address: 'Chamartín, Madrid', lat: null, lng: null,
    genres: ['Comercial', 'Años 80-90'], tags: ['Público 40-60'], music: 'Música actual para público de 40 a 60 años',
    days: [], daysComplete: false, priceFrom: 11, priceText: '11–14 €; copas a 10 €',
    google: { rating: 3.7, reviews: 1552 }, tripadvisor: { rating: 2.7, reviews: 49 }, status: 'abierta',
    warning: 'Público adulto (40–60 años): no es un sitio para gente joven.',
  },
  {
    slug: 'oh-my-club', name: 'Oh My Club', type: 'Discoteca', zone: 'Tetuán y Chamartín', barrio: 'Azca',
    address: 'C. de Rosario Pino 14', lat: 40.46290, lng: -3.69280,
    genres: ['Comercial'], tags: ['Restaurante'], music: 'Club con "jardín invertido" y cocina',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 3.5, reviews: 2251 }, status: 'abierta',
  },
  {
    slug: 'club-graf', name: 'Club Graf', type: 'Discoteca', zone: 'Tetuán y Chamartín',
    address: 'Madrid', lat: null, lng: null,
    genres: ['Comercial'], tags: ['Tardeo', 'Terraza'], music: 'Tardeo y terraza',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 3.0, reviews: 961 }, status: 'abierta',
  },
  {
    slug: 'tiffanys-the-club', name: "Tiffany's The Club", type: 'Discoteca', zone: 'Tetuán y Chamartín', barrio: 'Chamartín',
    address: 'Av. del Dr. Arce 10', lat: 40.44560, lng: -3.68180,
    genres: ['Comercial'], tags: ['Cachimbas'], music: 'Cachimbas y DJs',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 2.9, reviews: 1989, note: 'Dato de 2024' }, status: 'abierta',
  },
  {
    slug: 'panda-club', name: 'Panda Club', type: 'Discoteca', zone: 'Tetuán y Chamartín', barrio: 'Cuatro Caminos',
    address: 'C. de Hernani 75', lat: 40.45190, lng: -3.70100,
    genres: ['Reggaeton', 'Techno', 'Electrónica'], music: 'De reguetón a techno house y electrónica comercial',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 2.7, reviews: 1858 }, status: 'abierta', tip: 'Abre en Nochevieja 2026.',
  },
  {
    slug: 'moby-dick-club', name: 'Moby Dick Club', type: 'Sala', zone: 'Tetuán y Chamartín', barrio: 'Cuzco',
    address: 'Av. de Brasil 5', lat: 40.45150, lng: -3.69350,
    genres: ['Rock', 'Indie'], tags: ['Conciertos'], music: 'Sala de conciertos con sesiones de club',
    days: [], daysComplete: false, priceFrom: null, status: 'sin-verificar',
  },

  // ───────── Moncloa y Argüelles ─────────
  {
    slug: 'unas-chung-lee', name: 'Uñas Chung Lee', type: 'Discoteca', zone: 'Moncloa y Argüelles', barrio: 'Moncloa',
    address: 'C. de Hilarión Eslava 38', lat: 40.43350, lng: -3.71560,
    genres: ['Años 80-90', 'Comercial'], tags: ['Universitario'], music: 'Música de los 80 y 90 en una "trastienda" asiática; de los creadores de Medias Puri',
    days: ['viernes', 'sabado'], daysComplete: true, hours: '23:30–05:30',
    priceFrom: 18, priceText: 'Desde 18 € con copa; reservados de 160 a 220 €', age: '+18',
    google: { rating: 3.7, reviews: 1979 }, status: 'abierta',
  },
  {
    slug: 'copernico-the-club', name: 'Copérnico The Club', type: 'Discoteca', zone: 'Moncloa y Argüelles', barrio: 'Moncloa',
    address: 'C. de Fernández de los Ríos 67', lat: 40.43360, lng: -3.71480,
    genres: ['Reggaeton', 'Techno', 'Comercial'], tags: ['Universitario'], music: 'Variada: reguetón, techno y clásicos',
    days: [], daysComplete: false, hours: '00:00–06:00', priceFrom: 20, priceText: 'Unos 20 €', age: '+18',
    google: { rating: 3.7, reviews: 2941 }, status: 'abierta',
  },
  {
    slug: 'fitz-club', name: 'Fitz Club', type: 'Discoteca', zone: 'Moncloa y Argüelles', barrio: 'Plaza de España',
    address: 'C. de la Princesa 1', lat: 40.42410, lng: -3.71180,
    genres: ['Comercial', 'Reggaeton', 'Electrónica'], music: 'Comercial, reguetón y electrónica; estética Gatsby',
    days: [], daysComplete: false, priceFrom: null, age: '+18 a +25 según la fiesta',
    google: { rating: 3.1, reviews: 1140 }, status: 'abierta', warning: 'Dress code muy exigente.',
  },
  {
    slug: 'sala-cats', name: 'Sala Cats', type: 'Discoteca', zone: 'Moncloa y Argüelles', barrio: 'Ciudad Universitaria',
    address: 'C. de Julián Romea 4', lat: 40.44380, lng: -3.71420,
    genres: ['Comercial', 'Reggaeton'], tags: ['Universitario'], music: 'Universitaria y comercial',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 3.0, reviews: 3400 }, status: 'abierta', tip: 'Sesiones confirmadas en diciembre de 2026.',
  },
  {
    slug: 'the-host-club', name: 'The Host Club', type: 'Discoteca', zone: 'Moncloa y Argüelles', barrio: 'Argüelles',
    address: 'Argüelles, Madrid', lat: null, lng: null,
    genres: ['Latino', 'Salsa', 'Bachata'], music: 'Salsa y bachata',
    days: [], daysComplete: false, priceFrom: null,
    tripadvisor: { rating: 3.5, reviews: 22 }, status: 'abierta',
  },

  // ───────── Ciudad Lineal ─────────
  {
    slug: 'discoteca-new-one', name: 'Discoteca New One', type: 'Discoteca', zone: 'Ciudad Lineal',
    address: 'C. de Hermanos García Noblejas 11', lat: 40.43180, lng: -3.64300,
    genres: ['Latino', 'Reggaeton'], music: 'Latina y pachanga',
    days: [], daysComplete: false, priceFrom: null,
    google: { rating: 3.4, reviews: 299 }, status: 'abierta',
  },

  // ───────── Afueras ─────────
  {
    slug: 'fabrik', name: 'Fabrik', type: 'Discoteca', zone: 'Afueras', barrio: 'Humanes de Madrid',
    address: 'Av. de la Industria 82, Humanes de Madrid', lat: 40.26546, lng: -3.84049,
    genres: ['Techno', 'Electrónica'], tags: ['Macroclub', 'Terraza'], music: 'Techno, trance y electrónica de gran formato; varias salas y terraza',
    days: [], daysComplete: false, priceFrom: 20, priceText: 'Unos 20–30 €',
    google: { rating: 4.4, reviews: 12363 }, status: 'abierta',
    tip: 'A unos 25 km del centro: necesitas coche o taxi. En TripAdvisor las opiniones están muy divididas.',
  },

  // ───────── Salas añadidas por sus fiestas a la venta (dic. 2026) ─────────
  {
    slug: 'sala-morocco', name: 'Sala Morocco', type: 'Discoteca', zone: 'Malasaña y Tribunal', barrio: 'Noviciado',
    address: 'C. del Marqués de Leganés 7', lat: 40.42209, lng: -3.70735,
    genres: ['Latino', 'Comercial', 'Años 80-90'], music: 'Sala histórica de la Movida con fiestas temáticas y latinas',
    days: [], daysComplete: false, priceFrom: 13, status: 'abierta',
  },
  {
    slug: 'sala-la-riviera', name: 'Sala La Riviera', type: 'Sala', zone: 'Centro', barrio: 'Madrid Río',
    address: 'P.º Bajo de la Virgen del Puerto s/n', lat: 40.41300, lng: -3.72215,
    genres: ['Electrónica', 'Rock', 'Pop'], tags: ['Conciertos'], music: 'Gran sala de conciertos junto al Manzanares con fiestas y sesiones de club',
    days: [], daysComplete: false, priceFrom: null, status: 'abierta',
  },
  {
    slug: 'areia', name: 'Areia Club', type: 'Discoteca', zone: 'Chueca y Colón', barrio: 'Chueca',
    address: 'C. de Hortaleza 92', lat: 40.42452, lng: -3.69807,
    genres: ['House', 'Comercial'], tags: ['Chill out'], music: 'Chill out de día y club de noche, con ambiente internacional',
    days: [], daysComplete: false, priceFrom: null, status: 'abierta',
  },
  {
    slug: 'ella-sky-bar', name: 'Ella Sky Bar', type: 'Bar musical', zone: 'Centro', barrio: 'Gran Vía',
    address: 'Gran Vía 42, planta 10', lat: 40.42058, lng: -3.70518,
    genres: ['Comercial'], tags: ['Azotea', 'Vistas'], music: 'Azotea con DJ y vistas a la Gran Vía',
    days: [], daysComplete: false, priceFrom: null, status: 'abierta',
  },
  {
    slug: 'sala-strong', name: 'Sala Strong', type: 'Discoteca', zone: 'Centro', barrio: 'Callao',
    address: 'C. de los Trujillos 7', lat: 40.41880, lng: -3.70747,
    genres: ['House', 'Techno'], tags: ['LGTBIQ+'], music: 'Club del centro con fiestas queer de house y techno',
    days: [], daysComplete: false, priceFrom: null, status: 'abierta',
  },
];

/** Locales cerrados: se muestran solo en /cerradas/ (búsquedas tipo "¿está cerrado Opium?") */
export const CLOSED = [
  { name: 'Opium Madrid', address: 'C. de José Abascal 56 (Chamberí)', when: 'Julio de 2026', detail: 'El local pasa a llamarse "Momento Madrid". Según ESdiario (29/07/2026), con una deuda de más de un millón de euros.' },
  { name: 'Fortuny Home Club', address: 'Chamberí', when: '16 de marzo de 2026', detail: 'Cierre definitivo tras el embargo y la subasta del palacete (El Español, 18/03/2026).' },
  { name: 'Teatro Barceló', address: 'C. de Barceló 11 (Tribunal)', when: '27 de noviembre de 2025', detail: 'Precintado un año por exceso de aforo. El edificio está en venta o alquiler.' },
  { name: 'Gruta77', address: 'Carabanchel', when: 'Diciembre de 2026', detail: 'Sala de conciertos que cierra tras 26 años y más de 5.100 eventos (Madridiario).' },
];

export const ZONE_ORDER = ['Centro', 'Malasaña y Tribunal', 'Chueca y Colón', 'Chamberí', 'Salamanca y Retiro', 'Tetuán y Chamartín', 'Moncloa y Argüelles', 'Ciudad Lineal', 'Afueras'];
export const ZONES = ZONE_ORDER.filter((z) => CLUBS.some((c) => c.zone === z));
export const GENRES = [...new Set(CLUBS.flatMap((c) => c.genres))].sort((a, b) => a.localeCompare(b, 'es'));

export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** Nota principal para ordenar: Google si existe, si no TripAdvisor */
export const mainRating = (c: Club) => c.google?.rating ?? c.tripadvisor?.rating ?? 0;

export const opensOn = (c: Club, day: string) => c.days.includes(day as DayKey);
/** Puede abrir ese día pero no está confirmado */
export const maybeOn = (c: Club, day: string) => !c.daysComplete && !opensOn(c, day);

export const fmt = (n: number) => n.toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const fmtInt = (n: number) => n.toLocaleString('es-ES', { useGrouping: 'always' } as Intl.NumberFormatOptions);
