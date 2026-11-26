<template>
  <div class="page-container">
    <EncabezadoAdmin />

    <div class="main-content">
      
      <div class="top-header">
        <h2 class="title-main">EDITAR TORNEO: PRIMER REGIONAL SIERRA NEVADA 2025: RIFLE 10 METROS (CATEGORIA FEMENINA)</h2>
        <div class="top-actions">
            <button class="btn-view" @click="viewTournament">
                <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg> Ver Torneo
            </button>
            <button class="btn-back" @click="goBack">
                <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg> Volver
            </button>
        </div>
      </div>

      <div class="form-card">
        <form @submit.prevent="handleSubmit">
          
          <div class="form-grid">
            
            <fieldset class="form-section info-basica">
              <legend>Información Básica</legend>
              
              <div class="input-group full-width"> 
                <label for="nombre">Nombre del Torneo *</label>
                <input type="text" id="nombre" v-model="form.nombre" required>
              </div>

              <div class="input-group full-width">
                <label for="descripcion">Descripción</label>
                <textarea id="descripcion" v-model="form.descripcion"></textarea>
              </div>
              
              <div class="input-group half-width">
                <label for="categoria">Categoría *</label>
                <select id="categoria" v-model="form.categoria" required>
                  <option value="masculino">Masculino</option>
                  <option value="femenino">Femenino</option>
                </select>
              </div>

              <div class="input-group half-width">
                <label for="modalidad">Modalidad *</label>
                <select id="modalidad" v-model="form.modalidad" required>
                  <option value="pistolas">Pistolas</option>
                  <option value="Escopetas">Escopetas</option>
                  <option value="rifles">Rifles</option>
                </select>
              </div>

              <div class="input-group full-width">
                <label for="imagen">Imagen</label>
                <div class="image-preview-container">
                    <img :src="form.imageUrl || 'placeholder.png'" alt="Imagen Actual" class="image-preview">
                    <div class="file-upload-controls">
                        <input type="file" id="imagen" @change="handleFileUpload" style="display: none;">
                        <button type="button" class="btn-select-file" @click="triggerFileInput">Seleccionar archivo</button>
                        <p class="file-status">Sin archivos seleccionados</p>
                        <p class="file-tip">Deje vacío para mantener la imagen actual</p>
                    </div>
                </div>
              </div>

              <div class="input-group full-width">
                <label for="reglas">Reglas del Torneo</label>
                <textarea id="reglas" v-model="form.reglas" rows="5"></textarea>
              </div>

            </fieldset>

            <fieldset class="form-section configuracion">
              <legend>Configuración</legend>
              
              <div class="input-group full-width">
                <label for="estado">Estado del Torneo</label>
                <select id="estado" v-model="form.estado">
                  <option value="Abierto">Abierto</option>
                   <option value="Cerrrado">Cerrado</option>
                    <option value="En progreso"> En Progreso</option>
                  <option value="Borrador">Borrador</option>
                   <option value="Finalizado">Finalizado</option>
                </select>
              </div>

              <div class="input-group half-width">
                <label for="minParticipantes">Mín. Participantes</label>
                <input type="number" id="minParticipantes" v-model.number="form.minParticipantes" min="0" placeholder="2">
              </div>

              <div class="input-group half-width">
                <label for="maxParticipantes">Máx. Participantes</label>
                <input type="number" id="maxParticipantes" v-model.number="form.maxParticipantes">
              </div>

              <div class="input-group full-width">
                <label for="cuotaInscripcion">Cuota de Inscripción ($)</label>
                <input type="number" id="cuotaInscripcion" v-model.number="form.cuotaInscripcion" min="0">
              </div>
              
              <div class="input-group full-width checkbox-group">
                <input type="checkbox" id="destacado" v-model="form.destacado">
                <label for="destacado">Torneo Destacado</label>
              </div>
            </fieldset>

          </div>

          <fieldset class="form-section fechas">
            <legend>Fechas</legend>
            <div class="dates-grid">
              <div class="dates-column">
                <h4 class="dates-title">Inscripciones</h4>
                
                <div class="input-group half-width">
                  <label for="inicioInscripciones">Inicio Inscripciones</label>
                  <input type="datetime-local" id="inicioInscripciones" v-model="form.inicioInscripciones">
                </div>
                
                <div class="input-group half-width">
                  <label for="finInscripciones">Fin Inscripciones</label>
                  <input type="datetime-local" id="finInscripciones" v-model="form.finInscripciones">
                </div>
              </div>

              <div class="dates-column">
                <h4 class="dates-title">Torneo</h4>
                
                <div class="input-group half-width">
                  <label for="inicioTorneo">Inicio Torneo</label>
                  <input type="datetime-local" id="inicioTorneo" v-model="form.inicioTorneo">
                </div>
                
                <div class="input-group half-width">
                  <label for="finTorneo">Fin Torneo</label>
                  <input type="datetime-local" id="finTorneo" v-model="form.finTorneo">
                </div>
              </div>
            </div>
          </fieldset>

          <fieldset class="form-section premios">
            <legend>Premios</legend>
            
            <div class="prizes-table">
                <div v-for="(prize, index) in form.premios" :key="index" class="prize-row item">
                    <div class="col-pos">{{ prize.posicion }}</div>
                    <div class="col-desc">
                        <input type="text" v-model="prize.descripcion" placeholder="Descripción">
                    </div>
                    <div class="col-value">
                        <input type="number" v-model.number="prize.valor" min="0" placeholder="Valor ($)">
                    </div>
                    <div class="col-actions">
                        <button type="button" class="btn-remove" @click="removePrize(index)">
                            <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                        </button>
                    </div>
                </div>
            </div>

            <button type="button" class="btn-add-prize" @click="addPrize">
                <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg> Agregar Premio
            </button>
          </fieldset>
          
          <fieldset class="form-section invitados">
            <legend>Gestión de Participantes Invitados</legend>
            
            <div class="add-guest-form">
                <h4>Agregar Participante Invitado</h4>
                <div class="guest-input-grid">
                    <input type="text" v-model="newGuest.nombre" placeholder="Nombre Completo *" required>
                    <input type="email" v-model="newGuest.email" placeholder="Email (Opcional)">
                    <input type="tel" v-model="newGuest.telefono" placeholder="Teléfono (Opcional)">
                    <input type="number" v-model.number="newGuest.puntaje" placeholder="Puntaje Inicial (Opcional)">
                    <button type="button" class="btn-add-guest" @click="addGuest">
                        <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg> Agregar Participante
                    </button>
                </div>
            </div>

            <div class="guest-list">
                <h4>Participantes Invitados</h4>
                <div v-for="(guest, index) in form.invitados" :key="index" class="guest-item">
                    <svg class="guest-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                    <span class="guest-name">{{ guest.nombre }}</span>
                    <div class="guest-actions">
                        <button type="button" class="btn-edit-score" @click="editGuestScore(index)">
                            <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg> Editar Puntaje
                        </button>
                        <button type="button" class="btn-remove-guest" @click="removeGuest(index)">
                            <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg> Eliminar
                        </button>
                    </div>
                </div>
            </div>

            <div class="registered-info">
                <h4>Participantes Registrados</h4>
                <p>Los participantes registrados se muestran en la vista del torneo.</p>
            </div>
          </fieldset>
          
          <div class="form-actions sticky-actions">
            <button type="button" class="btn-cancel" @click="cancelForm">Cancelar</button>
            <button type="submit" class="btn-submit">Actualizar Torneo</button>
          </div>
        </form>
      </div>

      <!-- Toast Notification -->
      <div v-if="toastVisible" class="toast-notification" :class="`toast-${toastType}`">
        <p>{{ toastMessage }}</p>
        <button @click="hideToast" class="toast-close">×</button>
      </div>

      <!-- Edit Score Modal -->
      <div v-if="editModalVisible" class="modal-overlay" @click="closeEditModal">
        <div class="modal-content" @click.stop>
          <h3>Editar Puntaje</h3>
          <p><strong>Participante:</strong> {{ currentGuest.nombre }}</p>
          <div class="input-group">
            <label for="newScore">Nuevo Puntaje</label>
            <input type="number" id="newScore" v-model.number="newScore" step="0.01" min="0" :placeholder="currentGuest.puntaje">
          </div>
          <div class="modal-actions">
            <button type="button" class="btn-cancel" @click="closeEditModal">Cancelar</button>
            <button type="button" class="btn-save" @click="saveScore">Guardar</button>
          </div>
        </div>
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

