# Rastro web

[![CI](https://github.com/KevinLarriega98/rastro-web/actions/workflows/ci.yml/badge.svg)](https://github.com/KevinLarriega98/rastro-web/actions/workflows/ci.yml)

Web de Rastro, una app de compraventa de segunda mano. Permite ver y filtrar anuncios, hacer ofertas, publicar un anuncio, cambiarle el precio y borrarlo.

Está hecha con React, TypeScript, Vite, React Router, RTK Query, React Hook Form y Zod.

## Puesta en marcha

Necesitas Node.js 22.13 o superior.

```bash
npm install
cp .env.example .env
npm run api   # los datos (json-server), en http://localhost:3001
npm run dev   # la web, en otra terminal, en http://localhost:5173
```

json-server modifica `db.json`. Para volver a los datos iniciales, copia `db.initial.json` encima de `db.json`.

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
