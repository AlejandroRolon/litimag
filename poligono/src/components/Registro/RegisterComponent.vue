<template>
  <div class="contenedor">
    <!-- Logo -->
    <div class="contenedor-logo">
      <img src="@/assets/LogoPoligono.webp" alt="Logo Polígono" class="logo">
    </div>

    <!-- Tarjeta Registro -->
    <div class="tarjeta-registro">
      <form id="formularioRegistro" novalidate @submit.prevent="manejarEnvio">
        <!-- Campo Correo Electrónico -->
        <div class="grupo-formulario">
          <label for="correo" class="etiqueta-formulario">Correo electrónico</label>
          <input
            type="email"
            id="correo"
            name="correo"
            class="entrada-formulario"
            v-model="correo"
            required
          >
          <div class="mensaje-error" id="correoError"></div>
        </div>

        <!-- Campo Primer Nombre -->
        <div class="grupo-formulario">
          <label for="primerNombre" class="etiqueta-formulario">Primer nombre</label>
          <input
            type="text"
            id="primerNombre"
            name="primerNombre"
            class="entrada-formulario"
            v-model="primerNombre"
            required
          >
          <div class="mensaje-error" id="primerNombreError"></div>
        </div>

        <!-- Campo Segundo Nombre (Opcional) -->
        <div class="grupo-formulario">
          <label for="segundoNombre" class="etiqueta-formulario">Segundo nombre (Opcional)</label>
          <input
            type="text"
            id="segundoNombre"
            name="segundoNombre"
            class="entrada-formulario"
            v-model="segundoNombre"
          >
        </div>

        <!-- Campo Primer Apellido -->
        <div class="grupo-formulario">
          <label for="primerApellido" class="etiqueta-formulario">Primer apellido</label>
          <input
            type="text"
            id="primerApellido"
            name="primerApellido"
            class="entrada-formulario"
            v-model="primerApellido"
            required
          >
          <div class="mensaje-error" id="primerApellidoError"></div>
        </div>

        <!-- Campo Segundo Apellido (Opcional) -->
        <div class="grupo-formulario">
          <label for="segundoApellido" class="etiqueta-formulario">Segundo apellido (Opcional)</label>
          <input
            type="text"
            id="segundoApellido"
            name="segundoApellido"
            class="entrada-formulario"
            v-model="segundoApellido"
          >
        </div>

        <!-- Campo Contraseña -->
        <div class="grupo-formulario">
          <label for="contrasena" class="etiqueta-formulario">Contraseña</label>
          <div class="envoltorio-contrasena">
            <input
              type="password"
              id="contrasena"
              name="contrasena"
              class="entrada-formulario"
              v-model="contrasena"
              required
            >
            <button type="button" class="alternar-contrasena" id="alternarContrasena" @click="alternarVisibilidadContrasena">
              <svg class="icono-ojo" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </button>
          </div>
          <div class="mensaje-error" id="contrasenaError"></div>
        </div>

        <!-- Campo Confirmar Contraseña -->
        <div class="grupo-formulario">
  <label for="confirmarContrasena" class="etiqueta-formulario">Confirmar contraseña</label>

  <div class="envoltorio-contrasena">
    <input
      type="password"
      id="confirmarContrasena"
      name="confirmarContrasena"
      class="entrada-formulario"
      v-model="confirmarContrasena"
      required
    >

    <!-- Botón para alternar visibilidad -->
    <button
      type="button"
      class="alternar-contrasena"
      @click="alternarVisibilidadConfirmar"
    >
      <svg class="icono-ojo" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      </svg>
    </button>
  </div>

  <div class="mensaje-error" id="confirmarContrasenaError"></div>
</div>

        <!-- Casilla Términos y Condiciones 
        <div class="casilla-formulario">
          <input type="checkbox" id="terminos" name="terminos" v-model="terminos">
          <label for="terminos" class="etiqueta-casilla">Acepto los <a href="/terminos" target="_blank">términos y condiciones</a></label>
        </div>
        -->

        <!-- Acciones -->
        <div class="acciones-formulario">
          <button type="submit" class="boton-enviar" :disabled="cargando">
            {{ cargando ? 'REGISTRANDO...' : 'REGISTRARSE' }}
          </button>
        </div>

        <!-- Banner Inicio Sesión -->
        <div class="banner-inicio-sesion">
          <RouterLink to="/login" class="enlace-olvide">
            ¿Ya tienes una cuenta?
          </RouterLink>
      </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'

