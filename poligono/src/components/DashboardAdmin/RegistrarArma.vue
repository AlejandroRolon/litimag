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

    <div class="context-bar">
      <div class="context-bar-content">
        <h2 class="context-bar-title">Registro de Armas</h2>
        
        <button class="btn-volver-context" @click="volverAlListado">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="icon-sm">
            <path fill-rule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.75a.75.75 0 11-1.04 1.08l-5.5-5a.75.75 0 010-1.08l5.5-5a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clip-rule="evenodd" />
          </svg>
          Volver al Listado
        </button>
      </div>
    </div>

    <div class="content-container">
        
      <div class="form-header-band">
        <h1 class="page-title-arma">Registrar Nueva Arma</h1>
        <p class="subtitle">Complete los datos del arma a registrar</p>
      </div>
        
      <form @submit.prevent="registrarArma" novalidate class="form-panel">
        
        <div class="form-grid-2-col">
          
          <div class="form-group full-width">
            <label for="propietario" class="label-with-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-field">
                <path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clip-rule="evenodd" />
              </svg>
              Usuario Propietario *
            </label>
            <select id="propietario" v-model="form.propietarioId" required>
              <option value="" disabled>Buscar y seleccionar usuario...</option>
              <option value="1">ADRIAN SOLANO</option>
              <option value="2">MARIA GOMEZ</option>
            </select>
          </div>
          
          <div class="form-group">
            <label for="tipo" class="label-with-icon">
              <svg data-v-7474d8b9="" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" width="1em" height="1em" fill="currentColor" class="icon-field"><path data-v-7474d8b9="" d="M0 64C0 28.7 28.7 0 64 0H224V128c0 17.7 14.3 32 32 32H384V448c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V64zm384 64h-96V32L384 128z"></path></svg>
              Tipo de Arma *
            </label>
            <select id="tipo" v-model="form.tipoArma" required>
              <option value="" disabled>Seleccione el tipo...</option>
              <option value="Pistola">Pistola</option>
              <option value="Revolver">Revólver</option>
              <option value="Rifle">Rifle</option>
            </select>
          </div>

          <div class="form-group">
            <label for="marca" class="label-with-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-field">
                <path fill-rule="evenodd" d="M17.25 5.25A2.25 2.25 0 0119.5 7.5v11.25c0 1.036-.844 1.875-1.875 1.875H5.25A2.25 2.25 0 013 18.75V7.5a2.25 2.25 0 012.25-2.25h12zm-3.75 3.75h-5.25a.75.75 0 000 1.5h5.25a.75.75 0 000-1.5z" clip-rule="evenodd" />
            </svg>
              Marca *
            </label>
            <input type="text" id="marca" v-model="form.marca" required placeholder="Ej: GLOCK, BERETTA, SMITH & WESSON..." />
          </div>

          <div class="form-group">
            <label for="serie" class="label-with-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-field">
                <path fill-rule="evenodd" d="M3.75 4.5a.75.75 0 01.75-.75h14.5a.75.75 0 01.75.75v3a.75.75 0 01-.75.75H4.5a.75.75 0 01-.75-.75v-3zM3 10.5a.75.75 0 00.75.75h16.5a.75.75 0 00.75-.75V8.25a.75.75 0 00-.75-.75H3.75a.75.75 0 00-.75.75V10.5zM3 12.75a.75.75 0 00.75.75h16.5a.75.75 0 00.75-.75V11.25a.75.75 0 00-.75-.75H3.75a.75.75 0 00-.75.75v1.5zM4.5 15a.75.75 0 01.75-.75h13.5a.75.75 0 01.75.75v2.25a.75.75 0 01-.75.75H5.25a.75.75 0 01-.75-.75V15z" clip-rule="evenodd" />
              </svg>
              Número de Serie
            </label>
            <input type="text" id="serie" v-model="form.numeroSerie" required placeholder="Ej: ABC123456, B0511-20080660..." />
          </div>

          <div class="form-group">
            <label for="calibre" class="label-with-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="icon-field" viewBox="0 0 24 24" width="20"><path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm0 8.625a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25zM15.375 12a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z" clip-rule="evenodd" ></path></svg>
              Calibre
            </label>
            <input type="text" id="calibre" v-model="form.calibre" required placeholder="Ej: 9 MM, .38, 12, 7.62mm..." />
          </div>
        </div>

        <div class="info-callout">
          <div class="callout-header">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-info">
              <path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.706-1.442c1.113-.483 2.083-.75 2.735-.75h.005a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0V12h-.295c-.175 0-.279.056-.47.164-.213.12-.486.328-1.29.67l-.75.328a.75.75 0 01-.745-1.465l.75-.328c.414-.179.675-.323.824-.413.204-.118.35-.192.485-.252l.004-.002.001-.001zM12 9a.75.75 0 00-.75.75v.001a.75.75 0 001.5 0V9.75A.75.75 0 0012 9z" clip-rule="evenodd" />
            </svg>
            Información importante
          </div>
          <ul class="info-list">
            <li>El número de serie debe ser único para cada arma.</li>
            <li>Verifique que todos los datos sean correctos antes de guardar.</li>
            <li>Una vez registrada, el arma aparecerá en el perfil del usuario seleccionado.</li>
          </ul>
        </div>
        
        <div class="form-actions-arma">
          <button type="button" class="btn-cancelar" @click="volverAlListado">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="icon-sm">
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
            Cancelar
          </button>
          <button type="submit" class="btn-registrar">
            <svg data-v-e2c4fe56="" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" height="20" aria-label="Document icon" role="img" style="vertical-align: middle; margin-right: 4px;"><path data-v-e2c4fe56="" fill-rule="evenodd" d="M9 2a4 4 0 00-4 4v12a2 2 0 002 2h9a4 4 0 004-4V6a4 4 0 00-4-4H9zm1 11a1 1 0 012 0v3a1 1 0 01-2 0v-3zm-3-5a1 1 0 011-1h6a1 1 0 011 1v1H7v-1z" clip-rule="evenodd"></path></svg>
            Registrar Arma
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import EncabezadoAdmin from './EncabezadoAdmin.vue';

