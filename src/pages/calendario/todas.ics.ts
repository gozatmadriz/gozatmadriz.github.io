// Calendario con todas las fiestas: /calendario/todas.ics
import type { APIRoute } from 'astro';
import { EVENTS } from '../../data/events';
import { buildCalendar, icsResponse } from '../../lib/ics';
import { eventUrl } from '../../lib/upcoming';

export const GET: APIRoute = ({ site }) => icsResponse(buildCalendar('Fiestas en Madrid · GozaTmadriz', EVENTS, (e) => eventUrl(e, site)));
