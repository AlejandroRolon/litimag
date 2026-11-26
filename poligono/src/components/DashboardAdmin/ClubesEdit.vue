<template>
  <div class="editar-club-page">
    <div class="toast-container">
      <transition name="toast-fade">
        <div v-if="toastVisible" :class="['toast-notification', toastType]">
          <span v-html="toastMessage"></span>
          <button class="toast-close" @click="hideToast">×</button>
        </div>
      </transition>
    </div>

    <EncabezadoAdmin />

    <div class="editar-club-container">
      <div class="page-header">
        <h1 class="page-title">Editar Club: {{ clubOriginal.nombre }}</h1>
        <router-link to="/verClub" class="btn-volver" @click="volver">VOLVER</router-link>
      </div>

      <div class="form-card">
        <div class="form-group">
          <label for="nombreClub">Nombre del Club</label>
          <input type="text" id="nombreClub" v-model="clubEditado.nombre" placeholder="Nombre del Club" class="form-input" />
        </div>

        <div class="form-group">
          <label for="descripcionClub">Descripción</label>
          <textarea id="descripcionClub" v-model="clubEditado.descripcion" placeholder="Descripción opcional del club..." class="form-textarea"></textarea>
          <p class="input-hint">Opcional. Describe el propósito o características del club</p>
        </div>

        <div class="form-group">
          <label>Plantilla de Carnet del Club</label>
          <p class="plantilla-actual-label">Plantilla actual:</p>
          <div class="plantilla-actual-preview">
            <div class="image-placeholder">
                            <span class="placeholder-text">Plantilla de Carnet</span>
            </div>
            <input type="file" id="plantillaCarnet" @change="handleFileUpload" hidden ref="fileInput" />
          </div>

          <div class="file-input-group">
            <button class="btn-seleccionar-archivo" @click="openFilePicker">Seleccionar archivo</button>
            <span class="file-name">{{ clubEditado.plantillaCarnetNombre || 'Sin archivos seleccionados' }}</span>
          </div>

          <p class="input-hint small-margin">Selecciona una nueva imagen para reemplazar la plantilla actual (máximo 10MB)</p>
          <p class="input-hint">Esta imagen se usará como fondo/diseño para la carné de los miembros de este club</p>
        </div>
        
        <div class="info-card">
          <h4>Información del Club</h4>
          <ul>
            <li> <strong>Miembros actuales:</strong> {{ clubOriginal.miembros }}</li>
            <li> <strong>Creado:</strong> {{ clubOriginal.fechaCreacion }} {{ clubOriginal.horaCreacion }}</li>
            <li> <strong>Última actualización:</strong>{{ clubOriginal.ultimaActualizacion }}</li>
          </ul>
        </div>

        <div class="form-actions">
          <router-link to="/clubes" class="btn-cancelar" @click="cancelar">CANCELAR</router-link>
          <button class="btn-actualizar-club" @click="actualizarClub">ACTUALIZAR CLUB</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import EncabezadoAdmin from './EncabezadoAdmin.vue'; // Asegúrate de que la ruta sea correcta

// --- Datos Simulados (Normalmente vendrían de un API/prop) ---
const clubOriginal = ref({
    id: 1,
    nombre: 'CLUB DE TIRO A.N.L',
    descripcion: 'Club importado desde CSV',
    miembros: 122,
    fechaCreacion: '05/06/2025',
    horaCreacion: '12:09',
    ultimaActualizacion: '18/06/2025 03:47',
    // La URL real de la plantilla actual iría aquí
    plantillaActualUrl: '/path/to/current/carnet.jpg' 
});

// Estado reactivo para los datos que se pueden editar
const clubEditado = ref({
    nombre: '',
    descripcion: '',
    plantillaCarnet: null, // Guardará el objeto File para la nueva plantilla
    plantillaCarnetNombre: '', // Nombre del nuevo archivo
});

// Referencia al input de tipo 'file' oculto
const fileInput = ref(null);

// --- Toast Notification ---
const toastVisible = ref(false);
const toastMessage = ref('');
const toastType = ref('success'); // 'success', 'error', 'warning'

onMounted(() => {
    // Inicializar el formulario con los datos originales al montar
    clubEditado.value.nombre = clubOriginal.value.nombre;
    clubEditado.value.descripcion = clubOriginal.value.descripcion;
});

// --- Manejo de Archivos ---

const openFilePicker = () => {
    fileInput.value.click();
};

const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
        clubEditado.value.plantillaCarnet = file;
        clubEditado.value.plantillaCarnetNombre = file.name;
        console.log('Nuevo archivo seleccionado:', file.name);
    } else {
        clubEditado.value.plantillaCarnet = null;
        clubEditado.value.plantillaCarnetNombre = '';
    }
};

// --- Métodos de Acción ---

const volver = () => {
 
};

const cancelar = () => {
    volver();
};

const actualizarClub = () => {
    // Lógica para enviar los datos actualizados
    if (!clubEditado.value.nombre.trim()) {
        showToast('El nombre del club es obligatorio.', 'error');
        return;
    }

    const cambios = {
        nombre: clubEditado.value.nombre,
        descripcion: clubEditado.value.descripcion,
        nuevaPlantilla: clubEditado.value.plantillaCarnet ? clubEditado.value.plantillaCarnet.name : 'No se cambió la plantilla',
    };

    console.log('Actualizando club con cambios:', cambios);
    showToast(`Club "${clubEditado.value.nombre}" actualizado con éxito!`, 'success');
    // Aquí se enviaría la data a una API (ej: usando fetch o axios)
    // Luego se recargaría la data o se navegaría a la vista de detalles.
    volver();
};