export default {
  name: 'RegistrarArma',
  components: {
    EncabezadoAdmin,
  },
  data() {
    return {
      toastVisible: false,
      toastMessage: '',
      toastType: 'success', // 'success', 'error', 'warning'
      form: {
        propietarioId: '',
        tipoArma: '',
        marca: '',
        numeroSerie: '',
        calibre: '',
      },
    };
  },
  methods: {
    registrarArma() {
      // Limpiar errores previos
      this.clearErrors();

      let hasErrors = false;

      // Validar campos requeridos
      if (!this.form.propietarioId.trim()) {
        this.showError('propietario');
        hasErrors = true;
      }
      if (!this.form.tipoArma.trim()) {
        this.showError('tipo');
        hasErrors = true;
      }
      if (!this.form.marca.trim()) {
        this.showError('marca');
        hasErrors = true;
      }
      if (!this.form.numeroSerie.trim()) {
        this.showError('serie');
        hasErrors = true;
      }
      if (!this.form.calibre.trim()) {
        this.showError('calibre');
        hasErrors = true;
      }

      if (hasErrors) {
        // Mostrar toast de error
        this.showToast('Por favor, complete todos los campos requeridos.', 'error');
        return;
      }

      // Lógica para enviar los datos al backend
      console.log('Registrando arma:', this.form);
      // Simular registro exitoso
      this.showToast('Arma registrada con éxito: ' + this.form.numeroSerie, 'success');
      // Limpiar formulario después de registro exitoso
      this.form = {
        propietarioId: '',
        tipoArma: '',
        marca: '',
        numeroSerie: '',
        calibre: '',
      };
    },
    cancelarRegistro() {
      // Lógica para cerrar el formulario o volver
      // Ejemplo: restablecer el formulario
      this.form = {
        propietarioId: '',
        tipoArma: '',
        marca: '',
        numeroSerie: '',
        calibre: '',
      };
    },
    volverAlListado() {
       this.$router.push('/usuarios/armas');
    },
    showError(fieldId) {
      const field = document.getElementById(fieldId);
      if (field) {
        field.classList.add('error');
        field.style.animation = 'shake 0.4s ease-in-out';
        setTimeout(() => {
          field.style.animation = '';
        }, 400);
      }
    },
    clearErrors() {
      const fields = ['propietario', 'tipo', 'marca', 'serie', 'calibre'];
      fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
          field.classList.remove('error');
        }
      });
    },
    showToast(message, type = 'success') {
      this.toastMessage = message;
      this.toastType = type;
      this.toastVisible = true;
      setTimeout(() => {
        this.hideToast();
      }, 3000);
    },
    hideToast() {
      this.toastVisible = false;
    }
  },
};
</script>

<style scoped>
/* --- 1. Estilos Base de Contenedor y Barra de Contexto (Reutilizados) --- */

