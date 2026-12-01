/**
 * ROBOT DE FIESTAS — se ejecuta solo en GitHub Actions dos veces al día.
 *
 * 1. Lee las categorías de fiesta de Fever en Madrid y descubre eventos nuevos.
 * 2. Abre cada evento y comprueba que hay ENTRADAS A LA VENTA, fecha futura y
 *    que se celebra en una de nuestras salas (src/data/clubs.ts).
 * 3. Actualiza src/data/events-auto.json: añade las nuevas, quita las agotadas
 *    o pasadas y conserva los títulos/descripciones mejorados a mano.
 * 4. Si algo va mal (Fever caído, cambio de diseño…) NO toca nada.
 *
 * Uso local:  npx tsx scripts/update-events.ts [--dry-run]
 */
import { execFile } from 'node:child_process';
import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { promisify } from 'node:util';
import { CLUBS, type Club } from '../src/data/clubs';
import { SPECIAL_TAGS, type PartyEvent } from '../src/data/events';

const run = promisify(execFile);
const DRY = process.argv.includes('--dry-run');
const UA = 'NocheMadridBot/1.0 (+https://heector2.github.io/gozatmadriz/)';
const AUTO_FILE = new URL('../src/data/events-auto.json', import.meta.url);
const MAX_PAGES = 220; // tope de fichas por ejecución (≈4 min a 1 por segundo)

/** Páginas de Fever donde aparecen fiestas de Madrid */
const LISTINGS = [
  'es/madrid/discotecas', 'es/madrid/nochevieja', 'es/madrid/a%C3%B1o-nuevo', 'es/madrid/navidad',
  'es/madrid/halloween', 'es/madrid/san-valentin', 'es/madrid/orgullo', 'madrid/fabrik',
];

/** Fichas de Fever que son entradas genéricas de un local (no una fiesta concreta) */
const IGNORE_MIDS = new Set(['121772', '143988', '257747', '257640', '256114', '665180', '845798']);
/** Planes que no son fiestas aunque ocurran en una sala */
const NOT_A_PARTY = /candlelight|tributo|jazz room|monólogo|comedia|stand.?up|cata |brunch|buffet|men[uú] de|cena |taller|visita|curso|tarjeta regalo|pub ?crawl|tour de bares|sin esperas|karaoke night|bingo|museo|tesoro|b[uú]squeda|skywalk|parque|inmersiv|exposici[oó]n|escape|experiencia de tv|concierto de a[nñ]o nuevo/i;

/** Nombres con los que Fever llama a nuestras salas → slug */
const ALIASES: Record<string, string> = {
  'sala siroco': 'siroco', 'el sol': 'sala-el-sol', 'sala el sol': 'sala-el-sol',
  'commo cocktail bar': 'commo', 'areia chill out': 'areia', 'areia club': 'areia', strong: 'sala-strong',
  'sala strong': 'sala-strong', 'ella sky bar madrid': 'ella-sky-bar', 'teatro eslava': 'joy-eslava',
  'joy eslava': 'joy-eslava', 'florida park': 'florida-park-pompa', 'pompa club': 'florida-park-pompa',
  'shoko': 'shoko-madrid', 'shoko madrid': 'shoko-madrid', 'sala cats': 'sala-cats', 'la riviera': 'sala-la-riviera',
  'sala la riviera': 'sala-la-riviera', 'medias puri': 'medias-puri', 'mondo disko': 'mondo-disko', 'sala coco': 'mondo-disko',
};

// ───────────────────────── utilidades ─────────────────────────
type Stats = { pages: number; failed: number };
const stats: Stats = { pages: 0, failed: 0 };
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const slugify = (s: string) => norm(s).replace(/ /g, '-').slice(0, 60).replace(/-$/, '');
const todayMadrid = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' });
const addDays = (d: string, n: number) => { const x = new Date(`${d}T12:00:00Z`); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
function km(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  return 2 * R * Math.asin(Math.sqrt(Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2));
}

/** Descarga con curl (respeta proxies y certificados del sistema). null si falla. */
async function get(url: string): Promise<{ status: number; body: string } | null> {
  stats.pages++;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const { stdout } = await run('curl', ['-s', '-L', '-m', '30', '-A', UA, '-H', 'Accept-Language: es-ES,es;q=0.9', '-w', '\n%{http_code}', url], { maxBuffer: 20 * 1024 * 1024 });
      const i = stdout.lastIndexOf('\n');
      const status = Number(stdout.slice(i + 1));
      if (status >= 500 || status === 429 || status === 0) { await sleep(3000); continue; }
      return { status, body: stdout.slice(0, i) };
    } catch { await sleep(3000); }
  }
  stats.failed++;
  return null;
}

