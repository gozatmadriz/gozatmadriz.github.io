// Inicialización de Leaflet con la estética de la web (solo navegador)
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MAP_TILES } from '../data/site';

// Ruta base de la web ("/" en producción, "/gozatmadriz/" en la vista previa)
const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export type MapClub = {
  slug: string; name: string; zone: string; barrio?: string; lat: number; lng: number;
  rating: number | null; src: string; genres: string[]; days: string[]; complete: boolean; price: number | null;
};

export function createMap(el: HTMLElement, center: [number, number] = [40.4205, -3.7025], zoom = 13) {
  const map = L.map(el, { zoomControl: true, scrollWheelZoom: true, attributionControl: true }).setView(center, zoom);
  L.tileLayer(MAP_TILES.url, { attribution: MAP_TILES.attribution, maxZoom: 19, className: MAP_TILES.dark ? 'nm-dark' : '' }).addTo(map);
  return map;
}

export const pinIcon = (active = true, label = '') =>
  L.divIcon({
    className: '',
    html: `<div class="nm-pin ${active ? '' : 'off'}">${label}</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -14],
  });

export const meIcon = () => L.divIcon({ className: '', html: '<div class="nm-me"></div>', iconSize: [20, 20], iconAnchor: [10, 10] });

const esc = (s: string) => s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]!);

export function popupHtml(c: MapClub, dist?: string) {
  const rating = c.rating ? `<span class="nm-star">★ ${c.rating.toLocaleString('es-ES', { minimumFractionDigits: 1 })}</span> <small>${c.src}</small>` : '<small>Sin valoraciones</small>';
  return `<div class="nm-pop">
    <div class="nm-pop-zone">${esc(c.barrio ?? c.zone)}${dist ? ` · ${dist}` : ''}</div>
    <strong>${esc(c.name)}</strong>
    <div>${rating}</div>
    <div class="nm-pop-genres">${c.genres.map(esc).join(' · ')}</div>
    <a href="${BASE}discoteca/${c.slug}/">Ver ficha →</a>
  </div>`;
}

export { L };
