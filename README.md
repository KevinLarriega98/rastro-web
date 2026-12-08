# Rastro web

Web de Rastro, una app de compraventa de segunda mano, hecha con React, TypeScript y Vite.

## Puesta en marcha

Necesitas Node.js 22.13 o superior.

```bash
npm ci
cp .env.example .env
npm run api   # json-server en http://localhost:3001
npm run dev   # la web, en otra terminal
```

json-server modifica `db.json`. Para volver a los datos iniciales, copia `db.initial.json` encima de `db.json`.

## Comprobaciones

```bash
npm run lint
npm run build
```
