<template>
  <div>
    <div class="toast-container">
      <transition name="toast-fade">
        <div v-if="toastVisible" :class="['toast-notification', toastType]">
          <span v-html="toastMessage"></span>
          <button class="toast-close" @click="hideToast">×</button>
        </div>
      </transition>
    </div>

    <EncabezadoAdmin />

    <div class="navigation-path">
      <div class="nav-content">
        <span class="nav-link" @click="goToCategories">
          <svg xmlns="http://www.w3.org/2000/svg" class="weapon-icon-placeholder" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 12H5"></path>
            <path d="M5 12l2-4"></path>
            <path d="M5 12l2 4"></path>
            <path d="M7 8h10l-1 4-1 4H7"></path>
            <path d="M17 12h-2"></path>
            <path d="M15 12h-2"></path>
          </svg>
          Categorías
        </span>
        <span class="nav-separator"> &gt; </span>
        <span class="nav-current">Nueva Categoría</span>
      </div>
    </div>

    <div class="content-container">
      <div class="form-card">
        
        <h2 class="form-title">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="icon-plus-circle">
            <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
          </svg>
          Crear Nueva Categoría
        </h2>

        <form @submit.prevent="crearCategoria">
          
          <div class="form-row">
            <div class="form-group">
              <label class="field-label" for="nombreCategoria">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="icon-field">
                  <path fill-rule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zM5 9.25a.75.75 0 01.75-.75h8.5a.75.75 0 010 1.5H5.75A.75.75 0 015 9.25z" clip-rule="evenodd" />
                </svg>
                Nombre de la Categoría
              </label>
              <input type="text" id="nombreCategoria" v-model="formulario.nombre" placeholder="Ej: Club de Tiro">
              <div class="mensaje-error" id="nombreCategoriaError"></div>
            </div>
            
            <div class="form-group color-group">
              <label class="field-label" for="colorIdentificativo">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="icon-field">
                  <path d="M10 3.75a6.25 6.25 0 100 12.5 6.25 6.25 0 000-12.5zM10 2a8 8 0 110 16 8 8 0 010-16z" />
                </svg>
                Color Identificativo
              </label>
              <div class="color-input-container">
                <input type="color" id="colorPicker" v-model="formulario.color" class="color-picker-input">
                <input type="text" id="colorIdentificativo" v-model="formulario.color" class="color-hex-input">
              </div>
            </div>
          </div>
          
          <div class="form-group">
            <label class="field-label" for="descripcion">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="icon-field">
                <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm1 5a1 1 0 100 2h12a1 1 0 100-2H4z" clip-rule="evenodd" />
              </svg>
              Descripción
            </label>
            <textarea id="descripcion" v-model="formulario.descripcion" placeholder="Describe el propósito de esta categoría..."></textarea>
          </div>
          
          <div class="form-group checkbox-group">
            <input type="checkbox" id="categoriaActiva" v-model="formulario.activa" class="custom-checkbox">
            <label for="categoriaActiva">
              Categoría activa
            </label>
          </div>
          
          <div class="preview-card">
            <h4 class="preview-title">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="icon-eye">
                    <path fill-rule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 2.92l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clip-rule="evenodd" />
                </svg>
                Vista Previa
            </h4>
            <div class="preview-content">
              <div class="preview-color-circle" :style="{ backgroundColor: formulario.color }"></div>
              <span class="preview-name">{{ formulario.nombre || 'Nombre de la Categoría' }}</span>
              <span class="preview-desc">{{ formulario.descripcion || 'Describe el propósito de esta categoría...' }}</span>
            </div>
          </div>
          
          <div class="form-actions">
            <button type="button" class="btn-cancelar" @click="cancelar">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="icon-action">
                <path fill-rule="evenodd" d="M7.79 17.5a.75.75 0 00-.518-.04l-3.25-.718A2.25 2.25 0 012 14.545V5.455c0-.858.55-1.611 1.34-1.997l3.25-.718a.75.75 0 00.518-.04l6.5 1.25a2.25 2.25 0 011.5 2.15v8.19c0 .858-.55 1.611-1.34 1.997l-6.5 1.25zM12.5 10a.75.75 0 01-.75.75H8.78l1.47 1.47a.75.75 0 01-1.06 1.06l-2.75-2.75a.75.75 0 010-1.06l2.75-2.75a.75.75 0 011.06 1.06l-1.47 1.47h2.97a.75.75 0 01.75.75z" clip-rule="evenodd" />
              </svg>
              Cancelar
            </button>
            <button type="submit" class="btn-crear">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="icon-action">
                <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
              </svg>
              Crear Categoría
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
// ¡Importación requerida!
import EncabezadoAdmin from './EncabezadoAdmin.vue';