// Edit score modal
const editModalVisible = ref(false);
const currentGuest = ref({});
const newScore = ref(0);

const openEditModal = (guest) => {
  currentGuest.value = guest;
  newScore.value = guest.puntaje;
  editModalVisible.value = true;
};

const closeEditModal = () => {
  editModalVisible.value = false;
  currentGuest.value = {};
  newScore.value = 0;
};

const saveScore = () => {
  if (newScore.value !== null && !isNaN(parseFloat(newScore.value))) {
    currentGuest.value.puntaje = parseFloat(newScore.value).toFixed(2);
    showToast(`Puntaje de ${currentGuest.value.nombre} actualizado exitosamente`, 'success');
    closeEditModal();
  } else {
    showToast('El puntaje debe ser un número válido.', 'error');
  }
};


// Estado inicial del formulario basado en la imagen de edición
const form = reactive({
  nombre: 'PRIMER REGIONAL SIERRA NEVADA 2025: RIFLE 10 METROS (CATEGORIA FEMENINA)',
  descripcion: '',
  categoria: 'femenino',
  modalidad: 'pistolas',
  imageUrl: 'URL_IMAGEN_ACTUAL.png', // URL de la imagen del torneo
  reglas: 'Rifle y Pistola 10 metros:\nSobre seis blancos se realizará la prueba, realizando 10 disparos en cada uno y así completar los 60 disparos de la prueba, los tiros de ensayo previo son libres.\nLa serie de 60 disparos deberán realizarse en un tiempo de 75 minutos.',
  estado: 'Finalizado',
  minParticipantes: 2,
  maxParticipantes: 4,
  cuotaInscripcion: 70000.00,
  destacado: false,
  inicioInscripciones: '2025-04-10T10:00',
  finInscripciones: '2025-02-05T12:00', // Nota: El año es inconsistente en la imagen, se usa 2025.
  inicioTorneo: '2025-03-05T08:00',
  finTorneo: '2025-03-05T02:00',
  premios: [
    { posicion: 1, descripcion: 'UN TROFEO Y MEDALLA DE ORO', valor: 0 },
    { posicion: 2, descripcion: 'MEDALLA DE PLATA', valor: 0 },
    { posicion: 3, descripcion: 'MEDALLA DE BRONCE', valor: 0 },
  ],
  // Invitados simulados
  invitados: [
    { nombre: 'Adriana de la Cruz', email: 'adriana@mail.com', telefono: '3000000000', puntaje: 515.04 },
    { nombre: 'Vanessa Rivera', email: 'vanessa@mail.com', telefono: '3000000000', puntaje: 496.00 },
    { nombre: 'María Angel', email: 'maria@mail.com', telefono: '3000000000', puntaje: 468.08 },
    { nombre: 'Laura Muñoz', email: 'laura@mail.com', telefono: '3000000000', puntaje: 461.03 },
  ]
});

