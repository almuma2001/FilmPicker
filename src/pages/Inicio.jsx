import { useEffect, useState } from 'react'
import Buscador from '../components/Buscador'
import Filtros from '../components/Filtros'
import ListaPeliculas from '../components/ListaPeliculas'
import {
  buscarPeliculas,
  obtenerGeneros,
  obtenerPeliculasPopulares,
} from '../config/tmdb'

/**
 * PÁGINA: Inicio
 * Es la pantalla principal. Al abrirse carga las películas populares de TMDB
 * y permite buscar películas y aplicar filtros simples.
 */
function Inicio({ favoritas, onToggleFavorita }) {
  // Lista de películas que recibimos desde TMDB
  const [peliculas, setPeliculas] = useState([])
  // Lista de géneros de TMDB para el desplegable del filtro
  const [generos, setGeneros] = useState([])
  // Indica si estamos esperando respuesta de la API para mostrar "Cargando..."
  const [cargando, setCargando] = useState(true)
  // Guarda un mensaje si falla la conexión con TMDB
  const [error, setError] = useState('')
  // Guarda el texto de la última búsqueda (si está vacío, estamos viendo populares)
  const [terminoBuscado, setTerminoBuscado] = useState('')

  // Estados para los filtros simples (género, nota mínima y ordenación)
  const [generoSeleccionado, setGeneroSeleccionado] = useState('todos')
  const [notaMinima, setNotaMinima] = useState('0')
  const [orden, setOrden] = useState('defecto')

  // Reinicia todos los filtros a su valor inicial
  function reiniciarFiltros() {
    setGeneroSeleccionado('todos')
    setNotaMinima('0')
    setOrden('defecto')
  }

  // Función reutilizable para pedir las películas populares a TMDB
  async function cargarPopulares() {
    try {
      setCargando(true)
      setError('')
      setTerminoBuscado('')
      reiniciarFiltros()
      const resultados = await obtenerPeliculasPopulares()
      setPeliculas(resultados)
    } catch (err) {
      setError(err.message || 'Ha ocurrido un error al cargar las películas.')
    } finally {
      setCargando(false)
    }
  }

  // useEffect con [] al final se ejecuta UNA sola vez cuando la página aparece por primera vez
  useEffect(() => {
    cargarPopulares()

    // Pedimos también la lista de géneros para el desplegable de filtros
    async function cargarGeneros() {
      try {
        const listaGeneros = await obtenerGeneros()
        setGeneros(listaGeneros)
      } catch {
        // Si falla la carga de géneros, la web sigue funcionando con el resto de opciones
      }
    }

    cargarGeneros()
  }, [])

  // Esta función la llama el componente hijo <Buscador /> cuando el formulario es válido
  async function manejarBusqueda(texto) {
    try {
      setCargando(true)
      setError('')
      setTerminoBuscado(texto)
      reiniciarFiltros()
      const resultados = await buscarPeliculas(texto)
      setPeliculas(resultados)
    } catch (err) {
      setError(err.message || 'Error al buscar películas en TMDB.')
    } finally {
      setCargando(false)
    }
  }

  // Calculamos las películas que se van a mostrar aplicando los filtros y el orden.
  // Usamos [...peliculas] para hacer una copia y no modificar el array original al ordenar.
  const peliculasFiltradas = [...peliculas]
    .filter((pelicula) => {
      const cumpleNota = (pelicula.vote_average || 0) >= Number(notaMinima)
      const cumpleGenero =
        generoSeleccionado === 'todos' ||
        (pelicula.genre_ids && pelicula.genre_ids.includes(Number(generoSeleccionado)))

      return cumpleNota && cumpleGenero
    })
    .sort((a, b) => {
      if (orden === 'nota') {
        return (b.vote_average || 0) - (a.vote_average || 0)
      }
      if (orden === 'recientes') {
        return (b.release_date || '').localeCompare(a.release_date || '')
      }
      return 0
    })

  return (
    <div>
      <section className="hero">
        <h1>Descubre tu próxima película</h1>
        <p>
          Busca títulos en el catálogo de TMDB, consulta su ficha completa y guarda tus
          favoritas.
        </p>

        {/* Pasamos las funciones al hijo para recibir su aviso cuando busque o limpie */}
        <Buscador
          onBuscar={manejarBusqueda}
          onLimpiar={cargarPopulares}
          hayBusqueda={terminoBuscado !== ''}
        />
      </section>

      <div className="seccion-titulo-fila">
        <h2 className="seccion-titulo">
          {terminoBuscado
            ? `Resultados para "${terminoBuscado}"`
            : 'Películas populares ahora'}
        </h2>
      </div>

      {/* Mostramos la barra de filtros cuando ya hay películas cargadas */}
      {!cargando && !error && peliculas.length > 0 && (
        <Filtros
          generos={generos}
          generoSeleccionado={generoSeleccionado}
          notaMinima={notaMinima}
          orden={orden}
          totalMostradas={peliculasFiltradas.length}
          onCambiarGenero={setGeneroSeleccionado}
          onCambiarNota={setNotaMinima}
          onCambiarOrden={setOrden}
          onReiniciar={reiniciarFiltros}
        />
      )}

      {/* CONTENIDO CONDICIONAL: según el estado actual mostramos una cosa u otra */}
      {cargando && (
        <div className="estado-caja">
          <h2>Cargando películas...</h2>
          <p>Conectando con TMDB para traer los datos.</p>
        </div>
      )}

      {!cargando && error && (
        <div className="estado-caja error">
          <h2>Algo ha fallado</h2>
          <p>{error}</p>
          <button type="button" className="boton-primario" onClick={cargarPopulares}>
            Reintentar
          </button>
        </div>
      )}

      {!cargando && !error && peliculas.length === 0 && (
        <div className="estado-caja">
          <h2>No se encontraron películas</h2>
          <p>
            No hay resultados para &quot;{terminoBuscado}&quot;. Prueba con otro título o
            vuelve a las populares.
          </p>
          <button type="button" className="boton-primario" onClick={cargarPopulares}>
            Ver películas populares
          </button>
        </div>
      )}

      {/* Si hay películas de la API pero ninguna pasa los filtros activos */}
      {!cargando && !error && peliculas.length > 0 && peliculasFiltradas.length === 0 && (
        <div className="estado-caja">
          <h2>Ninguna película cumple esos filtros</h2>
          <p>Prueba a cambiar el género o bajar la nota mínima para ver más resultados.</p>
          <button type="button" className="boton-primario" onClick={reiniciarFiltros}>
            Quitar filtros
          </button>
        </div>
      )}

      {!cargando && !error && peliculasFiltradas.length > 0 && (
        <ListaPeliculas
          peliculas={peliculasFiltradas}
          favoritas={favoritas}
          onToggleFavorita={onToggleFavorita}
        />
      )}
    </div>
  )
}

export default Inicio