export default {
  name: 'FormularioNuevaCategoria',
  components: {
    EncabezadoAdmin,
  },
  data() {
    return {
      formulario: {
        nombre: '',
        color: '#3B82F6',
        activa: true,
      },
      // Toast notification
      toastVisible: false,
      toastMessage: '',
      toastType: 'success', // 'success', 'error', 'warning'
    };
  },
  mounted() {
    // Limpiar cualquier error residual al cargar el componente
    this.limpiarError('nombreCategoria');
  },
  methods: {
    crearCategoria() {
      // Limpiar errores previos
      this.limpiarError('nombreCategoria');

      let hayErrores = false;

      // Validar nombre de categoría
      if (!this.formulario.nombre.trim()) {
        this.mostrarError('nombreCategoria', 'El nombre de la categoría es obligatorio.');
        hayErrores = true;
      }

      // Si hay errores de validación, detener envío
      if (hayErrores) {
        return;
      }

      // Aquí iría la lógica para enviar el formulario a la API
      console.log('Creando categoría con datos:', this.formulario);
      this.showToast(`Categoría "${this.formulario.nombre}" creada con éxito!`, 'success');
    },
    cancelar() {
      this.goToCategories();
    },
    goToCategories() {
      this.$router.push('/ventas/categorias');
    },
    // Validation methods
    mostrarError(idEntrada, mensaje) {
      const entrada = document.getElementById(idEntrada);
      const elementoError = document.getElementById(idEntrada + 'Error');

      if (entrada && elementoError) {
        entrada.classList.add('error');
        elementoError.textContent = mensaje;
        elementoError.classList.add('mostrar');

        // Remover estilo error cuando el usuario empiece a escribir
        entrada.addEventListener('input', function handler() {
          entrada.classList.remove('error');
          elementoError.classList.remove('mostrar');
          entrada.removeEventListener('input', handler);
        });
      }
    },
    limpiarError(idEntrada) {
      const entrada = document.getElementById(idEntrada);
      const elementoError = document.getElementById(idEntrada + 'Error');

      if (entrada && elementoError) {
        entrada.classList.remove('error');
        elementoError.classList.remove('mostrar');
      }
    },
    // Toast methods
    showToast(message, type = 'success') {
      this.toastMessage = message;
      this.toastType = type;
      this.toastVisible = true;

      // Auto-hide after 5 seconds
      setTimeout(() => {
        this.hideToast();
      }, 5000);
    },
    hideToast() {
      this.toastVisible = false;
    }
  }
};
</script>

<style scoped>
/* --- Estilos de Layout General --- */
.navigation-path {
    background-color: #f8f9fa;
    border-bottom: 1px solid #e9ecef;
    padding: 10px 20px;
    font-size: 0.9rem;
    color: #6c757d;
}

.nav-content {
    max-width: 900px;
    margin: 0 auto;
}

.nav-link {
    color: #007bff;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 5px;
}

.nav-current {
    font-weight: 600;
    color: #343a40;
}

.content-container {
    padding: 20px;
    background-color: #f0f2f5;
    min-height: calc(100vh - 50px); /* Ajuste de altura */
}

.form-card {
    max-width: 700px;
    margin: 0 auto;
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    padding: 25px;
}

.form-title {
    font-size: 1.35rem;
    font-weight: 600;
    margin-bottom: 25px;
    color: #343a40;
    display: flex;
    align-items: center;
    gap: 10px;
    padding-bottom: 15px;
    border-bottom: 1px solid #f0f2f5;
}

.icon-plus-circle {
    width: 24px;
    height: 24px;
    color: #007bff;
}

/* --- Estilos de Formulario --- */
.form-row {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
}

.form-group {
    flex-grow: 1;
    margin-bottom: 20px;
}

.field-label {
    display: flex;
    align-items: center;
    font-size: 0.95rem;
    font-weight: 600;
    color: #495057;
    margin-bottom: 8px;
    gap: 5px;
}

.icon-field {
    width: 16px;
    height: 16px;
    color: #6c757d;
}

input[type="text"], textarea {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #ced4da;
    border-radius: 4px;
    font-size: 1rem;
    box-sizing: border-box;
    transition: border-color 0.2s;
}

