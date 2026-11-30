// Configuración general del sitio. Edita aquí nombre, AdSense y afiliados.
export const SITE = {
  name: 'NocheMadrid',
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
