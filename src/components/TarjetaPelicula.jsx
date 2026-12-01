import { Link } from 'react-router-dom'
import { URL_POSTER } from '../config/tmdb'

/**
 * COMPONENTE: TarjetaPelicula
 * Representa la ficha individual de una película dentro de la cuadrícula.
 *
 * Recibe por props (datos de padre a hijo):
 * - pelicula: objeto con título, póster, fecha y puntuación.
 * - esFavorita: booleano (true/false) que indica si ya está en favoritas.
 * - onToggleFavorita: función para avisar al componente padre cuando se pulsa "Favorita".
 */
function TarjetaPelicula({ pelicula, esFavorita, onToggleFavorita }) {
  // Sacamos solo los primeros 4 dígitos de la fecha (por ejemplo "2024-05-12" -> "2024")
  const anio = pelicula.release_date ? pelicula.release_date.slice(0, 4) : 'Sin fecha'

  // Redondeamos la nota media a 1 decimal (por ejemplo 7.84 -> "7.8")
  const nota = pelicula.vote_average ? pelicula.vote_average.toFixed(1) : 'N/A'

  return (
    <article className="tarjeta">
      {/* Al hacer clic en el póster vamos a la ruta dinámica /pelicula/ID */}
      <Link to={`/pelicula/${pelicula.id}`} className="tarjeta-imagen-enlace">
        {/* Contenido condicional: si TMDB tiene póster lo mostramos; si no, ponemos un recuadro alternativo */}
        {pelicula.poster_path ? (
          <img
            src={`${URL_POSTER}${pelicula.poster_path}`}
            alt={`Póster de ${pelicula.title}`}
            className="tarjeta-poster"
            loading="lazy"
          />
        ) : (
          <div className="sin-poster">
            <span>🎞️</span>
            <span>Sin imagen disponible</span>
          </div>
        )}

        <span className="tarjeta-nota">★ {nota}</span>
      </Link>

      <div className="tarjeta-cuerpo">
        <Link to={`/pelicula/${pelicula.id}`} className="tarjeta-titulo">
          {pelicula.title}
        </Link>

        <p className="tarjeta-anio">{anio}</p>

        <div className="tarjeta-acciones">
          {/* Aviso de hijo a padre: al hacer clic llamamos a onToggleFavorita pasándole esta película */}
          <button
            type="button"
            className={`boton-favorita ${esFavorita ? 'es-favorita' : ''}`}
            onClick={() => onToggleFavorita(pelicula)}
          >
            {esFavorita ? '♥ En favoritas' : '♡ Favorita'}
          </button>

          <Link to={`/pelicula/${pelicula.id}`} className="boton-ver">
            Ver más
          </Link>
        </div>
      </div>
    </article>
  )
}

export default TarjetaPelicula
