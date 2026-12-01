import { useState } from 'react'

/**
 * COMPONENTE: Buscador
 * Es un formulario con un campo controlado y una validación antes de buscar.
 *
 * Recibe por props:
 * - onBuscar: función del padre (Inicio) a la que avisamos cuando el texto es válido.
 * - onLimpiar: función opcional para volver a ver las películas populares.
 * - hayBusqueda: booleano para saber si ya se hizo una búsqueda y mostrar el botón "Ver populares".
 */
function Buscador({ onBuscar, onLimpiar, hayBusqueda }) {
  // Estado para guardar lo que el usuario escribe en la caja de texto
  const [texto, setTexto] = useState('')
  // Estado para guardar el mensaje de error si el usuario intenta buscar algo inválido
  const [errorValidacion, setErrorValidacion] = useState('')

  // Esta función se ejecuta cada vez que el usuario pulsa una tecla en el input
  function manejarCambio(evento) {
    const nuevoTexto = evento.target.value
    setTexto(nuevoTexto)

    // Si había un mensaje de error visible y el usuario empieza a escribir, lo quitamos
    if (errorValidacion) {
      setErrorValidacion('')
    }
  }

  // Esta función se ejecuta cuando el usuario pulsa "Buscar" o presiona Enter
  function manejarEnvio(evento) {
    // Evitamos que el navegador recargue la página al enviar el formulario
    evento.preventDefault()

    const textoLimpio = texto.trim()

    // VALIDACIÓN 1: No dejar buscar si el campo está vacío
    if (textoLimpio === '') {
      setErrorValidacion('Escribe el título de una película antes de buscar.')
      return
    }

    // VALIDACIÓN 2: Pedir al menos 2 letras para evitar búsquedas sin sentido
    if (textoLimpio.length < 2) {
      setErrorValidacion('Escribe al menos 2 caracteres para poder buscar.')
      return
    }

    // Si todo está bien, limpiamos errores y avisamos al componente padre
    setErrorValidacion('')
    onBuscar(textoLimpio)
  }

  // Limpia la caja de texto y avisa al padre para volver a mostrar las populares
  function manejarLimpiar() {
    setTexto('')
    setErrorValidacion('')
    onLimpiar()
  }

  return (
    <div className="buscador-contenedor">
      <form className="buscador-formulario" onSubmit={manejarEnvio} noValidate>
        {/* Campo controlado: su valor siempre viene del estado "texto" de React */}
        <input
          type="text"
          className={`buscador-input ${errorValidacion ? 'con-error' : ''}`}
          placeholder="Busca una película (ej: Inception, Matrix, Toy Story)..."
          value={texto}
          onChange={manejarCambio}
          aria-label="Buscar película por título"
        />

        <button type="submit" className="boton-primario">
          Buscar
        </button>

        {/* Contenido condicional: este botón solo aparece si hay una búsqueda activa */}
        {hayBusqueda && (
          <button type="button" className="boton-secundario" onClick={manejarLimpiar}>
            Ver populares
          </button>
        )}
      </form>

      {/* Contenido condicional: solo mostramos el aviso rojo si hay algún error de validación */}
      {errorValidacion && (
        <p className="mensaje-validacion" role="alert">
          {errorValidacion}
        </p>
      )}
    </div>
  )
}

export default Buscador
