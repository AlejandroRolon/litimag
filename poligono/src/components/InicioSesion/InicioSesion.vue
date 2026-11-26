<template>
  <div class="contenedor">
    <!-- Logo -->
    <div class="contenedor-logo">
      <img src="@/assets/LogoPoligono.webp" alt="Logo LITIMAG" class="logo">
    </div>

    <!-- Tarjeta Inicio Sesión -->
    <div class="tarjeta-inicio-sesion">
      <form id="formularioInicioSesion" novalidate @submit.prevent="manejarEnvio">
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

        <!-- Alerta Error Inicio Sesión -->
        <div class="alerta-error-inicio-sesion" id="alertaErrorInicioSesion" :class="{ mostrar: mostrarAlertaError }">
          <svg class="icono-alerta" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <span class="texto-alerta">Contraseña y/o correo incorrecto</span>
        </div>

        <!-- Casilla Recordarme -->
        <div class="casilla-formulario">
          <input type="checkbox" id="recordarme" name="recordarme" v-model="recordarme">
          <label for="recordarme" class="etiqueta-casilla">Recordarme</label>
        </div>

        <!-- Acciones -->
        <div class="acciones-formulario">
             <RouterLink to="/recoverPassword" class="enlace-olvide">
         ¿Olvidaste tu contraseña?
        </RouterLink>
          <button type="submit" class="boton-enviar" :disabled="cargando">
            {{ cargando ? 'INICIANDO...' : 'INICIAR SESIÓN' }}
          </button>
        </div>

        <!-- Banner Registro (movido al final) -->
        <div class="banner-registro">
          <p class="texto-banner">¿No tienes una cuenta?</p>
         <RouterLink to="/register" class="boton-registro">
          ¡Crea tu cuenta ahora!
        </RouterLink>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'

export default {
  name: 'InicioSesion',
  setup() {
    const correo = ref('')
    const contrasena = ref('')
    const recordarme = ref(false)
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

    const mostrarAlertaErrorInicioSesion = () => {
      mostrarAlertaError.value = true
      setTimeout(() => {
        mostrarAlertaError.value = false
      }, 5000)
    }

    const ocultarAlertaErrorInicioSesion = () => {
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

    const manejarEnvio = async () => {
      // Limpiar errores previos
      limpiarError('correo')
      limpiarError('contrasena')
      ocultarAlertaErrorInicioSesion()

      let hayErrores = false

      // Validar correo
      if (!correo.value.trim()) {
        mostrarError('correo', 'El correo electrónico es obligatorio.')
        hayErrores = true
      } else if (!validarCorreo(correo.value.trim())) {
        mostrarError('correo', 'Por favor, ingrese un correo electrónico válido.')
        hayErrores = true
      }

      // Validar contraseña
      if (!contrasena.value) {
        mostrarError('contrasena', 'La contraseña es obligatoria.')
        hayErrores = true
      }

      // Si hay errores de validación, detener envío
      if (hayErrores) {
        return
      }

      cargando.value = true

      try {
        // Aquí enviarías a tu backend
        console.log('Iniciando sesión...', {
          correo: correo.value,
          recordarme: recordarme.value,
        })

        // Simular llamada API
        // Reemplaza esto con tu lógica de autenticación real:

        // Ejemplo con fetch:
        /*
        const respuesta = await fetch('/api/inicio-sesion', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            correo: correo.value,
            contrasena: contrasena.value,
            recordarme: recordarme.value
          })
        })
        const datos = await respuesta.json()

        if (datos.exito) {
          // Guardar token si es necesario
          if (datos.token) {
            localStorage.setItem('token', datos.token)
          }

          // Redirigir al panel
          window.location.href = '/panel'
        } else {
          // Mostrar alerta error inicio sesión
          mostrarAlertaErrorInicioSesion()
        }
        */

        // Para demostración, simular un inicio de sesión fallido
        // Remover esto y descomentar el fetch arriba para implementación real

        // Simular retraso API
        setTimeout(() => {
          // Para demo: mostrar error (en app real, vendría del servidor)
          // Comentar la siguiente línea al conectar con backend real
          mostrarAlertaErrorInicioSesion()

          // Descomentar esto para redirección exitosa (cuando tengas backend real):
          // window.location.href = '/panel'
          cargando.value = false
        }, 800)

      } catch (error) {
        console.error('Error:', error)
        mostrarAlertaErrorInicioSesion()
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
        entradaContrasena.addEventListener('input', ocultarAlertaErrorInicioSesion)
      }
      if (entradaCorreo) {
        entradaCorreo.addEventListener('input', ocultarAlertaErrorInicioSesion)
      }
    })

    return {
      correo,
      contrasena,
      recordarme,
      mostrarAlertaError,
      cargando,
      manejarEnvio,
      alternarVisibilidadContrasena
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

/* Tarjeta Inicio Sesión */
.tarjeta-inicio-sesion {
  width: 100%;
  max-width: 448px;
  background-color: white;
  padding: 1rem;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
}

/* Banner Registro (ahora al final) */
.banner-registro {
  background-color: #fef3c7;
  border: 1px solid #fde68a;
  border-radius: 0.5rem;
  padding: 1rem;
  text-align: center;
  margin-top: 1rem;
}

.texto-banner {
  color: #78350f;
  font-weight: 500;
  font-size: 0.875rem;
  margin-bottom: 0.5rem;
}

.boton-registro {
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

.boton-registro:hover {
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

/* Alerta Error Inicio Sesión */
.alerta-error-inicio-sesion {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background-color: #fee2e2;
  border: 1px solid #fecaca;
  border-radius: 0.375rem;
  margin-bottom: 0.75rem;
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  transition: max-height 0.3s ease, opacity 0.3s ease, margin-bottom 0.3s ease, padding 0.3s ease;
}

.alerta-error-inicio-sesion.mostrar {
  max-height: 100px;
  opacity: 1;
  animation: deslizar-abajo 0.3s ease-out;
}

.icono-alerta {
  width: 20px;
  height: 20px;
  color: #dc2626;
  flex-shrink: 0;
}

.texto-alerta {
  font-size: 0.875rem;
  color: #dc2626;
  font-weight: 500;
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

/* Acciones Formulario */
.acciones-formulario {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 0.75rem;
}

.enlace-olvide {
  font-size: 0.875rem;
  color: #4b5563;
  text-decoration: underline;
  transition: color 0.2s;
}

.enlace-olvide:hover {
  color: #1f2937;
}

.enlace-olvide:focus {
  outline: 2px solid #6366f1;
  outline-offset: 2px;
  border-radius: 0.25rem;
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

@keyframes deslizar-abajo {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Diseño Responsivo */
@media (max-width: 640px) {
  .contenedor {
    padding: 1rem 0.5rem;
  }

  .tarjeta-inicio-sesion {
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

  .enlace-olvide {
    text-align: center;
    order: 2;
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
