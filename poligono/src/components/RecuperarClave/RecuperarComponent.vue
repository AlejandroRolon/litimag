<template>
  <div class="contenedor">
    <!-- Logo -->
    <div class="contenedor-logo">
      <img src="@/assets/LogoPoligono.webp" alt="Logo Polígono" class="logo">
    </div>

    <!-- Tarjeta Recuperar -->
    <div class="tarjeta-recuperar">
      <div class="mb-4 text-sm fixed-color-text">
        ¿Olvidaste tu contraseña? No hay problema. Simplemente ingresa tu dirección de correo electrónico
        y te enviaremos un enlace para restablecer tu contraseña.
      </div>

      <!-- CORREGIDO: novalidate -->
      <form @submit.prevent="enviarRestablecimiento" novalidate>

        <!-- Campo Correo Electrónico -->
        <div class="grupo-formulario">
          <label for="email" class="etiqueta-formulario">Correo electrónico</label>

          <input
            type="text"
            id="email"
            class="entrada-formulario"
            v-model="email"
          >

          <div class="mensaje-error" id="emailError"></div>
        </div>

        <!-- Error general -->
        <div v-if="error" class="alerta-error-inicio-sesion mostrar">
          <svg class="icono-alerta" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <span class="texto-alerta">{{ error }}</span>
        </div>

        <!-- Botón -->
        <div class="acciones-formulario">
          <button type="submit" class="boton-enviar" :disabled="cargando">
            {{ cargando ? 'ENVIANDO...' : 'ENVIAR ENLACE PARA RESTABLECER CONTRASEÑA' }}
          </button>
        </div>

      </form>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'

export default {
  setup() {
    const email = ref('')
    const error = ref(null)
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

        // Quitar error cuando se escriba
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

    const enviarRestablecimiento = async () => {
      limpiarError('email')
      error.value = null

      let hayErrores = false

      if (!email.value.trim()) {
        mostrarError('email', 'El correo electrónico es obligatorio.')
        hayErrores = true
      } else if (!validarCorreo(email.value.trim())) {
        mostrarError('email', 'Por favor, ingrese un correo electrónico válido.')
        hayErrores = true
      }

      if (hayErrores) return

      cargando.value = true

      try {
        const respuesta = await fetch('https://litimag.com/forgot-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email.value })
        })

        const datos = await respuesta.json()

        if (!respuesta.ok) {
          error.value = datos.message || 'Error al enviar el enlace.'
        } else {
          alert('Se ha enviado un enlace para restablecer tu contraseña.')
        }

      } catch (err) {
        error.value = 'Hubo un problema al enviar la solicitud.'
      } finally {
        cargando.value = false
      }
    }

    onMounted(() => {
      // Quitar error general al escribir en el campo
      const entradaCorreo = document.getElementById('email')
      if (entradaCorreo) {
        entradaCorreo.addEventListener('input', () => {
          error.value = null
        })
      }
    })

    return { email, error, cargando, enviarRestablecimiento }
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


* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.fixed-color-text {
  color: #1e293b !important;
  font-size: 0.90rem !important;
  margin-bottom: 1rem !important;
}

.contenedor {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.5rem 1rem;
}

.contenedor-logo {
  margin-bottom: 1rem;
}

.logo {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
}

/* Tarjeta */
.tarjeta-recuperar {
  width: 100%;
  max-width: 448px;
  background-color: white;
  padding: 1rem;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

/***********************************
  INPUTS
***********************************/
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
  background-color: white;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.entrada-formulario:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
}

.entrada-formulario.error {
  border-color: #ef4444;
  animation: sacudir 0.4s ease-in-out;
}

/* Error debajo */
.mensaje-error {
  min-height: 20px;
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

/***********************************
 ALERTA GENERAL
***********************************/
.alerta-error-inicio-sesion {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background-color: #fee2e2;
  border: 1px solid #fecaca;
  border-radius: 0.375rem;
  margin: 0.5rem 0;
}

.icono-alerta {
  width: 20px;
  height: 20px;
  color: #dc2626;
}

.texto-alerta {
  font-size: 0.875rem;
  color: #dc2626;
  font-weight: 500;
}

/***********************************
 BOTÓN
***********************************/
.acciones-formulario {
  display: flex;
  justify-content: center;
  margin-top: 0.5rem;
}

.boton-enviar {
  padding: 0.5rem 1rem;
  background-color: #1f2937;
  color: white;
  border: none;
  border-radius: 0.375rem;
  font-weight: 600;
  text-transform: uppercase;
  cursor: pointer;
  width: 100%;
}

.boton-enviar:hover:not(:disabled) {
  background-color: #374151;
}

  /*ANIMACIÓN*/

@keyframes sacudir {
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
}


@media (max-width: 640px) {
  .logo {
    width: 100px;
    height: 100px;
  }
}
</style>