export default {
  name: 'RegisterComponent',
  setup() {
    const correo = ref('')
    const primerNombre = ref('')
    const segundoNombre = ref('')
    const primerApellido = ref('')
    const segundoApellido = ref('')
    const contrasena = ref('')
    const confirmarContrasena = ref('')
    const mostrarAlertaError = ref(false)
    const cargando = ref(false)

    const validarCorreo = (correo) => {
      const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return regexCorreo.test(correo)
    }

    const mostrarError = (idEntrada, mensaje) => {
      const entrada = document.getElementById(idEntrada)
      const elementoError = document.getElementById(idEntrada + 'Error')

      if (entrada && elementoError) {
        entrada.classList.add('error')
        elementoError.textContent = mensaje
        elementoError.classList.add('mostrar')

        // Remover estilo error cuando el usuario empiece a escribir
        entrada.addEventListener('input', function handler() {
          entrada.classList.remove('error')
          elementoError.classList.remove('mostrar')
          entrada.removeEventListener('input', handler)
        })
      }
    }

    const limpiarError = (idEntrada) => {
      const entrada = document.getElementById(idEntrada)
      const elementoError = document.getElementById(idEntrada + 'Error')

      if (entrada && elementoError) {
        entrada.classList.remove('error')
        elementoError.classList.remove('mostrar')
      }
    }

    const mostrarAlertaErrorRegistro = () => {
      mostrarAlertaError.value = true
      setTimeout(() => {
        mostrarAlertaError.value = false
      }, 5000)
    }

    const ocultarAlertaErrorRegistro = () => {
      mostrarAlertaError.value = false
    }

    const alternarVisibilidadContrasena = () => {
      const entradaContrasena = document.getElementById('contrasena')
      const icono = document.querySelector('.icono-ojo')

      if (entradaContrasena) {
        const tipo = entradaContrasena.getAttribute('type') === 'password' ? 'text' : 'password'
        entradaContrasena.setAttribute('type', tipo)

        // Actualizar icono
        if (icono && tipo === 'text') {
          icono.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>'
        } else if (icono) {
          icono.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>'
        }
      }
    }

    const alternarVisibilidadConfirmar = () => {
  const entrada = document.getElementById('confirmarContrasena')
  const icono = entrada.parentElement.querySelector('.icono-ojo')

  if (entrada) {
    const tipo = entrada.getAttribute('type') === 'password' ? 'text' : 'password'
    entrada.setAttribute('type', tipo)

    // Actualizar icono
    if (icono && tipo === 'text') {
      icono.innerHTML = `
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
        <line x1="1" y1="1" x2="23" y2="23"></line>`
    } else if (icono) {
      icono.innerHTML = `
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>`
    }
  }
}


    const manejarEnvio = async () => {
      // Limpiar errores previos
      limpiarError('correo')
      limpiarError('primerNombre')
      limpiarError('primerApellido')
      limpiarError('contrasena')
      limpiarError('confirmarContrasena')
      ocultarAlertaErrorRegistro()

      let hayErrores = false

      // Validar correo
      if (!correo.value.trim()) {
        mostrarError('correo', 'El correo electrónico es obligatorio.')
        hayErrores = true
      } else if (!validarCorreo(correo.value.trim())) {
        mostrarError('correo', 'Por favor, ingrese un correo electrónico válido.')
        hayErrores = true
      }

      // Validar primer nombre
      if (!primerNombre.value.trim()) {
        mostrarError('primerNombre', 'El primer nombre es obligatorio.')
        hayErrores = true
      }

      // Validar primer apellido
      if (!primerApellido.value.trim()) {
        mostrarError('primerApellido', 'El primer apellido es obligatorio.')
        hayErrores = true
      }

      // Validar contraseña
      if (!contrasena.value) {
        mostrarError('contrasena', 'La contraseña es obligatoria.')
        hayErrores = true
      } else if (contrasena.value.length < 6) {
        mostrarError('contrasena', 'La contraseña debe tener al menos 6 caracteres.')
        hayErrores = true
      }

      // Validar confirmar contraseña
      if (!confirmarContrasena.value) {
        mostrarError('confirmarContrasena', 'Debe confirmar la contraseña.')
        hayErrores = true
      } else if (contrasena.value !== confirmarContrasena.value) {
        mostrarError('confirmarContrasena', 'Las contraseñas no coinciden.')
        hayErrores = true
      }

     /* Validar términos
      if (!terminos.value) {
        alert('Debe aceptar los términos y condiciones.')
        hayErrores = true
      }
        */
      
       

      // Si hay errores de validación, detener envío
      if (hayErrores) {
        return
      }

      cargando.value = true

      try {
        // Aquí enviarías a tu backend
        console.log('Registrando...', {
          correo: correo.value,
          primerNombre: primerNombre.value,
          segundoNombre: segundoNombre.value,
          primerApellido: primerApellido.value,
          segundoApellido: segundoApellido.value,
        })

        // Simular llamada API
        // Reemplaza esto con tu lógica de autenticación real:

        // Ejemplo con fetch:
        /*
        const respuesta = await fetch('/api/registro', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            correo: correo.value,
            primerNombre: primerNombre.value,
            segundoNombre: segundoNombre.value,
            primerApellido: primerApellido.value,
            segundoApellido: segundoApellido.value,
            contrasena: contrasena.value
          })
        })
        const datos = await respuesta.json()

        if (datos.exito) {
          // Redirigir al panel o login
          window.location.href = '/login'
        } else {
          // Mostrar alerta error registro
          mostrarAlertaErrorRegistro()
        }
        */

        // Para demostración, simular un registro fallido
        // Remover esto y descomentar el fetch arriba para implementación real

        // Simular retraso API
        setTimeout(() => {
          // Para demo: mostrar error (en app real, vendría del servidor)
          // Comentar la siguiente línea al conectar con backend real
          mostrarAlertaErrorRegistro()

          // Descomentar esto para redirección exitosa (cuando tengas backend real):
          // window.location.href = '/login'
          cargando.value = false
        }, 800)

      } catch (error) {
        console.error('Error:', error)
        mostrarAlertaErrorRegistro()
        cargando.value = false
      }
    }

    onMounted(() => {
      // Agregar estilos foco e interacciones entrada
      const entradas = document.querySelectorAll('.entrada-formulario')
      entradas.forEach(entrada => {
        entrada.addEventListener('focus', () => {
          entrada.classList.add('enfocado')
        })

        entrada.addEventListener('blur', () => {
          entrada.classList.remove('enfocado')
        })
      })

      // Ocultar alerta error cuando el usuario empiece a escribir
      const entradaContrasena = document.getElementById('contrasena')
      const entradaCorreo = document.getElementById('correo')

      if (entradaContrasena) {
        entradaContrasena.addEventListener('input', ocultarAlertaErrorRegistro)
      }
      if (entradaCorreo) {
        entradaCorreo.addEventListener('input', ocultarAlertaErrorRegistro)
      }
    })

    return {
      correo,
      primerNombre,
      segundoNombre,
      primerApellido,
      segundoApellido,
      contrasena,
      confirmarContrasena,
      mostrarAlertaError,
      cargando,
      manejarEnvio,
      alternarVisibilidadContrasena,
      alternarVisibilidadConfirmar
    }
  }
}
</script>

