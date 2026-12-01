import { Link, NavLink } from 'react-router-dom'

/**
 * COMPONENTE: Cabecera
 * Muestra la barra superior con el logo y los enlaces de navegación.
 *
 * Recibe por props (datos de padre a hijo):
 * - totalFavoritas: número total de películas guardadas en favoritas.
 */
function Cabecera({ totalFavoritas }) {
  return (
    <header className="cabecera">
      <div className="cabecera-contenido">
        {/* Link de React Router funciona como un <a>, pero cambia de página sin recargar la web */}
        <Link to="/" className="logo">
          <span className="logo-icono" aria-hidden="true">
            🎬
          </span>
          <span className="logo-texto">
            Film<span>Picker</span>
          </span>
        </Link>

        <nav className="navegacion" aria-label="Navegación principal">
          {/* NavLink nos dice automáticamente si esa ruta está activa (isActive) */}
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-enlace activa' : 'nav-enlace')}
          >
            Inicio
          </NavLink>

          <NavLink
            to="/favoritas"
            className={({ isActive }) => (isActive ? 'nav-enlace activa' : 'nav-enlace')}
          >
            Favoritas
            {/* Este contador cambia en directo cuando el usuario marca o quita una favorita */}
            <span className="contador-badge">{totalFavoritas}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Cabecera