// Estado para agregar nuevo invitado
const newGuest = reactive({
  nombre: '',
  email: '',
  telefono: '',
  puntaje: 0.00
});


const handleFileUpload = (event) => {
  const file = event.target.files ? event.target.files[0] : null;
  if (file) {
      console.log('Archivo seleccionado:', file.name);
      // Aquí podrías generar una URL temporal para la previsualización si fuera necesario
  }
};

const triggerFileInput = () => {
    document.getElementById('imagen').click();
};

const addPrize = () => {
  const nextPos = form.premios.length + 1;
  form.premios.push({
    posicion: nextPos,
    descripcion: '',
    valor: 0
  });
  showToast('Premio agregado exitosamente', 'success');
};

const removePrize = (index) => {
  form.premios.splice(index, 1);
  // Reajustar posiciones
  form.premios.forEach((prize, idx) => {
    prize.posicion = idx + 1;
  });
  showToast('Premio eliminado exitosamente', 'success');
};

const addGuest = () => {
    if (newGuest.nombre.trim()) {
        form.invitados.push({ ...newGuest });
        // Limpiar el formulario
        newGuest.nombre = '';
        newGuest.email = '';
        newGuest.telefono = '';
        newGuest.puntaje = 0.00;
        showToast('Participante agregado exitosamente', 'success');
    } else {
        showToast('El nombre del participante es obligatorio.', 'error');
    }
};

