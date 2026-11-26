<template>
  <div class="page-container">
    <EncabezadoAdmin />

    <div class="main-content">
      
      <div class="top-header">
        <h2>Crear Nuevo Torneo</h2>
        <button class="btn-back" @click="goBack">Volver</button>
      </div>

      <div class="form-card">
        <form @submit.prevent="createTournament">
          
          <div class="form-grid-container">
            
            <div class="column left-column">
              
              <h3 class="section-title">Información Básica</h3>
              
              <div class="input-group full-width">
                <label for="name">Nombre del Torneo *</label>
                <input id="name" type="text" v-model="form.name" required placeholder="Ej: Campeonato Nacional 2026">
              </div>

              <div class="input-group full-width">
                <label for="description">Descripción</label>
                <textarea id="description" v-model="form.description" rows="3" placeholder="Descripción breve del evento"></textarea>
              </div>

              <div class="form-row">
                <div class="input-group">
                  <label for="category">Categoría *</label>
                  <select id="category" v-model="form.category" required>
                    <option value="" disabled>Seleccionar categoría</option>
                    <option value="Masculino">Masculino</option>
                    <option value="Femenino">Femenino</option>
                  </select>
                </div>

                <div class="input-group">
                  <label for="modality">Modalidad *</label>
                  <select id="modality" v-model="form.modality" required>
                    <option value="" disabled>Seleccionar modalidad</option>
                    <option value="PISTOLA">Pistola</option>
                     <option value="RIFLE">RIfle</option>
                    <option value="ESCOPETA">Escopeta</option>
                  </select>
                </div>
              </div>

              <div class="input-group full-width file-input">
                <label>Imagen</label>
                <input ref="fileInput" type="file" @change="handleFileUpload" accept="image/*">
                <p class="file-info" @click="triggerFileInput">Seleccionar archivo</p>
              </div>

              <div class="input-group full-width">
                <label for="rules">Reglas del Torneo</label>
                <textarea id="rules" v-model="form.rules" rows="5" placeholder="Listado de reglas y normativas..."></textarea>
              </div>

              <h3 class="section-title">Fechas</h3>
              <p class="section-subtitle">Inscripciones</p>
              
              <div class="form-row">
                <div class="input-group">
                  <label for="regStart">Inicio inscripciones</label>
                  <input id="regStart" type="date" v-model="form.registrationStart">
                </div>
                
                <div class="input-group">
                  <label for="regEnd">Fin inscripciones</label>
                  <input id="regEnd" type="date" v-model="form.registrationEnd">
                </div>
              </div>

            </div>

            <div class="column right-column">
              
              <h3 class="section-title">Configuración</h3>
              
              <div class="form-row">
                <div class="input-group">
                  <label for="minParticipants">Mín. Participantes</label>
                  <input id="minParticipants" type="number" v-model.number="form.minParticipants" placeholder="2">
                </div>

                <div class="input-group">
                  <label for="maxParticipants">Máx. Participantes</label>
                  <input id="maxParticipants" type="number" v-model.number="form.maxParticipants" placeholder="100">
                </div>
              </div>
              
              <div class="form-row wide-fields">
                <div class="input-group">
                  <label for="inscriptionFee">Cuota de Inscripción ($)</label>
                  <input id="inscriptionFee" type="number" v-model.number="form.inscriptionFee" placeholder="0">
                </div>
              </div>

              <div class="input-group full-width checkbox-group">
                <input id="featured" type="checkbox" v-model="form.isFeatured">
                <label for="featured">Torneo Destacado</label>
              </div>

              <p class="section-subtitle">Torneo</p>
              <div class="form-row">
                <div class="input-group">
                  <label for="tourneyStart">Inicio Torneo</label>
                  <input id="tourneyStart" type="date" v-model="form.tournamentStart">
                </div>
                
                <div class="input-group">
                  <label for="tourneyEnd">Fin Torneo</label>
                  <input id="tourneyEnd" type="date" v-model="form.tournamentEnd">
                </div>
              </div>

              <h3 class="section-title">Premios</h3>
              
              <div v-for="(prize, index) in form.prizes" :key="index" class="prize-row">
                <div class="input-group prize-position">
                  <label :for="`pos-${index}`">Posición</label>
                  <input :id="`pos-${index}`" type="number" v-model.number="prize.position" placeholder="1">
                </div>
                
                <div class="input-group prize-description">
                  <label :for="`desc-${index}`">Descripción</label>
                  <input :id="`desc-${index}`" type="text" v-model="prize.description" placeholder="Trofeo de Oro">
                </div>
                
                <div class="input-group prize-value">
                  <label :for="`val-${index}`">Valor ($)</label>
                  <input :id="`val-${index}`" type="number" v-model.number="prize.value" placeholder="0">
                </div>
                
                <button type="button" class="btn-remove-prize" @click="removePrize(index)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                  </svg>
                </button>
              </div>

              <button type="button" class="btn-add-prize" @click="addPrize">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg" width="14" height="14">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                Agregar Premio
              </button>
            </div>
          </div>
          
          <div class="form-actions-footer">
            <button type="button" class="btn-cancel" @click="cancelForm">Cancelar</button>
            <button type="submit" class="btn-create">Crear Torneo</button>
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
import EncabezadoAdmin from './EncabezadoAdmin.vue';
import { useRouter } from 'vue-router';

const router = useRouter();

// Toast notification
const toastVisible = ref(false);
const toastMessage = ref('');
const toastType = ref('success');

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

// Estado inicial del formulario
const fileInput = ref(null);

