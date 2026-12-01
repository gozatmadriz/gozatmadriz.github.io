// Configuración general del sitio. Edita aquí nombre, AdSense y afiliados.
export const SITE = {
  name: 'GozaTmadriz',
  tagline: 'Fiestas y discotecas en Madrid, día a día',
  description:
    'Encuentra qué discotecas y fiestas abren hoy en Madrid. Filtra por día, zona, estilo de música, precio y valoración.',
  // ID de editor de Google AdSense (ca-pub-XXXXXXXXXXXXXXXX). Vacío = se muestran huecos de prueba.
  adsenseClient: '',
  // IDs de bloques de anuncio (data-ad-slot) que crees en AdSense
  adSlots: {
    top: '',
    inFeed: '',
    sidebar: '',
  },
  contactEmail: 'contacto@tudominio.es',
};

export const DAYS = [
  { key: 'lunes', label: 'Lunes' },
  { key: 'martes', label: 'Martes' },
  { key: 'miercoles', label: 'Miércoles' },
  { key: 'jueves', label: 'Jueves' },
  { key: 'viernes', label: 'Viernes' },
  { key: 'sabado', label: 'Sábado' },
  { key: 'domingo', label: 'Domingo' },
] as const;

export type DayKey = (typeof DAYS)[number]['key'];

export const dayLabel = (k: string) => DAYS.find((d) => d.key === k)?.label ?? k;

// Mapa base: teselas de OpenStreetMap oscurecidas con CSS (clase .nm-dark en Base.astro).
// La política de OSM permite uso moderado; con mucho tráfico, cambia a un proveedor
// con clave (Stadia Maps "alidade_smooth_dark", MapTiler "dataviz-dark"…) y pon dark: false.
export const MAP_TILES = {
  url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  dark: true,
};