const removeGuest = (index) => {
    form.invitados.splice(index, 1);
    showToast('Participante eliminado exitosamente', 'success');
};

const editGuestScore = (index) => {
    const guest = form.invitados[index];
    openEditModal(guest);
};

const handleSubmit = () => {
  console.log('Formulario de Torneo actualizado:', form);
  // Aquí iría la lógica para enviar el formulario a la API (PUT)
  showToast('Torneo actualizado exitosamente', 'success');
};

const viewTournament = () => {
 router.push('/detalleTorneo')
};

const goBack = () => {
 router.push('/torneos/gestion');
};

const cancelForm = () => {
    router.push('/torneos/gestion');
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

/* --- TOP HEADER (Título y Botones de Acción) --- */
.top-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.title-main {
  font-size: 1.1rem;
  color: #333;
  font-weight: 600;
  margin: 0;
}

.top-actions {
    display: flex;
    gap: 10px;
}

.btn-view {
    background-color: #007bff; /* Azul */
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 4px;
    font-weight: 600;
    font-size: 0.85rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 5px;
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
  display: flex;
  align-items: center;
  gap: 5px;
}

/* --- Form Card y Grid --- */
.form-card {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.form-grid {
  display: grid;
  grid-template-columns: 2fr 1fr; /* Info Básica vs Configuración */
  gap: 30px;
}

.form-section {
  border: none;
  padding: 0;
  margin-bottom: 30px;
}

.form-section legend {
  font-size: 1.1rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 15px;
}

/* --- Estilos de Inputs --- */
.input-group {
  margin-bottom: 15px;
}

.input-group label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #555;
  margin-bottom: 5px;
}

.input-group input:not([type="checkbox"]), 
.input-group select, 
.input-group textarea {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.9rem;
  box-shadow: inset 0 1px 2px rgba(0,0,0,0.05);
}

.input-group textarea {
    resize: vertical;
}

/* Grid Layouts dentro de las secciones */
.info-basica > .input-group, 
.configuracion > .input-group,
.dates-column > .input-group {
    display: inline-block;
    vertical-align: top;
    margin-right: 1%;
}

.half-width {
    width: 49%;
}

.full-width {
    width: 100%;
    margin-right: 0;
}

/* Carga de Imagen */
.image-preview-container {
    display: flex;
    gap: 15px;
    align-items: flex-start;
}
.image-preview {
    width: 70px;
    height: 70px;
    border: 1px solid #ddd;
    border-radius: 4px;
    object-fit: cover;
}
.file-upload-controls {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
}
.btn-select-file {
    background-color: transparent;
    border: 1px solid #007bff;
    color: #007bff;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 0.75rem;
    cursor: pointer;
}
.file-status {
    font-size: 0.8rem;
    color: #999;
    margin: 0;
}
.file-tip {
    font-size: 0.7rem;
    color: #777;
    margin: 0;
}

/* Checkbox */
.checkbox-group {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 10px;
}
.checkbox-group input {
    width: auto;
}
.checkbox-group label {
    margin-bottom: 0;
    font-weight: normal;
}

/* Fechas */
.dates-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
}
.dates-title {
    font-size: 1rem;
    font-weight: 600;
    color: #333;
    margin-top: 0;
    margin-bottom: 10px;
    padding-bottom: 5px;
    border-bottom: 1px solid #eee;
}

/* Premios */
.prizes-table {
    margin-bottom: 15px;
}

.prize-row {
    display: grid;
    grid-template-columns: 0.5fr 3fr 1fr 0.2fr;
    gap: 10px;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid #eee;
}

.prize-row input {
    width: 100%;
    padding: 8px 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 0.9rem;
    box-shadow: inset 0 1px 2px rgba(0,0,0,0.05);
}

