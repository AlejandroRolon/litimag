<template>
  <div class="page-container">
    <div class="toast-container">
      <transition name="toast-fade">
        <div v-if="toastVisible" :class="['toast-notification', toastType]">
          <span v-html="toastMessage"></span>
          <div v-if="toastType === 'warning'" class="toast-actions">
            <button class="toast-confirm" @click="confirmDelete">Confirmar</button>
            <button class="toast-cancel" @click="hideToast">Cancelar</button>
          </div>
          <button v-else class="toast-close" @click="hideToast">×</button>
        </div>
      </transition>
    </div>

    <EncabezadoAdmin />

    <div class="main-content">
      
      <div class="top-header">
        <h2>Detalles del Arma</h2>
        <span class="subtitle">Información completa del registro</span>
        
        <div class="top-actions">
          <button class="btn-edit" @click="editWeapon">
            <span class="icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="m18.5 2.5 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span> Editar
          </button>
          <button class="btn-back" @click="goBack">
            <span class="icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19 12H5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 19l-7-7 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span> Volver al Listado
          </button>
        </div>
      </div>

      <div class="detail-grid">
        
        <div class="card weapon-info-card">
          <div class="card-header">
            <span class="icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
            <h3 class="card-title">Información del Arma</h3>
          </div>
          
          <div class="info-list">
            <div class="info-item">
              <span class="label">Tipo de Arma</span>
              <span class="value">
                <span class="badge badge-pistola">{{ weapon.type }}</span>
              </span>
            </div>
            <div class="info-item">
              <span class="label">Marca</span>
              <span class="value">{{ weapon.brand }}</span>
            </div>
            <div class="info-item">
              <span class="label">Número de Serie</span>
              <span class="value">{{ weapon.serial }}</span>
            </div>
            <div class="info-item">
              <span class="label">Calibre</span>
              <span class="value">{{ weapon.caliber }}</span>
            </div>
            <div class="info-item">
              <span class="label">Fecha de Registro</span>
              <span class="value">{{ weapon.registeredDate }}</span>
            </div>
          </div>
        </div>

        <div class="card owner-info-card">
          <div class="card-header">
            <span class="icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/></svg></span>
            <h3 class="card-title">Propietario</h3>
          </div>
          
          <div class="owner-details">
            <img src="@/assets/1750795981_Daniel_Rolon.jpg" alt="Avatar del Propietario" class="owner-avatar">
            <p class="owner-name">{{ owner.name }}</p>
            <p class="owner-email">{{ owner.email }}</p>

            <div class="owner-metadata">
              <div class="meta-item">
                <span class="meta-label">Documento</span>
                <span class="meta-value">{{ owner.documentType }} {{ owner.documentNumber }}</span>
              </div>
              <div class="meta-item">
                <span class="meta-label">Teléfono</span>
                <span class="meta-value">{{ owner.phone }}</span>
              </div>
              <div class="meta-item">
                <span class="meta-label">Estado</span>
                <span class="meta-value">
                  <span class="badge badge-success">{{ owner.status }}</span>
                </span>
              </div>
            </div>
          </div>

          <div class="owner-actions">
            <button class="btn-owner-primary" @click="viewFullProfile">Ver Perfil Completo</button>
            <button class="btn-owner-secondary" @click="viewAllWeapons">
              <span class="icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="2"/><line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" stroke-width="2"/><line x1="3" y1="18" x2="21" y2="18" stroke="currentColor" stroke-width="2"/></svg></span> Ver Todas sus Armas
            </button>
          </div>
        </div>
      </div>
      
      <div class="footer-actions">
        <span class="update-info">Última actualización: {{ weapon.lastUpdate }}</span>
        <button class="btn-delete-weapon" @click="deleteWeapon">
          <span class="icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 11v6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 11v6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span> Eliminar Arma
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

// Datos simulados (mock data) para el arma
const weapon = reactive({
  type: 'PISTOLA',
  brand: 'Córdoba',
  serial: '23C03559',
  caliber: '9mm',
  registeredDate: '07/10/2025 13:37',
  lastUpdate: '07/10/2025 13:37',
});

// Datos simulados (mock data) para el propietario
const owner = reactive({
  avatar: 'https://via.placeholder.com/150/6c757d/ffffff?text=AB', // URL simulada
  name: 'ABRAHAM ELIAS SARQUIS LUNA',
  email: 'sarquitecto6383@gmail.com',
  documentType: 'CC',
  documentNumber: '85271400',
  phone: '3114055159',
  status: 'Afiliado',
});

// Métodos de acción
const goBack = () => {
 router.push('/usuarios/armas')
};

const editWeapon = () => {
  router.push('/editarArma');
};

const deleteWeapon = () => {
  showToast('¿Está seguro que desea eliminar este registro de arma?', 'warning');
};