const form = reactive({
  name: '',
  description: '',
  category: '',
  modality: '',
  imageFile: null,
  rules: '',
  minParticipants: 2,
  maxParticipants: 100,
  inscriptionFee: 0,
  isFeatured: false,
  registrationStart: '',
  registrationEnd: '',
  tournamentStart: '',
  tournamentEnd: '',
  prizes: [
    { position: 1, description: 'Trofeo de Oro', value: 0 },
  ]
});

// Lógica de manipulación de premios
const addPrize = () => {
  form.prizes.push({ position: form.prizes.length + 1, description: '', value: 0 });
  showToast('Premio agregado exitosamente', 'success');
};

const removePrize = (index) => {
  if (form.prizes.length > 1) {
    form.prizes.splice(index, 1);
    showToast('Premio eliminado exitosamente', 'success');
  } else {
    showToast('Debe haber al menos un premio registrado.', 'error');
  }
};

// Lógica de archivo (simulación)
const handleFileUpload = (event) => {
  form.imageFile = event.target.files[0];
  console.log('Archivo seleccionado:', form.imageFile?.name);
};

const triggerFileInput = () => {
  fileInput.value.click();
};

// Métodos de acción
const goBack = () => {
 router.push('/torneos/gestion');
};

const validateForm = () => {
  const requiredFields = [
    { key: 'name', element: document.getElementById('name') },
    { key: 'category', element: document.getElementById('category') },
    { key: 'modality', element: document.getElementById('modality') }
  ];

  let isValid = true;
  requiredFields.forEach(field => {
    if (!form[field.key]) {
      field.element.classList.add('shake');
      setTimeout(() => field.element.classList.remove('shake'), 500);
      isValid = false;
    }
  });

  return isValid;
};

const createTournament = () => {
  if (!validateForm()) {
    showToast('Por favor, complete todos los campos obligatorios.', 'error');
    return;
  }

  console.log('Creando nuevo torneo con datos:', form);
  // Aquí iría la llamada a la API
  showToast('Torneo creado exitosamente.', 'success');
};

const cancelForm = () => {
  console.log('Cancelando formulario...');
  // Redirigir o limpiar el formulario
  goBack();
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
  max-width: 1200px;
  margin: 0 auto;
}

/* --- TOP HEADER (Título y Botón Volver) --- */
.top-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.top-header h2 {
  font-size: 1.5rem;
  color: #333;
  font-weight: 600;
}

.btn-back {
  background-color: #6c757d; /* Gris */
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
}

/* --- FORMULARIO PRINCIPAL --- */
.form-card {
  background: white;
  border-radius: 6px;
  padding: 30px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.form-grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.column {
  padding-bottom: 20px;
}

.section-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #333;
  margin-top: 0;
  margin-bottom: 15px;
  padding-bottom: 5px;
  border-bottom: 1px solid #eee;
}

.section-subtitle {
  font-size: 0.95rem;
  font-weight: 600;
  color: #555;
  margin-bottom: 10px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.form-row.wide-fields {
  grid-template-columns: 1fr;
}

.input-group {
  margin-bottom: 5px;
}

.input-group label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #555;
  margin-bottom: 6px;
}

.input-group input:not([type="checkbox"]),
.input-group select,
.input-group textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  color: #555;
  outline: none;
  min-height: 40px;
}

.input-group textarea {
  resize: vertical;
}

/* Archivo (File Input) */
.file-input input[type="file"] {
  display: none;
}

.file-info {
  display: inline-block;
  padding: 8px 15px;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
  background-color: #f8f8f8;
  color: #3b5bdb; /* Color de link o acción */
  font-size: 0.85rem;
}

/* Checkbox */
.checkbox-group {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.checkbox-group input[type="checkbox"] {
  width: 18px;
  height: 18px;
  margin-right: 10px;
}

.checkbox-group label {
  margin: 0;
  font-weight: 500;
}

/* --- SECCIÓN PREMIOS --- */
.prize-row {
  display: grid;
  grid-template-columns: 0.5fr 2fr 1fr 0.2fr; /* Posición, Descripción, Valor, Botón */
  gap: 15px;
  align-items: flex-end;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px dashed #eee;
}

.prize-row:last-of-type {
  border-bottom: none;
}

.prize-row .input-group {
  margin-bottom: 0;
}

.btn-remove-prize {
  background: transparent;
  border: none;
  color: #dc3545;
  cursor: pointer;
  padding: 10px;
  height: 40px;
}

.btn-remove-prize .icon-svg {
  width: 18px;
  height: 18px;
  stroke: #dc3545;
}

.btn-add-prize {
  background-color: #2ecc71; /* Verde */
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  width: fit-content;
  margin-top: 10px;
}

/* --- FOOTER DE ACCIONES DEL FORMULARIO --- */
.form-actions-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 30px;
  margin-top: 20px;
  border-top: 1px solid #eee;
}

.btn-cancel, .btn-create {
  padding: 10px 20px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
}

.btn-cancel {
  background-color: #f8f9fa; 
  color: #6c757d; 
  border: 1px solid #dee2e6;
}

.btn-create {
  background-color: #3b5bdb; /* Azul */
  color: white;
  border: none;
}

/* Responsive */
@media (max-width: 992px) {
  .form-grid-container {
    grid-template-columns: 1fr; /* 1 columna en tablets */
    gap: 20px;
  }
}

@media (max-width: 600px) {
  .form-row {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  .prize-row {
    grid-template-columns: 0.5fr 1fr 0.5fr auto;
  }
  .prize-description {
    grid-column: 1 / span 3; /* Descripción ocupa más espacio */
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
  top: 10px;
  right: 10px;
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

/* Shake Animation for Validation */
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
}

.shake {
  animation: shake 0.5s ease-in-out;
  border-color: #ff4d4f !important;
}
</style>