input[type="text"]:focus, textarea:focus {
    border-color: #007bff;
    outline: none;
    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

textarea {
    resize: vertical;
    min-height: 100px;
}

/* --- Estilos de Color Picker --- */
.color-input-container {
    display: flex;
    align-items: center;
    border: 1px solid #ced4da;
    border-radius: 4px;
    overflow: hidden;
}

.color-picker-input {
    /* Ocultamos el borde y ajustamos el tamaño del picker nativo */
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    width: 40px;
    height: 40px;
    border: none;
    padding: 0;
    cursor: pointer;
    background: transparent;
}

.color-hex-input {
    flex-grow: 1;
    border: none;
    height: 40px;
    padding: 0 12px;
}

/* --- Estilos de Checkbox Activa --- */
.checkbox-group {
    display: flex;
    align-items: center;
    gap: 5px;
    margin-bottom: 25px;
}

.checkbox-group label {
    font-weight: 500;
    color: #343a40;
    display: flex;
    align-items: center;
    cursor: pointer;
}

.custom-checkbox {
    width: 18px;
    height: 18px;
    margin-right: 5px;
    /* Ocultar el checkbox nativo y usar estilos de SVG si fuera necesario, 
       pero por simplicidad usamos el checkbox nativo aquí. */
}

/* --- Estilos de Vista Previa (Preview Card) --- */
.preview-card {
    background-color: #f8f9fa;
    border: 1px solid #e9ecef;
    border-radius: 6px;
    padding: 20px;
    margin-bottom: 25px;
}

.preview-title {
    font-size: 1rem;
    font-weight: 600;
    color: #495057;
    margin-top: 0;
    margin-bottom: 15px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.icon-eye {
    width: 18px;
    height: 18px;
}

.preview-content {
    display: flex;
    align-items: center;
    gap: 15px;
}

.preview-color-circle {
    width: 25px;
    height: 25px;
    border-radius: 50%;
    /* El color se establece dinámicamente con Vue */
    flex-shrink: 0;
}

.preview-name {
    font-weight: 600;
    color: #343a40;
}

.preview-desc {
    font-size: 0.9rem;
    color: #6c757d;
}

/* --- Estilos de Botones de Acción --- */
.form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 15px;
    padding-top: 20px;
    border-top: 1px solid #f0f2f5;
}

.btn-cancelar, .btn-crear {
    padding: 10px 20px;
    border-radius: 4px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s;
    display: flex;
    align-items: center;
    gap: 5px;
}

.btn-cancelar {
    background-color: #e9ecef;
    color: #495057;
    border: 1px solid #ced4da;
}

.btn-cancelar:hover {
    background-color: #dee2e6;
}

.btn-crear {
    background-color: #007bff;
    color: white;
    border: 1px solid #007bff;
}

.btn-crear:hover {
    background-color: #0056b3;
}

.icon-action {
    width: 20px;
    height: 20px;
}

/* --- TOAST NOTIFICATIONS --- */
.toast-container {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;
}

.toast-notification {
    min-width: 300px;
    max-width: 500px;
    padding: 15px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    font-weight: 500;
    line-height: 1.4;
    margin-bottom: 10px;
}

.toast-notification.success {
    background-color: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
}

.toast-notification.error {
    background-color: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
}

.toast-notification.warning {
    background-color: #fff3cd;
    color: #856404;
    border: 1px solid #ffeaa7;
}

.toast-close {
    background: none;
    border: none;
    font-size: 18px;
    cursor: pointer;
    color: inherit;
    margin-left: 10px;
    padding: 0;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.toast-close:hover {
    opacity: 0.7;
}

.toast-fade-enter-active,
.toast-fade-leave-active {
    transition: opacity 0.3s ease, transform 0.3s ease;
}

.toast-fade-enter-from {
    opacity: 0;
    transform: translateX(100%);
}

.toast-fade-leave-to {
    opacity: 0;
    transform: translateX(100%);
}

/* --- VALIDATION STYLES --- */
input[type="text"].error {
    border-color: #ef4444;
    animation: sacudir 0.4s ease-in-out;
}

input[type="text"].error:focus {
    border-color: #ef4444;
    box-shadow: 0 0 0 0.2rem rgba(239, 68, 68, 0.25);
}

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

/* --- Media Queries (Móvil) --- */
@media (max-width: 600px) {
    .form-row {
        flex-direction: column;
        gap: 0;
    }

    .form-actions {
        flex-direction: column;
        gap: 10px;
    }

    .btn-cancelar, .btn-crear {
        width: 100%;
        justify-content: center;
    }

    .preview-content {
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;
    }

    .toast-container {
        bottom: 10px;
        left: 10px;
        right: 10px;
        transform: none;
    }

    .toast-notification {
        min-width: auto;
        max-width: none;
    }
}
</style>