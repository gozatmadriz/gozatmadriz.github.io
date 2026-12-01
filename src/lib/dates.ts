// Formato de fechas en español (sin depender de la zona horaria del servidor)
const at = (date: string) => new Date(`${date}T12:00:00Z`);
const f = (date: string, o: Intl.DateTimeFormatOptions) => at(date).toLocaleDateString('es-ES', { timeZone: 'UTC', ...o });

export const weekdayShort = (d: string) => f(d, { weekday: 'short' }).replace('.', '');
export const weekdayLong = (d: string) => f(d, { weekday: 'long' });
export const monthShort = (d: string) => f(d, { month: 'short' }).replace('.', '');
export const dayNum = (d: string) => at(d).getUTCDate();
export const longDate = (d: string) => f(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/** Fecha de hoy en Madrid (YYYY-MM-DD) en el momento de construir la web */
export function madridToday() {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' });
}
