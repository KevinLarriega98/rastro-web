# Respuestas

## Ejercicio 2.1

**Pregunta 1.** Porque `searchParams` es estado, y el estado no se cambia directamente: se crea uno nuevo. Si modificara el original, React no se enteraría del cambio y la URL seguiría igual. Con la copia cambio solo el filtro que toca, conservo los demás y se la paso a `setSearchParams`, que actualiza la URL y hace que la página se vuelva a pintar.

## Ejercicio 4.1

**Pregunta 2.** Se entera por los tags de RTK Query. `OfferList` usa `getOffers`, que tiene `providesTags: ["Offer"]`, y `OfferForm` usa `createOffer`, que tiene `invalidatesTags: ["Offer"]`. Cuando la oferta se crea bien, RTK Query marca como antiguos los datos con el tag `"Offer"`, vuelve a pedir las ofertas y `OfferList` se pinta con la lista nueva.

## Ejercicio 5.1

**Pregunta 3.** Cambia el panel de la derecha: Luis, que es el vendedor, ve "Tu anuncio", y Ana ve "Hacer una oferta". La ficha se entera por el Context: lee el usuario con `useCurrentUser()` y, cuando cambia, React vuelve a pintar los componentes que lo usan. El anuncio no se vuelve a pedir: en la pestaña Red no aparece ninguna petición nueva, porque el `id` del anuncio es el mismo y sus datos ya están en la caché de RTK Query.
