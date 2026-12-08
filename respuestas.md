# Respuestas

## Ejercicio 2.1

**Pregunta 1.** Porque `searchParams` es estado, y el estado no se toca directamente. Si lo cambio a mano, React no se entera y la URL se queda igual. Con la copia cambio solo el filtro que quiero, los demás se quedan como estaban, y luego se la paso a `setSearchParams`.

## Ejercicio 4.1

**Pregunta 2.** Por los tags de RTK Query. La lista tiene el tag `"Offer"` y, al crear una oferta, `createOffer` invalida ese tag. Entonces RTK Query vuelve a pedir las ofertas él solo. Al ofertar 6.100 € como Sara, la lista pasó de 2 a 3 sin recargar.

## Ejercicio 5.1

**Pregunta 3.** Cambia el panel de la derecha. Con Luis sale "Tu anuncio", con el botón de borrar, porque el Seat es suyo. Con Ana sale "Hacer una oferta".

La ficha se entera por el Context: usa `useCurrentUser()` y, cuando cambia el usuario, se vuelve a pintar.

El anuncio no se pide otra vez. En la pestaña Red solo salen las dos peticiones de cuando abrí la ficha (el anuncio y sus ofertas). Al cambiar de usuario no aparece nada nuevo, porque el anuncio es el mismo y ya está en la caché.

## Parte 6

**Pregunta 4.** Antes de algunas peticiones, el navegador le pregunta a la API si las permite (es la petición `OPTIONS`). Si algo no está en la lista, no la manda.

- Sin `PATCH` no podría cambiar el precio.
- Sin `DELETE` no podría borrar un anuncio.
- Sin `Content-Type` no podría ofertar, publicar ni cambiar el precio, porque las tres cosas envían JSON.

**Pregunta 5.** Al volver a la ficha, el anuncio sale de la caché de RTK Query. Como no se llama a la API, no suma visita. Eso sí, la caché dura 60 segundos desde que sales: si tardas más en volver, también sube.

Al recargar se pierde la caché, la web pide el anuncio otra vez y la API suma una visita.

### Diario de errores

Casi todos vienen de lo mismo: la web estaba hecha para json-server y mi API no funciona igual.

| Qué fallaba | Qué salía | Por qué | Cómo se arregló |
| --- | --- | --- | --- |
| Entrar en un anuncio | "Ese anuncio no existe." y un 400 en `/listings/undefined` | MongoDB lo llama `_id`, no `id` | Cambiando `id` por `_id` en anuncios y ofertas |
| Móviles hasta 200 € | Salía también el iPhone, que vale 380 € | `price:lte` es de json-server y mi API lo ignora | Enviando `maxPrice` |
| Las ofertas del Seat | 404: "No existe la ruta GET /api/offers" | En mi API están en `/listings/:id/offers` | Cambiando la URL de `getOffers` |
| Hacer una oferta | 400: "listingId y buyerId deben ser ObjectId válidos" | La web mandaba el comprador entero (`buyer`) y la API quiere `buyerId` | Mandando solo `listingId`, `buyerId` y `amount`. Lo demás lo pone la API |
| Publicar un anuncio | 400: "sellerId no tiene un formato válido" | Lo mismo, pero con `seller` y `sellerId` | Mandando los datos del formulario y `sellerId` |
| El orden de las ofertas | Llegaban de la más vieja a la más nueva | json-server las ordenaba con `_sort` y mi API no | Ordenándolas por fecha en `transformResponse` |