const showToast = (message, type = 'success') => {
  toastMessage.value = message;
  toastType.value = type;
  toastVisible.value = true;
};

const hideToast = () => {
  toastVisible.value = false;
};

const confirmDelete = () => {
  hideToast();
  console.log('Eliminando arma...');
  // Llamada a API para eliminar
  router.push('/usuarios/armas');
};

const viewFullProfile = () => {
   router.push('/detalleUsuario');
};

const viewAllWeapons = () => {
  router.push('/armaUsuario');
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

/* Toast Notifications */
.toast-container {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
}

.toast-notification {
  min-width: 300px;
  max-width: 500px;
  padding: 12px 16px;
  margin-bottom: 10px;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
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

.toast-notification.info {
  background-color: #d1ecf1;
  color: #0c5460;
  border: 1px solid #bee5eb;
}

.toast-close {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  margin-left: 10px;
  color: inherit;
  opacity: 0.7;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toast-close:hover {
  opacity: 1;
}

.toast-confirm, .toast-cancel {
  background: none;
  border: 1px solid currentColor;
  padding: 4px 8px;
  border-radius: 3px;
  cursor: pointer;
  margin-left: 8px;
  font-size: 12px;
  font-weight: 600;
}

.toast-confirm {
  background-color: #dc3545;
  color: white;
  border-color: #dc3545;
}

.toast-cancel {
  color: inherit;
  border-color: inherit;
}

/* Toast fade transition */
.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: all 0.3s ease;
}

.toast-fade-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-fade-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

.main-content {
  padding: 20px 40px;
  max-width: 1200px;
  margin: 0 auto;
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
  font-weight: 400;
  flex-grow: 1; 
}

.top-actions {
  display: flex;
  gap: 10px;
}

.btn-edit, .btn-back {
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

.btn-edit {
  background-color: #28a745; /* Verde */
  color: white;
}

.btn-back {
  background-color: #6c757d; /* Gris */
  color: white;
}

/* --- DETALLE GRID (2 Columnas) --- */
.detail-grid {
  display: grid;
  grid-template-columns: 2fr 1fr; /* Arma ocupa 2/3, Propietario 1/3 */
  gap: 25px;
  margin-bottom: 25px;
}

.card {
  background: white;
  border-radius: 6px;
  padding: 25px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.card-header {
  display: flex;
  align-items: center;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
  margin-bottom: 20px;
}

.card-header .icon {
  font-size: 1.2rem;
  color: #333;
  margin-right: 10px;
}

.card-title {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
}

/* --- INFORMACIÓN DEL ARMA (IZQUIERDA) --- */
.info-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px 0;
  border-bottom: 1px dashed #f0f0f0;
}

.info-item:last-child {
  border-bottom: none;
}

.label {
  font-weight: 500;
  color: #555;
  width: 150px; /* Asegura un ancho consistente para los labels */
}

.value {
  font-weight: 600;
  color: #333;
}

/* Badge Tipo de Arma */
.badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.badge-pistola { 
  background-color: #e6f7ff; 
  color: #108ee9; 
}
.badge-success {
  background-color: #f0f9eb; 
  color: #52c41a;
}

/* --- PROPIETARIO (DERECHA) --- */
.owner-info-card {
  text-align: center;
}

.owner-avatar {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  object-fit: cover;
  margin: 10px auto 15px auto;
  border: 3px solid #eee;
}

.owner-name {
  font-size: 1.1rem;
  font-weight: 700;
  color: #333;
  line-height: 1.2;
}

.owner-email {
  font-size: 0.85rem;
  color: #666;
  margin-bottom: 15px;
}

.owner-metadata {
  text-align: left;
  margin: 20px 0;
  padding-top: 15px;
  border-top: 1px solid #f0f0f0;
}

.meta-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 0.85rem;
}

.meta-label {
  font-weight: 500;
  color: #777;
}

.meta-value {
  font-weight: 600;
  color: #333;
}

.owner-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
}

.btn-owner-primary, .btn-owner-secondary {
  width: 100%;
  padding: 10px 15px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
}

.btn-owner-primary {
  background-color: white;
  color: #007bff; /* Azul */
  border: 1px solid #007bff;
}

.btn-owner-secondary {
  background-color: white;
  color: #6c757d; /* Gris */
  border: 1px solid #dee2e6;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* --- FOOTER DE ACCIONES --- */
.footer-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 25px;
  background: white;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.update-info {
  font-size: 0.75rem;
  color: #999;
}

.btn-delete-weapon {
  background-color: #dc3545; /* Rojo */
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
}

/* Responsive */
@media (max-width: 900px) {
  .detail-grid {
    grid-template-columns: 1fr; /* 1 columna en móvil */
  }
  .top-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .subtitle {
    margin-bottom: 10px;
  }
  .top-actions {
    width: 100%;
    justify-content: space-around;
  }
}
</style>