import TarjetaPelicula from './TarjetaPelicula'

/**
 * COMPONENTE: ListaPeliculas
 * Recibe un array de películas y dibuja una TarjetaPelicula por cada una.
 *
 * Recibe por props (datos de padre a hijo):
 * - peliculas: array con las películas a mostrar.
 * - favoritas: array con las películas guardadas como favoritas (para saber cuáles marcar).
 * - onToggleFavorita: función que pasaremos a cada tarjeta para que avise al pulsar el corazón.
 */
function ListaPeliculas({ peliculas, favoritas, onToggleFavorita }) {
  return (
    <section className="lista-peliculas" aria-label="Listado de películas">
      {/* Recorremos el array con .map() para convertir cada objeto película en una tarjeta.
          IMPORTANTE: cada elemento de la lista necesita una "key" única (usamos pelicula.id)
          para que React sepa cuál es cuál y no muestre avisos en consola. */}
      {peliculas.map((pelicula) => {
        // Comprobamos si esta película concreta ya está dentro del array de favoritas
        const esFavorita = favoritas.some((fav) => fav.id === pelicula.id)

        return (
          <TarjetaPelicula
            key={pelicula.id}
            pelicula={pelicula}
            esFavorita={esFavorita}
            onToggleFavorita={onToggleFavorita}
          />
        )
      })}
    </section>
  )
}

export default ListaPeliculas
