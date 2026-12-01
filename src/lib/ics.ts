// Genera calendarios .ics (iCalendar). Suscribirse a uno en Google/Apple Calendar
// hace que las fiestas nuevas aparezcan solas, con aviso el día antes.
import type { PartyEvent } from '../data/events';
import { CLUBS } from '../data/clubs';

const VTIMEZONE = [
  'BEGIN:VTIMEZONE', 'TZID:Europe/Madrid',
  'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'TZNAME:CEST', 'DTSTART:19700329T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT',
  'BEGIN:STANDARD', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'TZNAME:CET', 'DTSTART:19701025T030000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD',
  'END:VTIMEZONE',
];

const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const compact = (d: string) => d.replace(/-/g, '');
function addDays(date: string, n: number) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
// Plegado de líneas a 75 octetos (RFC 5545)
function fold(line: string) {
  const out: string[] = [];
  let cur = '';
  for (const ch of line) {
    if (new TextEncoder().encode(cur + ch).length > 74) { out.push(cur); cur = ' ' + ch; }
    else cur += ch;
  }
  out.push(cur);
  return out.join('\r\n');
}

export function eventToVevent(e: PartyEvent, pageUrl: string) {
  const club = CLUBS.find((c) => c.slug === e.club);
  const lines = ['BEGIN:VEVENT', `UID:${e.id}@nochemadrid`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`];
  if (e.start) {
    // Una fiesta "del 31" que empieza a la 01:00 empieza en realidad el día 1
    const startDate = e.start < '08:00' ? addDays(e.date, 1) : e.date;
    const end = e.end ?? '06:00';
    const endDate = end > e.start ? startDate : addDays(startDate, 1);
    lines.push(`DTSTART;TZID=Europe/Madrid:${compact(startDate)}T${e.start.replace(':', '')}00`);
    lines.push(`DTEND;TZID=Europe/Madrid:${compact(endDate)}T${end.replace(':', '')}00`);
  } else {
    lines.push(`DTSTART;VALUE=DATE:${compact(e.date)}`, `DTEND;VALUE=DATE:${compact(addDays(e.date, 1))}`);
  }
  const desc = [e.lineup && `Line-up: ${e.lineup}`, e.priceText ?? (e.priceFrom ? `Desde ${e.priceFrom} €` : ''), e.ticketUrl && `Entradas: ${e.ticketUrl}`, e.note, `Más info: ${pageUrl}`]
    .filter(Boolean).join('\n');
  lines.push(
    `SUMMARY:${esc(`${e.title} · ${club?.name ?? ''}`)}`,
    `LOCATION:${esc(club ? `${club.name}, ${club.address}${club.address.includes('Madrid') ? '' : ', Madrid'}` : 'Madrid')}`,
    `DESCRIPTION:${esc(desc)}`,
    `URL:${pageUrl}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(`Mañana: ${e.title}`)}`, 'TRIGGER:-P1D', 'END:VALARM',
    'END:VEVENT',
  );
  return lines;
}

export function buildCalendar(name: string, events: PartyEvent[], urlFor: (e: PartyEvent) => string) {
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GozaTmadriz//Fiestas//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    `X-WR-CALNAME:${esc(name)}`, 'X-WR-TIMEZONE:Europe/Madrid', 'REFRESH-INTERVAL;VALUE=DURATION:PT12H', 'X-PUBLISHED-TTL:PT12H',
    ...VTIMEZONE,
    ...events.flatMap((e) => eventToVevent(e, urlFor(e))),
    'END:VCALENDAR',
  ];
  return lines.map(fold).join('\r\n') + '\r\n';
}

export const icsResponse = (body: string) => new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
