import type { Club } from '../data/clubs';
import type { MapClub } from './map';

export const toMapClub = (c: Club): MapClub | null =>
  c.lat === null || c.lng === null
    ? null
    : {
        slug: c.slug, name: c.name, zone: c.zone, barrio: c.barrio, lat: c.lat, lng: c.lng,
        rating: c.google?.rating ?? c.tripadvisor?.rating ?? null,
        src: c.google ? 'Google' : c.tripadvisor ? 'TripAdvisor' : '',
        genres: c.genres, days: c.days, complete: c.daysComplete, price: c.priceFrom,
      };

export const toMapClubs = (cs: Club[]) => cs.map(toMapClub).filter((x): x is MapClub => x !== null);
