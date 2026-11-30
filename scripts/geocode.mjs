// Refina las coordenadas de cada local con OpenStreetMap (Nominatim).
// Uso: npm run geocode   → imprime las coordenadas encontradas para que las revises
// y las copies a src/data/clubs.ts. Respeta el límite de 1 petición por segundo.
import { readFile } from 'node:fs/promises';

const src = await readFile(new URL('../src/data/clubs.ts', import.meta.url), 'utf8');
const re = /slug: '([^']+)'[\s\S]*?address: '([^']+)', lat: ([\d.-]+|null), lng: ([\d.-]+|null)/g;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

for (const [, slug, address, lat, lng] of src.matchAll(re)) {
  const q = address.includes('Madrid') ? address : `${address}, Madrid`;
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=es&q=${encodeURIComponent(q)}`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'nightlife-directory-geocoder/1.0' } });
    const [hit] = await res.json();
    if (!hit) { console.log(`✗ ${slug}: sin resultado para "${q}"`); }
    else {
      const nl = (+hit.lat).toFixed(5), ng = (+hit.lon).toFixed(5);
      const moved = lat !== 'null' ? Math.round(Math.hypot((nl - lat) * 111000, (ng - lng) * 85000)) : '—';
      console.log(`✓ ${slug.padEnd(24)} lat: ${nl}, lng: ${ng}   (antes ${lat}, ${lng}; Δ ${moved} m)`);
    }
  } catch (e) { console.log(`✗ ${slug}: ${e.message}`); }
  await sleep(1100);
}
