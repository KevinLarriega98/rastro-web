# Rastro web

[![CI](https://github.com/KevinLarriega98/rastro-web/actions/workflows/ci.yml/badge.svg)](https://github.com/KevinLarriega98/rastro-web/actions/workflows/ci.yml)

Web de Rastro, una app de compraventa de segunda mano. Permite ver y filtrar anuncios, hacer ofertas, publicar un anuncio, cambiarle el precio y borrarlo.

Está hecha con React, TypeScript, Vite, React Router, RTK Query, React Hook Form y Zod.

## En internet

- **Web:** https://rastro-kevin.netlify.app
- **API:** https://api-rastro-kevin.onrender.com/api/health

La API usa el plan gratuito de Render y se duerme cuando nadie la usa. La primera petición puede tardar un minuto.

## Puesta en marcha

Necesitas Node.js 22.13 o superior y la API, [api-rastro](https://github.com/KevinLarriega98/api-rastro), en marcha en `http://localhost:3000`.

```bash
npm install
cp .env.example .env
npm run dev   # la web, en http://localhost:5173
```

La primera versión de la web usaba json-server en lugar de la API. Está en la etiqueta [`v1-json-server`](https://github.com/KevinLarriega98/rastro-web/tree/v1-json-server).

No hay login: el desplegable "Soy..." simula quién está usando la web.

## Páginas

### Listado con filtros

![Listado de móviles de hasta 200 €](docs/listado.png)

### Ficha como comprador

![Ficha del Seat Ibiza con el formulario para hacer una oferta](docs/ficha-comprador.png)

### Ficha como vendedor

![Ficha del Seat Ibiza con el panel para cambiar el precio o borrar el anuncio](docs/ficha-vendedor.png)

### Publicar un anuncio

![Formulario para publicar un anuncio](docs/publicar.png)

## Comprobaciones

```bash
npm run lint
npm run build
```

Las respuestas de los ejercicios están en [respuestas.md](respuestas.md).
