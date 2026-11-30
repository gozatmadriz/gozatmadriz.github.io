// Utilidades de distancia y ubicación (se ejecutan en el navegador)
export const SOL = { lat: 40.41694, lng: -3.70361 }; // Puerta del Sol, punto por defecto

export function km(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export const fmtKm = (d: number) => (d < 1 ? `${Math.round(d * 1000 / 10) * 10} m` : `${d.toLocaleString('es-ES', { maximumFractionDigits: 1 })} km`);

export function locate(): Promise<{ lat: number; lng: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error('Tu navegador no permite geolocalización'));
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => reject(new Error('No hemos podido obtener tu ubicación')),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  });
}

const DAY_KEYS = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
/** "Hoy" según la hora de Madrid; antes de las 7:00 cuenta como la noche anterior */
export function madridNightKey() {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Madrid' }));
  if (now.getHours() < 7) now.setDate(now.getDate() - 1);
  return DAY_KEYS[now.getDay()];
}
