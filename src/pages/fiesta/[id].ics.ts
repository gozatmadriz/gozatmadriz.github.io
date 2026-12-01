// Una sola fiesta para "Añadir a mi calendario": /fiesta/<id>.ics
import type { APIRoute } from 'astro';
import { EVENTS, type PartyEvent } from '../../data/events';
import { buildCalendar, icsResponse } from '../../lib/ics';
import { eventUrl } from '../../lib/upcoming';

export function getStaticPaths() {
  return EVENTS.map((e) => ({ params: { id: e.id }, props: { event: e } }));
}
export const GET: APIRoute = ({ props, site }) => {
  const e = props.event as PartyEvent;
  return icsResponse(buildCalendar(e.title, [e], (x) => eventUrl(x, site)));
};
