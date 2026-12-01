# NocheMadrid

Directorio de fiestas y discotecas de Madrid, filtrable por día, zona, música, precio y valoración. Es una web estática hecha con Astro: carga rápido y se aloja gratis. Se monetiza con publicidad y enlaces de afiliado, sin suscripciones.

## Arrancar

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera /dist listo para subir
```

## Qué incluye

- **Buscador** (`/`): filtra por día (por defecto, la noche de hoy en hora de Madrid), zona, música y precio, y ordena por valoración, precio o nombre. Los filtros se guardan en la URL, así que se pueden compartir.
- **Páginas SEO generadas solas** a partir de los datos:
  - `/dia/jueves/` → "Fiestas y discotecas abiertas el jueves en Madrid"
  - `/zona/malasana/`, `/musica/techno/`
  - `/discoteca/<slug>/`, con datos estructurados `NightClub` de schema.org
- `sitemap-index.xml`, `robots.txt`, `ads.txt`, canonical y Open Graph.
- **Mapa** (`/mapa/`): ubicación del usuario, radio de 0,5 a 30 km, filtros por zona (centra el mapa en esa zona), día y música, y lista ordenada por distancia. También hay minimapas en cada ficha y en cada zona.
- `/mejor-valoradas/` (ranking de Google, más de 500 reseñas) y `/cerradas/` (Opium, Fortuny, Teatro Barceló…).
- Huecos de anuncio (`AdSlot`) listos para AdSense.
- Plantillas de aviso legal, privacidad y cookies (hay que revisarlas y completarlas).

## Robot de fiestas (automático)

Dos veces al día (06:23 y 17:23, hora de Madrid) GitHub ejecuta `scripts/update-events.ts`:

1. Recorre las categorías de fiesta de Fever en Madrid (discotecas, Nochevieja, Navidad, Halloween…).
2. Abre cada evento y comprueba que **hay entradas a la venta**, que la fecha es futura y que la sala está en `src/data/clubs.ts`.
3. Añade las fiestas nuevas, quita las agotadas o pasadas y actualiza el precio del tramo actual en `src/data/events-auto.json`.
4. Guarda los cambios en el repositorio y vuelve a publicar la web.

Si Fever falla o cambia su diseño, el robot **no toca nada** y la web se publica con las fiestas que ya había.

- **Ver qué ha hecho:** pestaña *Actions* → ejecución "Publicar web" → resumen (fiestas nuevas, retiradas y salas que aún no están en la web).
- **Lanzarlo a mano:** *Actions* → "Publicar web" → *Run workflow*.
- **Probarlo en local:** `npx tsx scripts/update-events.ts --dry-run`
- **Fiestas que no están en Fever:** añádelas a `MANUAL_EVENTS` en `src/data/events.ts`.
- **Mejorar un título o descripción:** edítalo en `events-auto.json`; el robot lo respeta.
- **Ignorar una ficha de Fever:** añade su número a `IGNORE_MIDS` en el script.

## Antes de publicar

1. **Datos**: `src/data/clubs.ts` tiene 46 locales reales con sus valoraciones públicas a 30/11/2026. Los marcados como `sin-verificar` (Sala El Sol, Siroco, Café La Palma, Moby Dick) no tienen nota: confírmalos. Rellena `days` y `daysComplete` a medida que confirmes horarios. Cuantos más días estén confirmados, mejor funciona el filtro por día.
   - **Coordenadas**: son aproximadas. Ejecuta `npm run geocode` (usa OpenStreetMap) y copia las que cambien mucho. Gayarre, Club Graf y The Host Club no salen en el mapa porque falta su dirección exacta.
   - **Mapa base**: usa las teselas de OpenStreetMap oscurecidas con CSS. Su política solo permite un uso moderado, así que con tráfico real cámbialo en `MAP_TILES` (`src/data/site.ts`) por Stadia Maps o MapTiler (tienen plan gratuito o barato).
2. **Dominio**: cambia `site` en `astro.config.mjs` y la URL de `public/robots.txt`.
3. **Hosting gratis**: Cloudflare Pages, Netlify o Vercel. Conecta el repositorio, usa el comando de build `npm run build` y la carpeta de salida `dist`.
4. **AdSense**: solicita la cuenta cuando tengas contenido real (unas 20–30 páginas útiles). Después rellena `adsenseClient` y `adSlots` en `src/data/site.ts` y tu ID en `public/ads.txt`.
5. **Consentimiento de cookies (obligatorio en la UE)**: en AdSense, activa *Privacidad y mensajes → Mensaje de consentimiento del RGPD*. Es la CMP certificada de Google y es gratis.
6. Da de alta la web en **Google Search Console** y envía el sitemap.

## Cómo ganar dinero (por orden de impacto realista)

| Fuente | Notas |
|---|---|
| **Afiliados de entradas** | Campo `ticketUrl` en cada local (con `rel="sponsored"`). Suele rendir más que los anuncios en ocio nocturno. Busca programas de afiliados de ticketeras y de los propios locales/RRPP. |
| **AdSense / Ezoic / Mediavine** | Empieza con AdSense. Ezoic acepta poco tráfico y Mediavine pide más volumen. Con tráfico español y nocturno, cuenta con un RPM bajo (aprox. 1–5 € por cada 1.000 visitas). |
| **Fichas destacadas** | Cobra a los locales por salir arriba o con una etiqueta de "Destacado". Es un pago puntual, no una suscripción del usuario. |
| **Listas para RRPP / guestlists** | Formulario de "apúntame a la lista": comisión por persona que entra. |

## Estrategia de tráfico (SEO)

- Las búsquedas con intención clara son las que traen visitas: "discotecas abiertas hoy madrid", "fiesta jueves madrid", "dónde bailar salsa madrid". Ya tienes una página para cada una; amplía zonas y estilos.
- Añade artículos tipo "Mejores discotecas de techno en Madrid 2027", "Fiestas de Nochevieja en Madrid" o "Dónde salir en Malasaña".
- Mantén los datos al día: la información desactualizada es el motivo número uno por el que se pierden usuarios en este nicho.
- Para redes sociales: TikTok o Instagram con "plan de este finde", enlazando a `/dia/sabado/`.

## Siguientes pasos posibles

- Eventos con fecha concreta (Nochevieja, Halloween, conciertos), además de las sesiones semanales.
- Valoraciones de usuarios con una base de datos sencilla (Supabase, Cloudflare D1).
- Panel para que los locales editen su ficha.
- Mapa con los locales.