.col-pos {
    font-weight: 600;
    text-align: center;
}

.btn-remove {
    background: #dc3545;
    color: white;
    border: none;
    padding: 5px;
    border-radius: 4px;
    cursor: pointer;
    line-height: 1;
}

.btn-add-prize {
    background-color: #28a745; /* Verde */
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
}

/* --- Gestión de Invitados --- */
.invitados {
    grid-column: span 2;
    border-top: 1px solid #ddd;
    padding-top: 30px;
}

.add-guest-form h4, .guest-list h4, .registered-info h4 {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 15px;
    padding: 5px 0;
}

.guest-input-grid {
    display: grid;
    grid-template-columns: 2fr 1.5fr 1fr 1fr 1.5fr; /* Nombre, Email, Teléfono, Puntaje, Botón */
    gap: 10px;
    margin-bottom: 20px;
}

.guest-input-grid input {
    font-size: 0.85rem;
    padding: 8px;
}

.btn-add-guest {
    background-color: #28a745; 
    color: white;
    border: none;
    padding: 8px 15px;
    border-radius: 4px;
    font-weight: 600;
    font-size: 0.85rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
}

/* Listado de Invitados */
.guest-item {
    display: flex;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid #eee;
    font-size: 0.9rem;
}

.guest-icon {
    font-size: 1.1rem;
    color: #28a745;
    margin-right: 10px;
}

.guest-name {
    font-weight: 600;
    color: #333;
    flex-grow: 1;
}

.guest-actions button {
    background: none;
    border: none;
    color: #007bff;
    font-size: 0.8rem;
    margin-left: 10px;
    cursor: pointer;
}

.btn-remove-guest {
    color: #dc3545 !important;
}

.registered-info {
    margin-top: 20px;
}

.registered-info p {
    font-size: 0.85rem;
    color: #777;
    padding: 10px;
    background-color: #f8f9fa;
    border-radius: 4px;
}

/* --- Botones de Acción Final --- */
.form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 15px;
    padding-top: 20px;
    border-top: 1px solid #eee;
    margin-top: 20px;
}

.btn-cancel, .btn-submit {
    padding: 10px 20px;
    border: none;
    border-radius: 4px;
    font-weight: 600;
    font-size: 0.9rem;
    cursor: pointer;
}

.btn-cancel {
    background-color: #6c757d; 
    color: white;
}

.btn-submit {
    background-color: #007bff; 
    color: white;
}

/* Toast Notification - Console Style */
.toast-notification {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 12px 16px;
  background-color: #1e1e1e;
  border: 1px solid #333;
  border-radius: 4px;
  color: #d4d4d4;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 0.85rem;
  font-weight: normal;
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-width: 320px;
  max-width: 500px;
  line-height: 1.4;
}

.toast-success {
  border-left: 4px solid #4ade80;
}

.toast-success::before {
  content: "✓";
  color: #4ade80;
  font-weight: bold;
  margin-right: 8px;
}

.toast-error {
  border-left: 4px solid #f87171;
}

.toast-error::before {
  content: "✗";
  color: #f87171;
  font-weight: bold;
  margin-right: 8px;
}

.toast-close {
  background: none;
  border: none;
  color: #888;
  font-size: 1rem;
  cursor: pointer;
  margin-left: 12px;
  padding: 0;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toast-close:hover {
  color: #ccc;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  max-width: 400px;
  width: 90%;
  text-align: center;
}

.modal-content h3 {
  margin-top: 0;
  color: #333;
  font-size: 1.2rem;
}

.modal-content p {
  margin: 15px 0;
  color: #555;
}

.modal-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
}

.btn-cancel, .btn-save {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
}

.btn-cancel {
  background-color: #6c757d;
  color: white;
}

.btn-save {
  background-color: #28a745;
  color: white;
}

/* Responsive */
@media (max-width: 992px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  .guest-input-grid {
    grid-template-columns: 1fr 1fr;
  }
  .guest-input-grid input {
    width: 100%;
  }
  .guest-input-grid .btn-add-guest {
    grid-column: span 2;
  }
}
</style>