// ───────────────────────── lectura de una ficha ─────────────────────────
const MONTHS: Record<string, number> = { enero: 1, febrero: 2, marzo: 3, abril: 4, mayo: 5, junio: 6, julio: 7, agosto: 8, septiembre: 9, setiembre: 9, octubre: 10, noviembre: 11, diciembre: 12 };

type Parsed = {
  mid: string; name: string; venue: string; lat?: number; lng?: number; inStock: boolean; price: number | null;
  date?: string; start?: string; end?: string; age?: string; desc: string;
};

function parseDateText(desc: string, today: string): { date?: string; start?: string; end?: string; nightOf: boolean } {
  const fecha = desc.match(/Fechas?(?: y hora)?\s*:\s*([^📍👤⏰🕐🕒🕛⏱👉❓🎟]{0,140})/u)?.[1] ?? '';
  let date: string | undefined;
  const nightOf = /noche del/i.test(fecha);
  const m = fecha.match(/(\d{1,2})\s+de\s+([a-zé]+)(?:[,\s]+(?:de\s+)?(\d{4}))?/i);
  if (m && MONTHS[m[2].toLowerCase()]) {
    const mo = MONTHS[m[2].toLowerCase()];
    let y = m[3] ? +m[3] : +today.slice(0, 4);
    let d = `${y}-${String(mo).padStart(2, '0')}-${String(+m[1]).padStart(2, '0')}`;
    if (!m[3] && d < addDays(today, -60)) { y++; d = `${y}-${d.slice(5)}`; } // "6 de enero" sin año → el próximo
    date = d;
  } else if (/nochevieja\s*(\d{4})?/i.test(fecha)) {
    const y = fecha.match(/nochevieja\s*(\d{4})/i)?.[1] ?? today.slice(0, 4);
    date = `${y}-12-31`;
  }
  const horaTxt = desc.match(/(?:Hora(?:rio)?|empieza a la)\s*:?\s*([^📍👤📅⏱]{0,60})/iu)?.[1] ?? '';
  const times = [...horaTxt.matchAll(/(\d{1,2})[:.h](\d{2})/g)].map((t) => `${t[1].padStart(2, '0')}:${t[2]}`);
  let start = times[0];
  let end = times[1];
  if (!start) { const am = horaTxt.match(/(\d{1,2})\s*(?::00)?\s*AM/i); if (am) start = `${am[1].padStart(2, '0')}:00`; }
  if (start && !end) {
    const dur = desc.match(/Duraci[oó]n\s*:\s*(\d+)\s*h(?:oras?)?(?:\s*y\s*(\d+)\s*min)?/i);
    if (dur) {
      const mins = +start.slice(0, 2) * 60 + +start.slice(3) + +dur[1] * 60 + (dur[2] ? +dur[2] : 0);
      end = `${String(Math.floor(mins / 60) % 24).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
    }
  }
  return { date, start, end, nightOf };
}

function parsePage(mid: string, html: string, today: string): Parsed | null {
  const blocks = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap((m) => { try { const d = JSON.parse(m[1]); return Array.isArray(d) ? d : [d]; } catch { return []; } });
  const ev = blocks.find((b) => b['@type'] === 'Event');
  const pr = blocks.find((b) => b['@type'] === 'Product');
  const x = ev ?? pr;
  if (!x) return null;
  const offers: any[] = [].concat(x.offers ?? []);
  const inStockOffers = offers.filter((o) => /InStock/.test(String(o.availability ?? '')));
  const prices = inStockOffers.map((o) => o.price).filter((p) => typeof p === 'number' && p > 0);
  const loc = x.location ?? offers[0]?.areaServed ?? {};
  const desc = String(x.description ?? '');
  const parsed: Parsed = {
    mid, name: String(x.name ?? '').trim(), venue: String(loc.name ?? '').trim(),
    lat: loc.geo?.latitude, lng: loc.geo?.longitude, inStock: inStockOffers.length > 0,
    price: prices.length ? Math.round(Math.min(...prices)) : null, desc,
  };
  const age = desc.match(/mayores de (\d{2})|\+(\d{2})\b/i);
  if (age) parsed.age = `+${age[1] ?? age[2]}`;
  const txt = parseDateText(desc, today);
  if (ev?.startDate) {
    const s = String(ev.startDate);
    parsed.date = s.slice(0, 10); parsed.start = s.slice(11, 16) || undefined;
    if (ev.endDate) parsed.end = String(ev.endDate).slice(11, 16) || undefined;
    if (txt.start && txt.end) { parsed.end = txt.end; } // el texto suele traer la hora real de cierre
  } else {
    parsed.date = txt.date; parsed.start = txt.start; parsed.end = txt.end;
  }
  // Noche que empieza tras la medianoche → la apuntamos en el día en que empieza la noche
  if (parsed.date && parsed.start && parsed.start < '08:00' && !txt.nightOf) parsed.date = addDays(parsed.date, -1);
  return parsed;
}

// ───────────────────────── emparejar con nuestras salas ─────────────────────────
const STOP = new Set(['sala', 'discoteca', 'club', 'teatro', 'the', 'madrid', 'de', 'la', 'el', 'by', 'disco', 'bar', 'cocktail']);
const tokens = (s: string) => norm(s).split(' ').filter((t) => t.length > 3 && !STOP.has(t));

function matchClub(p: Parsed): Club | null {
  const v = norm(p.venue);
  if (!v) return null;
  if (ALIASES[v]) return CLUBS.find((c) => c.slug === ALIASES[v]) ?? null;
  const exact = CLUBS.find((c) => norm(c.name) === v || norm(c.name.replace(/\(.*?\)/, '')) === v);
  if (exact) return exact;
  const vt = tokens(p.venue);
  const byName = CLUBS.filter((c) => tokens(c.name).some((t) => vt.includes(t)));
  if (byName.length === 1) return byName[0];
  if (p.lat && p.lng) {
    const near = CLUBS.filter((c) => c.lat !== null && c.lng !== null)
      .map((c) => ({ c, d: km({ lat: p.lat!, lng: p.lng! }, { lat: c.lat!, lng: c.lng! }) }))
      .sort((a, b) => a.d - b.d)[0];
    if (near && near.d < 0.15 && byName.includes(near.c)) return near.c;
  }
  return null;
}

// ───────────────────────── etiquetas y títulos ─────────────────────────
const TAG_RULES: [RegExp, string][] = [
  [/nochevieja|fin de a[nñ]o|new year'?s eve/i, 'Nochevieja'], [/a[nñ]o nuevo|nyd|new year'?s day/i, 'Año Nuevo'],
  [/navidad|christmas|nochebuena|xmas/i, 'Navidad'], [/halloween/i, 'Halloween'], [/carnaval/i, 'Carnaval'],
  [/san valent[ií]n/i, 'San Valentín'], [/orgullo|pride/i, 'Orgullo'], [/aniversario|anniversary/i, 'Aniversario'],
  [/tardeo/i, 'Tardeo'], [/remember|ruta del bacalao/i, 'Remember'], [/hard ?core|uptempo/i, 'Hardcore'], [/hardstyle/i, 'Hardstyle'],
  [/techno/i, 'Techno'], [/\bhouse\b/i, 'House'], [/reggaet[oó]n|perreo|urbano/i, 'Reggaeton'], [/latin|salsa|bachata|rumba|cumbia/i, 'Latino'],
  [/indie/i, 'Indie'], [/\bafro/i, 'Afro'], [/\b(80|90|2000)'?s?\b|ochenter|noventer/i, 'Años 80-90'], [/drum ?(&|and|n) ?bass|dnb/i, 'Drum & Bass'],
  [/queer|lgtb|drag|fetish|fet!sh/i, 'LGTBIQ+'], [/barra libre/i, 'Barra libre'],
];
const SPECIAL_WORDS = new Set(['Nochevieja', 'Año Nuevo', 'Navidad', 'Halloween', 'Carnaval', 'San Valentín', 'Orgullo', 'Aniversario']);

function inferTags(p: Parsed, club: Club) {
  const text = `${p.name} ${p.desc.slice(0, 500)}`;
  const tags = [...new Set(TAG_RULES.filter(([re]) => re.test(text)).map(([, t]) => t))];
  if (tags.length === 0) tags.push(...club.genres.slice(0, 2));
  if (tags.some((t) => SPECIAL_WORDS.has(t))) tags.unshift('Especial');
  return tags.filter((t) => t !== 'Especial' || SPECIAL_TAGS.includes('Especial')).slice(0, 5);
}

function cleanTitle(name: string, club: Club, venue: string) {
  let t = name.replace(/\s*[-–|]\s*(entradas?|tickets?).*$/i, '');
  for (const v of [venue, club.name, club.name.replace(/\s*\(.*?\)/, '')].filter(Boolean)) {
    t = t.replace(new RegExp(`\\s+(en|at|@|in)\\s+${v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'i'), '');
  }
  t = t.replace(/\s+(en|at)\s+(FABRIK|Teatro Kapital)\s*$/i, '').trim();
  // "… en Berlín Club Madrid" → quita la coletilla si nombra la sala
  const tail = t.match(/^(.*\S)\s+(?:en|at)\s+([^·]+)$/i);
  const clubTok = new Set([...tokens(club.name), ...tokens(venue)]);
  if (tail && tokens(tail[2]).some((w) => clubTok.has(w) || w.startsWith('berl'))) t = tail[1];
  t = t.replace(/\s{2,}/g, ' ').replace(/[\s:;,.\-–]+$/, '').trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function summary(desc: string) {
  const m = desc.match(/Qu[eé] vas a disfrutar\s*(.*?)(?:Informaci[oó]n|📅|$)/s)?.[1] ?? '';
  const first = m.split(/[🎵🍾⚡🎉🔥💫✨🎶🥳🎧🖤🎤🍸🎪😂🎭🍹💥⭐🎁💃🌇🍽🥂🎊]/u).map((s) => s.trim()).filter((s) => s.length > 20)[0];
  return first ? (first.length > 170 ? first.slice(0, 167).replace(/\s+\S*$/, '') + '…' : first) : undefined;
}

// ───────────────────────── programa principal ─────────────────────────
async function main() {
  const today = todayMadrid();
  const prevFile = JSON.parse(readFileSync(AUTO_FILE, 'utf8')) as { updatedAt: string; events: PartyEvent[] };
  const prev = prevFile.events;
  const prevByMid = new Map(prev.filter((e) => e.mid).map((e) => [e.mid!, e]));

  // 1. Descubrir fichas en las categorías
  const discovered = new Set<string>();
  let listingsOk = 0;
  for (const path of LISTINGS) {
    const r = await get(`https://feverup.com/${path}`);
    if (r?.status === 200) { listingsOk++; for (const m of r.body.matchAll(/(?:feverup\.com)?\/m\/(\d{4,})/g)) discovered.add(m[1]); }
    await sleep(1000);
  }
  if (listingsOk < Math.ceil(LISTINGS.length / 2)) throw new Error(`Solo ${listingsOk}/${LISTINGS.length} categorías de Fever respondieron: no se cambia nada.`);

  // 2. Revisar fichas: primero las que ya tenemos (para saber si se agotaron), luego las nuevas
  const queue = [...new Set([...prevByMid.keys(), ...discovered])].filter((m) => !IGNORE_MIDS.has(m)).slice(0, MAX_PAGES);
  const results = new Map<string, Parsed | 'gone' | 'error'>();
  for (const mid of queue) {
    const r = await get(`https://feverup.com/m/${mid}`);
    if (!r) results.set(mid, 'error');
    else if (r.status === 404 || r.status === 410) results.set(mid, 'gone');
    else if (r.status !== 200) results.set(mid, 'error');
    else results.set(mid, parsePage(mid, r.body, today) ?? 'error');
    await sleep(1000);
  }
  const errors = [...results.values()].filter((v) => v === 'error').length;
  const parsedCount = [...results.values()].filter((v) => typeof v === 'object').length;
  if (queue.length > 10 && parsedCount < queue.length * 0.4) {
    throw new Error(`Solo se pudieron leer ${parsedCount}/${queue.length} fichas (¿Fever ha cambiado?): no se cambia nada.`);
  }

  // 3. Construir la nueva lista
  const next: PartyEvent[] = [];
  const added: PartyEvent[] = [], removed: { e: PartyEvent; why: string }[] = [], unknownVenues = new Map<string, string[]>();
  const seenKeys = new Set<string>();

  for (const e of prev) {
    if (e.date < addDays(today, -1)) { removed.push({ e, why: 'ya pasó' }); continue; }
    const r = e.mid ? results.get(e.mid) : undefined;
    if (r === 'gone') { removed.push({ e, why: 'ficha retirada' }); continue; }
    if (r && typeof r === 'object' && !r.inStock) { removed.push({ e, why: 'agotada' }); continue; }
    const updated = { ...e };
    if (r && typeof r === 'object' && r.price) updated.priceFrom = r.price; // precio del tramo actual
    next.push(updated);
    seenKeys.add(`${e.club}|${e.date}|${norm(e.title).slice(0, 25)}`);
  }

  for (const [mid, r] of results) {
    if (typeof r !== 'object' || prevByMid.has(mid)) continue;
    if (!r.inStock || !r.date || r.date < today || NOT_A_PARTY.test(r.name)) continue;
    if (r.date > addDays(today, 240)) continue; // demasiado lejos
    const club = matchClub(r);
    if (!club) {
      if (r.venue && r.lat && Math.abs(r.lat - 40.42) < 0.35 && Math.abs((r.lng ?? 0) + 3.7) < 0.45) {
        unknownVenues.set(r.venue, [...(unknownVenues.get(r.venue) ?? []), `${r.date} · ${r.name} · https://feverup.com/m/${mid}`]);
      }
      continue;
    }
    const title = cleanTitle(r.name, club, r.venue);
    const key = `${club.slug}|${r.date}|${norm(title).slice(0, 25)}`;
    if (seenKeys.has(key)) continue; // misma fiesta publicada dos veces en Fever
    seenKeys.add(key);
    const ev: PartyEvent = {
      id: `${club.slug}-${slugify(title)}-${r.date}`.replace(/--+/g, '-'),
      club: club.slug, title, date: r.date,
      ...(r.start && { start: r.start }), ...(r.end && { end: r.end }),
      ...(r.price && { priceFrom: r.price }), ...(r.age && { age: r.age }),
      ...(summary(r.desc) && { description: summary(r.desc) }),
      tags: inferTags(r, club),
      ticketUrl: `https://feverup.com/m/${mid}`, source: `https://feverup.com/m/${mid}`,
      mid, firstSeen: today,
    };
    next.push(ev); added.push(ev);
  }

  // Seguridad extra: no vaciar la web por un fallo raro
  if (prev.length >= 8 && next.length < prev.length * 0.4) {
    throw new Error(`La lista bajaría de ${prev.length} a ${next.length} fiestas: parece un fallo, no se cambia nada.`);
  }

  next.sort((a, b) => a.date.localeCompare(b.date) || (a.start ?? '99').localeCompare(b.start ?? '99'));
  const changed = JSON.stringify(next) !== JSON.stringify(prev);

  // 4. Informe
  const lines = [
    `## 🎉 Robot de fiestas — ${today}`,
    `- Fichas revisadas: ${queue.length} (errores de red: ${errors})`,
    `- Fiestas publicadas: **${next.length}** (antes ${prev.length})`,
    `- Nuevas: **${added.length}** · Retiradas: **${removed.length}**`,
    '',
    ...(added.length ? ['### Nuevas', ...added.map((e) => `- ${e.date} ${e.start ?? ''}${e.end ? '–' + e.end : ''} · ${CLUBS.find((c) => c.slug === e.club)!.name} · ${e.title} · ${e.priceFrom ?? '?'} € · [${e.tags.join(', ')}] · ${e.ticketUrl}`), ''] : []),
    ...(removed.length ? ['### Retiradas', ...removed.map(({ e, why }) => `- ${e.date} · ${e.title} (${why})`), ''] : []),
    ...(unknownVenues.size ? ['### Salas que no están en la web (añádelas a clubs.ts si te interesan)', ...[...unknownVenues].map(([v, evs]) => `- **${v}**: ${evs.length} fiesta(s) — ${evs[0]}`), ''] : []),
  ];
  console.log(lines.join('\n'));
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');

  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `changed=${changed}\n`);
  if (DRY) { console.log('\n(--dry-run: no se escribe nada)'); return; }
  // Siempre se guarda la hora de revisión (la web muestra "revisadas el…");
  // en GitHub solo se hace commit si cambian las fiestas.
  writeFileSync(AUTO_FILE, JSON.stringify({ updatedAt: new Date().toISOString(), source: 'fever', events: next }, null, 2) + '\n');
  console.log(changed ? '\nevents-auto.json actualizado.' : '\nSin cambios en las fiestas (solo la hora de revisión).');
}

main().catch((err) => {
  console.error(`\n❌ ${err.message}`);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `\n### ❌ ${err.message}\n`);
  process.exit(1);
});
