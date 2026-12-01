# Registro de uso de IA - FilmPicker (React)

## 1. Herramienta utilizada
- **Google Gemini:** usada como apoyo constante tanto para entender cómo funciona React (que no habíamos dado todavía en profundidad) como para ir resolviendo dudas sobre cada parte del proyecto y añadir comentarios claros con los que estudiar el código.

---

## 2. Para qué la hemos usado
En general, fuimos consultando a Gemini para entender y construir **cada función y apartado que necesitábamos crear** en la web:
- **Estructura y componentes:** aprender a dividir la aplicación en componentes propios (`Cabecera`, `Buscador`, `Filtros`, `ListaPeliculas`, `TarjetaPelicula`) y comunicarlos de padre a hijo y de hijo a padre mediante `props`.
- **Conexión con la API de TMDB:** entender cómo hacer peticiones con `fetch`, `async/await` y `useEffect` para traer las películas populares, los géneros, las búsquedas y la ficha de detalle.
- **Buscador con validación y filtros:** crear un formulario controlado con `useState` que avise si se busca en vacío, y aplicar filtros por género, nota mínima y ordenación sin modificar el array original.
- **Navegación entre páginas:** configurar **React Router** (`/`, `/favoritas` y `/pelicula/:id`) con `Link`, `NavLink`, `useParams` y `useNavigate`.
- **Persistencia de favoritas:** guardar y leer las películas favoritas en `localStorage` para que no se pierdan al recargar.
- **Comentarios y guía de estudio:** pedir explicaciones sencillas dentro de cada archivo para comprender el código y prepararnos la defensa en clase.

---

## 3. Qué tuvimos que corregir o ajustar durante el desarrollo
- **Aviso de `key` en consola:** Al principio pintamos la lista con `.map()` sin poner `key` en `<TarjetaPelicula />` y React mostraba una advertencia en la consola del navegador. Lo corregimos añadiendo `key={pelicula.id}`.
- **Películas sin imagen en TMDB:** Al buscar ciertos títulos, algunas películas devolvían `poster_path: null` y se veía un icono de imagen rota. Añadimos una condición en `TarjetaPelicula` y `DetallePelicula` para mostrar un recuadro alternativo con el texto *"Sin imagen disponible"*.
- **Diferencia de datos entre la lista y el detalle:** El endpoint de detalle de TMDB devuelve campos distintos al de búsqueda; en `App.jsx` normalizamos el objeto que guardamos en `localStorage` para que las tarjetas en `/favoritas` siempre tengan los campos que necesitan.
- **Botón "Volver" en el detalle:** Si alguien abría directamente una URL de película, `navigate(-1)` no tenía historial previo dentro de la app, así que añadimos una comprobación para volver al inicio `/` si no hay historial.
- **Ajustes visuales en CSS:** Al cambiar la tipografía a `Courier Prime`, los botones de las tarjetas se partían en dos líneas y el editor marcaba un aviso en `-webkit-line-clamp`; ajustamos el ancho de las tarjetas, añadimos `white-space: nowrap` y la propiedad estándar `line-clamp: 2`.