<style>

@import url('https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap');

* {
  font-family: 'Figtree', sans-serif !important;
}
</style>


<style scoped>
/* Reset y Estilos Base */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Figtree', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background-color: #f5f5f5;
  color: #1f2937;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Contenedor */
.contenedor {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.5rem 1rem;
}

/* Logo */
.contenedor-logo {
  margin-bottom: 1rem;
}

.logo {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
}

/* Tarjeta Registro */
.tarjeta-registro {
  width: 100%;
  max-width: 448px;
  background-color: white;
  padding: 1rem;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
}



.banner-inicio-sesion {
  text-align: center;
  width: 100%;
  margin-top: 0.5rem;
}

.enlace-olvide {
  display: inline-block;
  font-size: 0.875rem;
  color: #4b5563;
  text-decoration: underline;
  transition: color 0.2s;
}

.enlace-olvide:hover {
  color: #000000;
}

.boton-inicio-sesion {
  display: inline-block;
  background-color: #f97316;
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 0.375rem;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.875rem;
  transition: background-color 0.3s ease;
}

.boton-inicio-sesion:hover {
  background-color: #ea580c;
}

/* Grupos Formulario */
.grupo-formulario {
  margin-bottom: 0.5rem;
}

.etiqueta-formulario {
  display: block;
  font-weight: 500;
  font-size: 0.875rem;
  color: #374151;
  margin-bottom: 0.25rem;
}

