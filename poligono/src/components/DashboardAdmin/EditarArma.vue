<template>
  <div class="page-container">
    <EncabezadoAdmin />

    <div class="main-content">
      
      <div class="top-header">
        <h2>Editar Arma</h2>
        <span class="subtitle">PISTOLA Córdoba - Serie: {{ form.serialNumber }}</span>
        
        <div class="top-actions">
          <button class="btn-detail" @click="viewDetails">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            Ver Detalles
          </button>
          <button class="btn-back" @click="goBackToList">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            Volver al Listado
          </button>
        </div>
      </div>

      <div class="form-card">
        <form @submit.prevent="updateWeapon">
          
          <div class="form-row full-width">
            <div class="input-group">
              <label for="owner">Usuario Propietario *</label>
              <div class="owner-select-container">
                <input 
                  id="owner"
                  type="text"
                  :value="`${form.ownerName} (${form.ownerEmail})`"
                  disabled
                  class="owner-input"
                >
                <span class="clear-select">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg sm">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </span>
              </div>
            </div>
          </div>

          <div class="form-row">
            <div class="input-group">
              <label for="weaponType">Tipo de Arma *</label>
              <div class="input-with-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg input-icon">
                  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                </svg>
                <select id="weaponType" v-model="form.weaponType">
                  <option value="PISTOLA">PISTOLA</option>
                  <option value="REVOLVER">REVOLVER</option>
                  <option value="ESCOPETA">ESCOPETA</option>
                </select>
              </div>
            </div>

            <div class="input-group">
              <label for="brand">Marca *</label>
              <input id="brand" type="text" v-model="form.brand">
            </div>
          </div>

          <div class="form-row">
            <div class="input-group">
              <label for="serialNumber">Número de Serie *</label>
              <input id="serialNumber" type="text" v-model="form.serialNumber">
            </div>
            
            <div class="input-group">
              <label for="caliber">Calibre *</label>
              <div class="input-with-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg input-icon">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <input id="caliber" type="text" v-model="form.caliber">
              </div>
            </div>
          </div>

          <div class="alert-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="#f39c12" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg alert-icon">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
              <line x1="12" y1="9" x2="12" y2="13"></line>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
            <div class="alert-content">
              <h4>Atención</h4>
              <ul>
                <li>Registrado el: <span>{{ weaponMeta.registeredDate }}</span></li>
                <li>Última modificación: <span>{{ weaponMeta.lastModifiedDate }}</span></li>
                <li>Verifique que todos los cambios sean correctos antes de guardar.</li>
                <li>El número de serie debe seguir siendo único.</li>
              </ul>
            </div>
          </div>

          <div class="form-actions-footer">
            <button type="button" class="btn-cancel" @click="cancelEdit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
              Cancelar
            </button>
            <button type="submit" class="btn-update">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Actualizar Arma
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Toast Notification -->
    <div v-if="toastVisible" class="toast-container">
      <div :class="['toast-notification', toastType]">
        <div class="toast-message">{{ toastMessage }}</div>
        <button class="toast-close" @click="hideToast">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import EncabezadoAdmin from './EncabezadoAdmin.vue';

const router = useRouter();

// Toast notification
const toastVisible = ref(false);
const toastMessage = ref('');
const toastType = ref('success');

// Datos del formulario
const form = reactive({
  ownerName: 'ABRAHAM ELIAS SARQUIS LUNA',
  ownerEmail: 'sarquitecto6383@gmail.com',
  weaponType: 'PISTOLA',
  brand: 'Córdoba',
  serialNumber: '23C03559',
  caliber: '9mm',
});

// Metadatos para la caja de advertencia
const weaponMeta = reactive({
  registeredDate: '07/10/2025 13:37',
  lastModifiedDate: '07/10/2025 13:37',
});

// Toast functions
const showToast = (message, type = 'success') => {
  toastMessage.value = message;
  toastType.value = type;
  toastVisible.value = true;
  setTimeout(() => {
    toastVisible.value = false;
  }, 3000);
};

const hideToast = () => {
  toastVisible.value = false;
};

// Métodos de acción
const viewDetails = () => {
 router.push('/detalleArma');
};

const goBackToList = () => {
 router.push('/usuarios/armas');
};

const updateWeapon = () => {
  console.log('Actualizando arma con datos:', form);
  // Llamada a la API para enviar el formulario
  showToast('Arma actualizada exitosamente', 'success');
};

const cancelEdit = () => {
  router.push('/detalleArma');
};
</script>

