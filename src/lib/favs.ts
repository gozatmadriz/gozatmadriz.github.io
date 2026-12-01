// Favoritos guardados en el navegador del usuario (sin cuentas ni registro)
const KEY = 'nm:favs';
const SEEN = 'nm:seen';

function read(key: string): string[] {
  try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
}
function write(key: string, v: string[]) {
  try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* modo privado: se pierde al cerrar */ }
}

export const getFavs = () => read(KEY);
export const isFav = (slug: string) => getFavs().includes(slug);
export function toggleFav(slug: string) {
  const favs = getFavs();
  const on = !favs.includes(slug);
  write(KEY, on ? [...favs, slug] : favs.filter((s) => s !== slug));
  document.dispatchEvent(new CustomEvent('nm:favs'));
  return on;
}

export const getSeen = () => read(SEEN);
export function markSeen(ids: string[]) {
  write(SEEN, [...new Set([...getSeen(), ...ids])].slice(-500));
  document.dispatchEvent(new CustomEvent('nm:seen'));
}

/** Fecha de "esta noche" en Madrid (antes de las 7:00 cuenta como la noche anterior) */
export function madridNightDate() {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Madrid' }));
  if (now.getHours() < 7) now.setDate(now.getDate() - 1);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export type MiniEvent = { id: string; club: string; clubName: string; title: string; date: string; start?: string; ticketUrl?: string; infoUrl?: string; special: boolean };

let cache: Promise<MiniEvent[]> | null = null;
export function loadEvents() {
  cache ??= fetch(`${BASE}eventos.json`).then((r) => r.json()).catch(() => []);
  return cache;
}

/** Engancha todos los botones ★ de la página ([data-fav="slug"]) */
export function wireFavButtons(root: ParentNode = document) {
  const paint = () => root.querySelectorAll<HTMLButtonElement>('[data-fav]').forEach((b) => {
    const on = isFav(b.dataset.fav!);
    b.setAttribute('aria-pressed', String(on));
    b.title = on ? 'Quitar de favoritas' : 'Guardar en favoritas';
    const label = b.querySelector('.fav-label');
    if (label) label.textContent = on ? 'Guardada' : 'Guardar';
  });
  root.querySelectorAll<HTMLButtonElement>('[data-fav]').forEach((b) => {
    if (b.dataset.wired) return;
    b.dataset.wired = '1';
    b.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); toggleFav(b.dataset.fav!); });
  });
  if (!listening) { listening = true; document.addEventListener('nm:favs', () => painters.forEach((p) => p())); }
  painters.push(paint);
  paint();
}
let listening = false;
const painters: (() => void)[] = [];