// --- Toast Methods ---
const showToast = (message, type = 'success') => {
    toastMessage.value = message;
    toastType.value = type;
    toastVisible.value = true;

    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideToast();
    }, 5000);
};

const hideToast = () => {
    toastVisible.value = false;
};
</script>

<style scoped>
/* --- GENERAL PAGE STYLES --- */
.editar-club-page {
    background-color: #f7f9fc;
    min-height: 100vh;
}

.editar-club-container {
    padding: 20px;
    max-width: 700px; /* Ancho ajustado para la vista de edición */
    margin: 0 auto;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* --- PAGE HEADER --- */
.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
    padding-left: 10px;
}

.page-title {
    font-size: 1.5rem;
    font-weight: 600;
    color: #333;
    margin: 0;
}

.btn-volver {
    padding: 8px 16px;
    background-color: #5b626e; /* Gris oscuro */
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 600;
    transition: background-color 0.2s;
    text-decoration: none; 
}

.btn-volver:hover {
    background-color: #495057;
}

/* --- FORM CARD --- */
.form-card {
    background-color: #fff;
    padding: 30px;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.form-group {
    margin-bottom: 25px;
}

.form-group label {
    display: block;
    font-size: 1rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 8px;
}

.form-input,
.form-textarea {
    width: 100%;
    padding: 10px 15px;
    border: 1px solid #ccc;
    border-radius: 5px;
    font-size: 1rem;
    box-sizing: border-box;
    transition: border-color 0.2s;
}

.form-textarea {
    min-height: 80px;
    resize: vertical;
}

.form-input:focus,
.form-textarea:focus {
    border-color: #4c7ef3;
    outline: none;
    box-shadow: 0 0 0 2px rgba(76, 126, 243, 0.2);
}

.input-hint {
    font-size: 0.85rem;
    color: #6c757d;
    margin-top: 5px;
}

.input-hint.small-margin {
    margin-top: 10px;
}

/* --- PLANTILLA ACTUAL --- */
.plantilla-actual-label {
    font-size: 0.9rem;
    font-weight: 500;
    color: #555;
    margin-bottom: 5px;
}

.plantilla-actual-preview {
    margin-bottom: 10px;
}

.image-placeholder {
    width: 150px;
    height: 100px;
    background-color: #eee;
    border: 1px dashed #ccc;
    border-radius: 4px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 10px;
    position: relative;
    overflow: hidden;
}

.placeholder-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 0.75rem;
    color: #888;
}

/* --- FILE INPUT GROUP --- */
.file-input-group {
    display: flex;
    align-items: center;
    gap: 10px;
}

.btn-seleccionar-archivo {
    padding: 8px 15px;
    background-color: #f0f0f0;
    color: #333;
    border: 1px solid #ccc;
    border-radius: 5px;
    cursor: pointer;
    font-size: 0.9rem;
    transition: background-color 0.2s;
}

.btn-seleccionar-archivo:hover {
    background-color: #e0e0e0;
}

.file-name {
    flex-grow: 1;
    color: #555;
    font-size: 0.9rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

/* --- INFO CARD (Información del Club) --- */
.info-card {
    background-color: #f8f9fa; /* Fondo gris muy claro */
    border: 1px solid #dee2e6;
    padding: 15px;
    border-radius: 8px;
    margin-top: 30px;
    margin-bottom: 30px;
}

.info-card h4 {
    font-size: 1rem;
    color: #333;
    margin-top: 0;
    margin-bottom: 10px;
    font-weight: 700;
    border-bottom: 1px solid #eee;
    padding-bottom: 8px;
}

.info-card ul {
    list-style: none;
    padding-left: 0;
    margin: 0;
    color: #555;
    font-size: 0.9rem;
}

.info-card ul li {
    margin-bottom: 5px;
    line-height: 1.4;
}

.info-card ul li strong {
    font-weight: 600;
    color: #343a40;
}

/* --- FORM ACTIONS --- */
.form-actions {
    display: flex;
    justify-content: flex-end; 
    gap: 10px;
    padding-top: 20px;
    border-top: 1px solid #eee;
    margin-top: 30px;
}

.btn-cancelar {
    padding: 10px 20px;
    background-color: #e0e0e0;
    color: #333;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 12px;
    font-weight: 600;
    transition: background-color 0.2s;
    text-decoration: none; 
}

.btn-cancelar:hover {
    background-color: #c7c7c7;
}

.btn-actualizar-club {
    padding: 10px 20px;
    background-color: #0f1938; /* Usamos el color principal de los botones de acción */
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 12px;
    font-weight: 600;
    transition: background-color 0.2s;
}

.btn-actualizar-club:hover {
    background-color: #14275e;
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

/* --- RESPONSIVE ADJUSTMENTS --- */
@media (max-width: 768px) {
    .editar-club-container {
        padding: 15px;
    }

    .form-card {
        padding: 20px;
    }

    .form-actions {
        flex-direction: column;
        align-items: stretch;
    }

    .btn-cancelar,
    .btn-actualizar-club {
        width: 100%;
        text-align: center;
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