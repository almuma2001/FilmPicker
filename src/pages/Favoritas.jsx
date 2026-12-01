import { Link } from 'react-router-dom'
import ListaPeliculas from '../components/ListaPeliculas'

/**
 * PÁGINA: Favoritas
 * Muestra únicamente las películas que el usuario ha guardado como favoritas.
 * Como se guardan en localStorage, siguen aquí aunque recargues el navegador.
 */
function Favoritas({ favoritas, onToggleFavorita }) {
  return (
    <div>
      <div className="seccion-titulo-fila">
        <h1 className="seccion-titulo">Mis películas favoritas ({favoritas.length})</h1>
      </div>

      {/* Contenido condicional: si no hay favoritas mostramos un mensaje con enlace al inicio */}
      {favoritas.length === 0 ? (
        <div className="estado-caja">
          <h2>Todavía no tienes películas favoritas</h2>
          <p>
            Pulsa el botón &quot;♡ Favorita&quot; en cualquier película para guardarla en
            tu lista personal.
          </p>
          <Link to="/" className="boton-primario" style={{ display: 'inline-block' }}>
            Explorar películas
          </Link>
        </div>
      ) : (
        <ListaPeliculas
          peliculas={favoritas}
          favoritas={favoritas}
          onToggleFavorita={onToggleFavorita}
        />
      )}
    </div>
  )
}

export default Favoritas
