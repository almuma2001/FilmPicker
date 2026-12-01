import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Cabecera from './components/Cabecera'
import DetallePelicula from './pages/DetallePelicula'
import Favoritas from './pages/Favoritas'
import Inicio from './pages/Inicio'

// Nombre de la clave con la que guardamos las favoritas en el navegador
const CLAVE_STORAGE = 'filmpicker_favoritas'

/**
 * Lee las películas favoritas guardadas en localStorage al arrancar la web.
 * Usamos try/catch por si el navegador bloquea el almacenamiento o hay datos corruptos.
 */
function cargarFavoritasGuardadas() {
  try {
    const textoGuardado = localStorage.getItem(CLAVE_STORAGE)
    return textoGuardado ? JSON.parse(textoGuardado) : []
  } catch {
    return []
  }
}

/**
 * COMPONENTE PRINCIPAL: App
 * Centraliza el estado de las películas favoritas para compartirlo entre todas las páginas
 * y define las rutas de la aplicación con React Router.
 */
function App() {
  // Estado global de favoritas: se inicia leyendo lo que hubiera en localStorage
  const [favoritas, setFavoritas] = useState(cargarFavoritasGuardadas)

  // Cada vez que cambia la lista de favoritas, la guardamos automáticamente en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(favoritas))
    } catch {
      // Si el navegador no permite guardar en localStorage, la app sigue funcionando en memoria
    }
  }, [favoritas])

  /**
   * Añade una película a favoritas si no estaba, o la quita si ya estaba guardada.
   * Esta función se pasa como prop a las páginas y tarjetas para que puedan avisar al pulsar el botón.
   */
  function alternarFavorita(pelicula) {
    setFavoritas((listaActual) => {
      const yaExiste = listaActual.some((item) => item.id === pelicula.id)

      if (yaExiste) {
        // filter crea un nuevo array sin la película que queremos quitar
        return listaActual.filter((item) => item.id !== pelicula.id)
      }

      // Guardamos solo los campos necesarios para mostrar la tarjeta en Favoritas
      const nuevaFavorita = {
        id: pelicula.id,
        title: pelicula.title,
        poster_path: pelicula.poster_path,
        release_date: pelicula.release_date,
        vote_average: pelicula.vote_average,
      }

      return [nuevaFavorita, ...listaActual]
    })
  }

  return (
    <>
      {/* La cabecera se ve siempre en todas las páginas */}
      <Cabecera totalFavoritas={favoritas.length} />

      <main className="contenedor">
        {/* Routes elige qué página mostrar según la dirección URL actual */}
        <Routes>
          <Route
            path="/"
            element={<Inicio favoritas={favoritas} onToggleFavorita={alternarFavorita} />}
          />
          <Route
            path="/favoritas"
            element={
              <Favoritas favoritas={favoritas} onToggleFavorita={alternarFavorita} />
            }
          />
          <Route
            path="/pelicula/:id"
            element={
              <DetallePelicula
                favoritas={favoritas}
                onToggleFavorita={alternarFavorita}
              />
            }
          />
        </Routes>
      </main>

      <footer className="pie">
        FilmPicker · Datos proporcionados por la API pública de TMDB
      </footer>
    </>
  )
}

export default App
