# Respuestas

## Ejercicio 2.1

**Pregunta 1.** Porque `searchParams` es estado, y el estado no se cambia directamente: se crea uno nuevo. Si modificara el original, React no se enteraría del cambio y la URL seguiría igual. Con la copia cambio solo el filtro que toca, conservo los demás y se la paso a `setSearchParams`, que actualiza la URL y hace que la página se vuelva a pintar.

## Ejercicio 4.1

**Pregunta 2.** Se entera por los tags de RTK Query. `OfferList` usa `getOffers`, que tiene `providesTags: ["Offer"]`, y `OfferForm` usa `createOffer`, que tiene `invalidatesTags: ["Offer"]`. Cuando la oferta se crea bien, RTK Query marca como antiguos los datos con el tag `"Offer"`, vuelve a pedir las ofertas y `OfferList` se pinta con la lista nueva.

## Ejercicio 5.1

**Pregunta 3.** Cambia el panel de la derecha: Luis, que es el vendedor, ve "Tu anuncio", y Ana ve "Hacer una oferta". La ficha se entera por el Context: lee el usuario con `useCurrentUser()` y, cuando cambia, React vuelve a pintar los componentes que lo usan. El anuncio no se vuelve a pedir: en la pestaña Red no aparece ninguna petición nueva, porque el `id` del anuncio es el mismo y sus datos ya están en la caché de RTK Query.

## Parte 6

**Pregunta 4.** El navegador pregunta antes a la API (petición `OPTIONS`) si permite ese método y esas cabeceras, y solo envía la petición real si le dice que sí.

- Sin `PATCH` fallaría cambiar el precio de un anuncio.
- Sin `DELETE` fallaría borrar un anuncio.
- Sin `Content-Type` fallarían las peticiones que envían JSON: ofertar, publicar y cambiar el precio.

**Pregunta 5.** Al volver a la ficha, RTK Query usa el anuncio que tiene en la caché (lo guarda 60 segundos después de salir de la página). No hay petición a la API, así que no se suma ninguna visita. Al recargar, la caché se borra porque está en la memoria de la página. La web vuelve a hacer `GET /listings/:id` y la API suma una visita.

### Diario de errores

| Qué fallaba | Qué se veía | Causa | Arreglo |
| --- | --- | --- | --- |
| Pulsar un anuncio | "Ese anuncio no existe." y un 400 en `/listings/undefined` | MongoDB llama `_id` al id, y la web usaba `id` | Cambiar `id` por `_id` en los tipos de anuncio y oferta y donde se usan |
| Filtrar móviles hasta 200 € | Salía también el iPhone (380 €) | La API no conoce `price:lte`, que es de json-server, y lo ignora | Enviar `maxPrice` |
| Ver las ofertas del Seat | 404: "No existe la ruta GET /api/offers" | En la API, las ofertas están en `/listings/:id/offers` | Cambiar la URL de `getOffers` |
| Hacer una oferta | 400: "listingId y buyerId deben ser ObjectId válidos" | La web enviaba la oferta completa, con `buyer`, y la API espera `buyerId` | Enviar solo `listingId`, `buyerId` y `amount`. El estado, la fecha y el nombre los pone la API |
| Publicar un anuncio | 400: "sellerId no tiene un formato válido" | La web enviaba `seller` y la API espera `sellerId` | Enviar los datos del formulario y `sellerId` |
| Orden de las ofertas | La API las devolvía de la más vieja a la más nueva | La API no las ordena, y json-server sí lo hacía con `_sort` | Ordenarlas por fecha en `transformResponse` |