<style scoped>
/* Reset y Estructura Base */
* {
  box-sizing: border-box;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.page-container {
  background-color: #f4f6f9;
  min-height: 100vh;
}

.main-content {
  padding: 20px 40px;
  max-width: 1000px;
  margin: 0 auto;
}

.icon-svg {
  width: 18px;
  height: 18px;
  stroke: currentColor;
}

/* --- TOP HEADER (Título y Botones) --- */
.top-header {
  display: flex;
  align-items: center;
  margin-bottom: 25px;
  flex-wrap: wrap;
}

.top-header h2 {
  font-size: 1.5rem;
  color: #333;
  font-weight: 600;
  margin-right: 15px;
}

.subtitle {
  font-size: 0.85rem;
  color: #777;
  font-weight: 500;
  flex-grow: 1; /* Empuja los botones */
  line-height: 2.5; /* Alineación vertical */
}

.top-actions {
  display: flex;
  gap: 10px;
  margin-left: auto;
}

.btn-detail, .btn-back {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
}

.btn-detail {
  background-color: #007bff; /* Azul */
  color: white;
}

.btn-back {
  background-color: #6c757d; /* Gris */
  color: white;
}

.btn-detail .icon-svg, .btn-back .icon-svg {
  width: 16px;
  height: 16px;
  stroke: white;
}

/* --- FORMULARIO --- */
.form-card {
  background: white;
  border-radius: 6px;
  padding: 30px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-bottom: 20px;
}

.form-row.full-width {
  grid-template-columns: 1fr;
}

.input-group label {
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.input-group input,
.input-group select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  color: #555;
  outline: none;
  height: 40px;
}

.input-group input:focus,
.input-group select:focus {
    border-color: #007bff;
}

.input-with-icon {
  position: relative;
}

.input-with-icon .input-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  stroke: #999;
}

.input-with-icon input,
.input-with-icon select {
  padding-left: 35px;
}

/* Estilo específico para el campo de Propietario (deshabilitado) */
.owner-select-container {
    position: relative;
    display: flex;
    align-items: center;
}

.owner-input {
    background-color: #f8f8f8;
    color: #333;
    font-weight: 600;
    cursor: default;
    padding-right: 40px !important;
}

.clear-select {
    position: absolute;
    right: 10px;
    cursor: pointer;
    color: #999;
    padding: 5px;
    border-radius: 50%;
    transition: background-color 0.2s;
}

.clear-select:hover {
    background-color: #eee;
    color: #333;
}

.clear-select .icon-svg.sm {
  width: 14px;
  height: 14px;
}

/* --- BLOQUE DE ATENCIÓN --- */
.alert-box {
  background-color: #fffde7; /* Amarillo muy pálido */
  border: 1px solid #f39c12; /* Naranja/Amarillo */
  border-left: 5px solid #f39c12;
  padding: 15px 20px;
  border-radius: 4px;
  display: flex;
  align-items: flex-start;
  margin-top: 25px;
  margin-bottom: 30px;
}

.alert-icon {
  width: 24px;
  height: 24px;
  margin-right: 15px;
  min-width: 24px;
  stroke: #f39c12;
}

.alert-content h4 {
  color: #f39c12;
  font-size: 1rem;
  margin-top: 0;
  margin-bottom: 5px;
  font-weight: 700;
}

.alert-content ul {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 0.85rem;
  color: #666;
}

.alert-content ul li {
  margin-bottom: 3px;
}

.alert-content ul li span {
  font-weight: 600;
  color: #333;
}

/* --- FOOTER DE ACCIONES DEL FORMULARIO --- */
.form-actions-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.btn-cancel, .btn-update {
  padding: 10px 20px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-cancel {
  background-color: #f8f9fa; 
  color: #6c757d; 
  border: 1px solid #dee2e6;
}

.btn-cancel .icon-svg {
  stroke: #6c757d;
}

.btn-update {
  background-color: #2ecc71; /* Verde */
  color: white;
  border: none;
}

.btn-update .icon-svg {
  stroke: white;
}

/* Responsive */
@media (max-width: 768px) {
  .top-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .subtitle {
    line-height: 1.5;
    margin-bottom: 10px;
  }
  .top-actions {
    width: 100%;
    margin-top: 10px;
    justify-content: space-between;
  }
  .form-row {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}

/* Toast Notification Styles */
.toast-container {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
}

.toast-notification {
  max-width: 400px;
  padding: 15px 20px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-size: 0.9rem;
  line-height: 1.4;
}

.toast-notification.success {
  background-color: #f6ffed;
  color: #52c41a;
  border: 1px solid #b7eb8f;
}

.toast-notification.error {
  background-color: #fff2f0;
  color: #ff4d4f;
  border: 1px solid #ffccc7;
}

.toast-notification.warning {
  background-color: #fffbe6;
  color: #faad14;
  border: 1px solid #ffe58f;
}

.toast-notification.info {
  background-color: #e6f7ff;
  color: #1890ff;
  border: 1px solid #91d5ff;
}

.toast-message {
  flex-grow: 1;
}

.toast-close {
  position: absolute;
  top: 2px;
  right: 0px;
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: inherit;
  opacity: 0.7;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toast-close:hover {
  opacity: 1;
}

/* Toast Fade Transition */
.toast-fade-enter-active, .toast-fade-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}

.toast-fade-enter-from, .toast-fade-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

.toast-fade-enter-to, .toast-fade-leave-from {
  opacity: 1;
  transform: translateX(0);
}
</style>
