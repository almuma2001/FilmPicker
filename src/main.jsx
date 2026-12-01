import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// Punto de entrada de React: busca el <div id="root"> en index.html y pinta ahí nuestra app.
// Envolvemos <App /> con <BrowserRouter> para que funcionen las rutas (/favoritas, /pelicula/:id).
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
