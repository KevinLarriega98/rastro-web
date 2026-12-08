# Respuestas

## Ejercicio 2.1

**Pregunta 1.** Porque `searchParams` es estado, y el estado no se cambia directamente: se crea uno nuevo. Si modificara el original, React no se enteraría del cambio y la URL seguiría igual. Con la copia cambio solo el filtro que toca, conservo los demás y se la paso a `setSearchParams`, que actualiza la URL y hace que la página se vuelva a pintar.
