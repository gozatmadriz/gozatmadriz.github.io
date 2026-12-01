import { EVENTS, sortEvents, isSpecial, type PartyEvent } from '../data/events';
import { CLUBS } from '../data/clubs';
import { madridToday } from './dates';

/** Fiestas desde ayer en adelante (la noche de ayer puede seguir en marcha) */
export function upcoming(list: PartyEvent[] = EVENTS) {
  const d = new Date(`${madridToday()}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  const from = d.toISOString().slice(0, 10);
  return list.filter((e) => e.date >= from && CLUBS.some((c) => c.slug === e.club)).sort(sortEvents);
}

export const basePath = () => import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const eventUrl = (e: PartyEvent, site: URL | undefined) => new URL(`${basePath()}fiesta/${e.id}/`, site).toString();
export { isSpecial };
