// ============================================================================
// CONFIGURACIÓN Y CONEXIÓN CON LA API DE TMDB (The Movie Database)
// ============================================================================
// Aquí guardamos la clave y las funciones para pedir datos de películas a TMDB.
// Así no tenemos que repetir las direcciones web ni la API Key por todo el proyecto.

const API_KEY = 'e734007c44dda8066cb60d403c65dd20'
const URL_BASE = 'https://api.themoviedb.org/3'

// Direcciones base para las imágenes (póster de tarjeta y fondo en el detalle)
export const URL_POSTER = 'https://image.tmdb.org/t/p/w500'
export const URL_FONDO = 'https://image.tmdb.org/t/p/w1280'

/**
 * Función auxiliar compartida para hacer cualquier petición a TMDB.
 * Recibe el tramo final de la URL (por ejemplo "/movie/popular")
 * y parámetros extra si hacen falta (como el texto de búsqueda).
 */
async function pedirATmdb(endpoint, parametrosExtra = '') {
  // Construimos la URL completa añadiendo nuestra clave y el idioma en español
  const url = `${URL_BASE}${endpoint}?api_key=${API_KEY}&language=es-ES${parametrosExtra}`

  // Hacemos la petición a internet con fetch y esperamos la respuesta
  const respuesta = await fetch(url)

  // Si el servidor responde con un error (por ejemplo 401 clave mal o 404 no encontrado),
  // lanzamos un error para que el componente lo capture y muestre un aviso al usuario.
  if (!respuesta.ok) {
    throw new Error('No se pudo conectar con la base de datos de películas (TMDB).')
  }

  // Convertimos la respuesta de texto JSON a un objeto de JavaScript normal
  return await respuesta.json()
}

/**
 * Trae las películas más populares del momento (para mostrar algo al entrar).
 */
export async function obtenerPeliculasPopulares() {
  const datos = await pedirATmdb('/movie/popular', '&page=1')
  return datos.results
}

/**
 * Busca películas por título en TMDB.
 * encodeURIComponent evita fallos si el usuario escribe espacios, tildes o signos raros.
 */
export async function buscarPeliculas(texto) {
  const textoSeguro = encodeURIComponent(texto.trim())
  const datos = await pedirATmdb('/search/movie', `&query=${textoSeguro}&page=1`)
  return datos.results
}

/**
 * Obtiene toda la información de una sola película usando su ID único.
 */
export async function obtenerDetallePelicula(id) {
  return await pedirATmdb(`/movie/${id}`)
}

/**
 * Trae la lista oficial de géneros de cine en español (Acción, Comedia, Drama, etc.).
 */
export async function obtenerGeneros() {
  const datos = await pedirATmdb('/genre/movie/list')
  return datos.genres
}