.entrada-formulario {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid #c7d2fe;
  border-radius: 0.375rem;
  font-size: 1rem;
  color: #1f2937;
  background-color: white;
  transition: border-color 0.2s, box-shadow 0.2s;
  outline: none;
}

.entrada-formulario:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.entrada-formulario.error {
  border-color: #ef4444;
  animation: sacudir 0.4s ease-in-out;
}

.entrada-formulario.error:focus {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

/* Envoltorio Contraseña */
.envoltorio-contrasena {
  position: relative;
}

.envoltorio-contrasena .entrada-formulario {
  padding-right: 2.5rem;
}

.alternar-contrasena {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: #6b7280;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;
}

.alternar-contrasena:hover {
  color: #374151;
}

.icono-ojo {
  width: 20px;
  height: 20px;
}

/* Mensajes Error */
.mensaje-error {
  min-height: 20px;
  margin-top: 0.125rem;
  font-size: 0.75rem;
  color: #ef4444;
  opacity: 0;
  transform: translateY(-5px);
  transition: opacity 0.3s, transform 0.3s;
}

.mensaje-error.mostrar {
  opacity: 1;
  transform: translateY(0);
}

/* Casilla */
.casilla-formulario {
  display: flex;
  align-items: center;
  margin-top: 0.75rem;
  margin-bottom: 0.75rem;
}

.casilla-formulario input[type="checkbox"] {
  width: 1rem;
  height: 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.25rem;
  cursor: pointer;
  margin-right: 0.5rem;
}

.etiqueta-casilla {
  font-size: 0.875rem;
  color: #4b5563;
  cursor: pointer;
  user-select: none;
}

.etiqueta-casilla a {
  color: #4b5563;
  text-decoration: underline;
}

.etiqueta-casilla a:hover {
  color: #1f2937;
}

/* Acciones Formulario */
.acciones-formulario {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 0.75rem;
}

.boton-enviar {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  background-color: #1f2937;
  color: white;
  border: none;
  border-radius: 0.375rem;
  font-weight: 600;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
  width: 100%;
  justify-content: center;
}

.boton-enviar:hover:not(:disabled) {
  background-color: #374151;
}

.boton-enviar:focus {
  background-color: #374151;
  outline: 2px solid #6366f1;
  outline-offset: 2px;
}

.boton-enviar:active {
  background-color: #111827;
}

.boton-enviar:disabled {
  background-color: #9ca3af;
  cursor: not-allowed;
}

/* Animaciones */
@keyframes sacudir {
  0%, 100% {
    transform: translateX(0);
  }
  10%, 30%, 50%, 70%, 90% {
    transform: translateX(-5px);
  }
  20%, 40%, 60%, 80% {
    transform: translateX(5px);
  }
}

/* Diseño Responsivo */
@media (max-width: 640px) {
  .contenedor {
    padding: 1rem 0.5rem;
  }

  .tarjeta-registro {
    padding: 1rem;
  }

  .logo {
    width: 100px;
    height: 100px;
  }

  .acciones-formulario {
    flex-direction: column;
    align-items: stretch;
    gap: 0.5rem;
  }

  .boton-enviar {
    order: 1;
    width: 100%;
    justify-content: center;
  }
}

@media (min-width: 641px) {
  .contenedor {
    justify-content: center;
  }
}
</style>
