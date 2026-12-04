# FilmPicker - Buscador de Películas (React)

## 🌐 Web publicada

**https://film-picker-five.vercel.app**

Desplegada en Vercel: se actualiza automáticamente con cada `git push` a `main`.

## Autores
- **Álvaro Muñoz Martínez**
- **Juan Diego Borrego Ramos**

## Tema y qué hace la web
**FilmPicker** es una aplicación web de búsqueda y consulta de películas conectada a la API pública de **TMDB (The Movie Database)**.

Funcionalidades principales:
- Muestra las películas populares del momento al entrar.
- Permite buscar películas por título mediante un formulario controlado con validación (avisa si está vacío o tiene menos de 2 letras).
- Incluye filtros simples por género, nota mínima y ordenación.
- Muestra la ficha detallada de cada película en su propia ruta (`/pelicula/:id`) usando **React Router**.
- Permite guardar y quitar películas favoritas con un contador en vivo en la cabecera y persistencia en `localStorage`.
- Diseño oscuro propio adaptado tanto a ordenador como a móvil.

## Cómo arrancarla en local

1. Clona el repositorio y entra en la carpeta del proyecto:
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd FilmPicker
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abre en el navegador la dirección que te indique la terminal (normalmente `http://localhost:5173`).

## Captura de pantalla

![Captura de FilmPicker](./captura.jpg)
