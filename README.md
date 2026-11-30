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
- Huecos de anuncio (`AdSlot`) listos para AdSense.
- Plantillas de aviso legal, privacidad y cookies (hay que revisarlas y completarlas).

## Antes de publicar

1. **Datos reales**: edita `src/data/clubs.ts`. Ahora mismo los locales son **ficticios**. No publiques valoraciones inventadas de negocios reales: usa reseñas de tus propios usuarios o una API con licencia, como Google Places, respetando sus condiciones.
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
