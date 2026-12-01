// Calendario suscribible de cada local: /calendario/<slug>.ics
import type { APIRoute } from 'astro';
import { CLUBS } from '../../data/clubs';
import { EVENTS } from '../../data/events';
import { buildCalendar, icsResponse } from '../../lib/ics';
import { eventUrl } from '../../lib/upcoming';

export function getStaticPaths() {
  return CLUBS.map((c) => ({ params: { slug: c.slug }, props: { club: c } }));
}
export const GET: APIRoute = ({ props, site }) => {
  const club = props.club as (typeof CLUBS)[number];
  return icsResponse(buildCalendar(`Fiestas de ${club.name} · NocheMadrid`, EVENTS.filter((e) => e.club === club.slug), (e) => eventUrl(e, site)));
};
