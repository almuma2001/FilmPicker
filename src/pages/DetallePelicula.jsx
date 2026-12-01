import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { URL_FONDO, URL_POSTER, obtenerDetallePelicula } from '../config/tmdb'

/**
 * PÁGINA: DetallePelicula
 * Muestra la ficha completa de una película concreta.
 * Lee el "id" de la barra de direcciones (por ejemplo /pelicula/550 -> id = "550").
 */
function DetallePelicula({ favoritas, onToggleFavorita }) {
  // useParams extrae los parámetros dinámicos de la URL definidos en App.jsx (:id)
  const { id } = useParams()
  // useNavigate nos permite volver atrás con un botón por código
  const navigate = useNavigate()

  const [pelicula, setPelicula] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  // Cada vez que cambia el "id" de la URL, pedimos los detalles de esa película a TMDB
  useEffect(() => {
    async function cargarDetalle() {
      try {
        setCargando(true)
        setError('')
        const datos = await obtenerDetallePelicula(id)
        setPelicula(datos)
      } catch (err) {
        setError(err.message || 'No se pudo cargar la ficha de la película.')
      } finally {
        setCargando(false)
      }
    }

    cargarDetalle()
  }, [id])

  // Si venimos de otra página de la app volvemos atrás; si no, vamos al inicio
  function volver() {
    if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }

  if (cargando) {
    return (
      <div className="estado-caja">
        <h2>Cargando ficha de la película...</h2>
      </div>
    )
  }

  if (error || !pelicula) {
    return (
      <div className="estado-caja error">
        <h2>No se pudo cargar la película</h2>
        <p>{error || 'Película no encontrada.'}</p>
        <button type="button" className="boton-primario" onClick={() => navigate('/')}>
          Volver al inicio
        </button>
      </div>
    )
  }

  // Comprobamos si esta película está en la lista de favoritas
  const esFavorita = favoritas.some((fav) => fav.id === pelicula.id)
  const anio = pelicula.release_date ? pelicula.release_date.slice(0, 4) : 'Sin fecha'
  const nota = pelicula.vote_average ? pelicula.vote_average.toFixed(1) : 'N/A'

  return (
    <div>
      <button type="button" className="detalle-volver" onClick={volver}>
        ← Volver
      </button>

      <article className="detalle-tarjeta">
        {/* Imagen panorámica de fondo (si la película tiene una) */}
        <div
          className="detalle-fondo"
          style={
            pelicula.backdrop_path
              ? { backgroundImage: `url(${URL_FONDO}${pelicula.backdrop_path})` }
              : undefined
          }
        />

        <div className="detalle-contenido">
          {pelicula.poster_path ? (
            <img
              src={`${URL_POSTER}${pelicula.poster_path}`}
              alt={`Póster de ${pelicula.title}`}
              className="detalle-poster"
            />
          ) : (
            <div className="detalle-poster sin-poster">
              <span>🎞️</span>
              <span>Sin póster</span>
            </div>
          )}

          <div className="detalle-info">
            <h1>{pelicula.title}</h1>

            {/* Contenido condicional: solo mostramos el eslogan si existe */}
            {pelicula.tagline && <p className="detalle-eslogan">&quot;{pelicula.tagline}&quot;</p>}

            <div className="detalle-datos">
              <span>📅 {anio}</span>
              <span>★ {nota} / 10</span>
              {pelicula.runtime > 0 && <span>⏱️ {pelicula.runtime} min</span>}
            </div>

            {/* Lista de géneros generada desde el array con su clave única */}
            {pelicula.genres && pelicula.genres.length > 0 && (
              <div className="detalle-generos">
                {pelicula.genres.map((genero) => (
                  <span key={genero.id} className="genero-etiqueta">
                    {genero.name}
                  </span>
                ))}
              </div>
            )}

            <p className="detalle-sinopsis">
              {pelicula.overview || 'Esta película todavía no tiene sinopsis en español.'}
            </p>

            <button
              type="button"
              className={`boton-favorita detalle-boton-fav ${esFavorita ? 'es-favorita' : ''}`}
              onClick={() => onToggleFavorita(pelicula)}
            >
              {esFavorita ? '♥ Quitar de favoritas' : '♡ Añadir a favoritas'}
            </button>
          </div>
        </div>
      </article>
    </div>
  )
}

export default DetallePelicula
