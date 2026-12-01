/**
 * COMPONENTE: Filtros
 * Permite filtrar por género, nota mínima y ordenar las películas que ya tenemos cargadas.
 *
 * Recibe por props (datos de padre a hijo):
 * - generos: array de géneros que vienen de TMDB para rellenar el desplegable.
 * - generoSeleccionado: ID del género elegido o "todos".
 * - notaMinima: valor actual del filtro de nota ("0", "6", "7" u "8").
 * - orden: criterio actual de ordenación ("defecto", "nota" o "recientes").
 * - totalMostradas: cuántas películas cumplen el filtro ahora mismo.
 *
 * Avisa al padre mediante funciones (aviso de hijo a padre):
 * - onCambiarGenero, onCambiarNota, onCambiarOrden y onReiniciar.
 */
function Filtros({
  generos,
  generoSeleccionado,
  notaMinima,
  orden,
  totalMostradas,
  onCambiarGenero,
  onCambiarNota,
  onCambiarOrden,
  onReiniciar,
}) {
  // Comprobamos si hay algún filtro distinto al de por defecto
  const hayFiltrosActivos =
    generoSeleccionado !== 'todos' || notaMinima !== '0' || orden !== 'defecto'

  return (
    <div className="filtros-barra">
      <div className="filtros-controles">
        <label className="filtro-grupo">
          <span>Género</span>
          <select
            className="filtro-select"
            value={generoSeleccionado}
            onChange={(evento) => onCambiarGenero(evento.target.value)}
          >
            <option value="todos">Todos los géneros</option>
            {/* Generamos las opciones desde el array de géneros con su key única */}
            {generos.map((genero) => (
              <option key={genero.id} value={genero.id}>
                {genero.name}
              </option>
            ))}
          </select>
        </label>

        <label className="filtro-grupo">
          <span>Nota mínima</span>
          <select
            className="filtro-select"
            value={notaMinima}
            onChange={(evento) => onCambiarNota(evento.target.value)}
          >
            <option value="0">Todas</option>
            <option value="6">★ 6 o más</option>
            <option value="7">★ 7 o más</option>
            <option value="8">★ 8 o más</option>
          </select>
        </label>

        <label className="filtro-grupo">
          <span>Ordenar por</span>
          <select
            className="filtro-select"
            value={orden}
            onChange={(evento) => onCambiarOrden(evento.target.value)}
          >
            <option value="defecto">Orden original</option>
            <option value="nota">Mejor valoradas</option>
            <option value="recientes">Más recientes</option>
          </select>
        </label>

        {/* Contenido condicional: solo enseñamos el botón si el usuario ha tocado algún filtro */}
        {hayFiltrosActivos && (
          <button type="button" className="boton-secundario filtro-limpiar" onClick={onReiniciar}>
            Quitar filtros
          </button>
        )}
      </div>

      <span className="filtro-contador">
        Mostrando {totalMostradas} {totalMostradas === 1 ? 'película' : 'películas'}
      </span>
    </div>
  )
}

export default Filtros
