// Lista ligera de próximas fiestas para la página de favoritas
import type { APIRoute } from 'astro';
import { CLUBS } from '../data/clubs';
import { upcoming, isSpecial } from '../lib/upcoming';

export const GET: APIRoute = () =>
  new Response(JSON.stringify(upcoming().map((e) => ({
    id: e.id, club: e.club, clubName: CLUBS.find((c) => c.slug === e.club)!.name, title: e.title, date: e.date,
    start: e.start, ticketUrl: e.ticketUrl, infoUrl: e.infoUrl, special: isSpecial(e),
  }))), { headers: { 'Content-Type': 'application/json' } });