.context-bar {
  background-color: #f8f9fa; 
  border-bottom: 1px solid #dee2e6;
  padding: 15px 20px;
  width: 100%;
}

.context-bar-content {
  max-width: 900px; /* Reducido para formularios más pequeños */
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.context-bar-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0;
  color: #343a40;
}

.btn-volver-context {
  background-color: #495057; 
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  transition: background-color 0.2s;
  display: flex;
  align-items: center;
  gap: 5px;
}

.btn-volver-context:hover {
  background-color: #343a40;
}

.icon-sm {
  width: 18px;
  height: 18px;
}

.content-container {
  padding: 0 20px 40px; 
  background-color: #f0f2f5;
  min-height: calc(100vh - 70px - 50px);
}


/* --- 2. Estilos del Formulario Específico de Registro de Arma --- */

/* Banda del Título del Formulario */
.form-header-band {
    max-width: 900px;
    margin: 0 auto;
    padding: 20px 30px;
    background-color: white; /* Fondo blanco */
    border-bottom: 1px solid #eee;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
    border-radius: 8px 8px 0 0;
}

.page-title-arma {
  font-size: 1.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 5px;
}

.subtitle {
  font-size: 0.9rem;
  color: #6c757d;
  margin: 0;
}

.form-panel {
  max-width: 900px;
  margin: 0 auto;
  background-color: white;
  padding: 30px;
  border-radius: 0 0 8px 8px; /* Solo esquinas redondeadas abajo */
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
}

.form-grid-2-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.label-with-icon {
  display: flex;
  align-items: center;
  font-weight: bold;
  margin-bottom: 5px;
  color: #555;
  font-size: 0.9rem;
}

.icon-field {
  width: 18px;
  height: 18px;
  margin-right: 8px;
  color: #007bff; /* Color para los íconos de campo */
}

input[type="text"],
select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 0.9rem;
  box-sizing: border-box;
}

/* --- Información Importante Callout --- */
.info-callout {
  grid-column: 1 / -1;
  border: 1px solid #80bdff;
  background-color: #e6f2ff; /* Fondo azul muy claro */
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 20px;
}

.callout-header {
  display: flex;
  align-items: center;
  font-weight: bold;
  color: #007bff;
  margin-bottom: 10px;
}

.icon-info {
  width: 20px;
  height: 20px;
  margin-right: 8px;
}

.info-list {
  list-style-type: disc;
  margin-left: 20px;
  padding-left: 0;
  font-size: 0.9rem;
  color: #333;
}

.info-list li {
    margin-bottom: 5px;
}

/* --- Acciones y Botones --- */
.form-actions-arma {
  grid-column: 1 / -1;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.btn-cancelar,
.btn-registrar {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  text-transform: capitalize; /* Vuelve a capitalizar según el diseño (Cancelar, Registrar Arma) */
  display: flex;
  align-items: center;
  gap: 5px;
  transition: background-color 0.2s;
}

.btn-cancelar {
  background-color: #6c757d;
  color: white;
}

.btn-cancelar:hover {
  background-color: #5a6268;
}

.btn-registrar {
  background-color: #007bff;
  color: white;
}

.btn-registrar:hover {
  background-color: #0056b3;
}

/* --- Toast Notifications --- */
.toast-container {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
}

.toast-notification {
  min-width: 300px;
  padding: 12px 16px;
  border-radius: 4px;
  color: white;
  font-size: 0.9rem;
  font-weight: 500;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.toast-notification.success {
  background-color: #10b981;
}

.toast-notification.error {
  background-color: #ef4444;
}

.toast-notification.warning {
  background-color: #f59e0b;
}

.toast-close {
  background: none;
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0;
  margin-left: 10px;
  opacity: 0.8;
}

.toast-close:hover {
  opacity: 1;
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: opacity 0.3s ease;
}

.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
}

/* --- Shake Animation --- */
@keyframes shake {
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

input.error,
select.error {
  border-color: #ef4444;
  animation: shake 0.4s ease-in-out;
}

/* --- Media Queries --- */
@media (max-width: 768px) {
  .form-grid-2-col {
    grid-template-columns: 1fr;
  }
  .form-actions-arma {
    flex-direction: column;
  }
  .btn-cancelar,
  .btn-registrar {
    width: 100%;
  }
  .toast-container {
    bottom: 20px;
    left: 20px;
    right: 20px;
    transform: none;
  }
  .toast-notification {
    min-width: auto;
  }
}
</style>