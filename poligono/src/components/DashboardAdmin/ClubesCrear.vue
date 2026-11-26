<template>
  <div class="crear-club-page">
    <div class="toast-container">
      <transition name="toast-fade">
        <div v-if="toastVisible" :class="['toast-notification', toastType]">
          <span v-html="toastMessage"></span>
          <button class="toast-close" @click="hideToast">×</button>
        </div>
      </transition>
    </div>

    <EncabezadoAdmin />

    <div class="crear-club-container">
      <div class="page-header">
        <h1 class="page-title">Crear Nuevo Club</h1>
        <router-link to="/clubes" class="btn-volver" @click="volver">VOLVER</router-link>
      </div>

      <div class="form-card">
        <div class="form-group">
          <label for="nombreClub">Nombre del Club</label>
          <input type="text" id="nombreClub" v-model="club.nombre" placeholder="Nombre del Club" class="form-input" />
        </div>

        <div class="form-group">
          <label for="descripcionClub">Descripción</label>
          <textarea id="descripcionClub" v-model="club.descripcion" placeholder="Descripción opcional del club..." class="form-textarea"></textarea>
          <p class="input-hint">Opcional. Describe el propósito o características del club</p>
        </div>

        <div class="form-group">
          <label for="plantillaCarnet">Plantilla de Carnet del Club</label>
          <div class="file-input-group">
            <input type="file" id="plantillaCarnet" @change="handleFileUpload" hidden ref="fileInput" />
            <button class="btn-seleccionar-archivo" @click="openFilePicker">Seleccionar archivo</button>
            <span class="file-name">{{ club.plantillaCarnetNombre || 'Sin archivos seleccionados' }}</span>
          </div>
          <p class="input-hint">Opcional. Sube la plantilla de carnet personalizada del club (máximo 10MB, formatos: JPG, PNG, GIF)</p>
          <p class="input-hint">Esta imagen se usará como fondo/diseño para la carnets de los miembros de este club</p>
        </div>

        <div class="info-card">
          <h4>Información</h4>
          <ul>
            <li>Una vez creado el club, podrás agregar usuarios desde la vista de detalles</li>
            <li>Los usuarios pueden pertenecer a múltiples clubes</li>
            <li>Solo los administradores pueden gestionar clubes</li>
            <li>La plantilla de carnet aparecerá como fondo en los carnets de club de los miembros</li>
            <li>Si no subes plantilla, se usará el diseño estándar del carnet de club</li>
          </ul>
        </div>

        <div class="form-actions">
          <router-link to="/clubes" class="btn-cancelar" @click="cancelar">CANCELAR</router-link>
          <button class="btn-crear-club" @click="crearClub">CREAR CLUB</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import EncabezadoAdmin from './EncabezadoAdmin.vue'; // Asegúrate de que la ruta sea correcta

// Estado reactivo para los datos del club
const club = ref({
  nombre: '',
  descripcion: '',
  plantillaCarnet: null, // Guardará el objeto File
  plantillaCarnetNombre: '', // Guardará el nombre del archivo para mostrar
});

// Referencia al input de tipo 'file' oculto
const fileInput = ref(null);

// --- Toast Notification ---
const toastVisible = ref(false);
const toastMessage = ref('');
const toastType = ref('success'); // 'success', 'error', 'warning'

// Función para abrir el diálogo de selección de archivo
const openFilePicker = () => {
  fileInput.value.click();
};

// Función para manejar la selección del archivo
const handleFileUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    club.value.plantillaCarnet = file;
    club.value.plantillaCarnetNombre = file.name;
    console.log('Archivo seleccionado:', file.name);
  } else {
    club.value.plantillaCarnet = null;
    club.value.plantillaCarnetNombre = '';
  }
};

// Métodos de acción
const volver = () => {

};

const cancelar = () => {
  // Opcional: navegar a la página anterior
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

const crearClub = () => {
  // Lógica para crear el club
  if (!club.value.nombre.trim()) {
    showToast('El nombre del club es obligatorio.', 'warning');
    return;
  }

  console.log('Creando club con los siguientes datos:', {
    nombre: club.value.nombre,
    descripcion: club.value.descripcion,
    plantillaCarnet: club.value.plantillaCarnet ? club.value.plantillaCarnet.name : 'Ninguna',
  });

  showToast(`Club "${club.value.nombre}" creado con éxito!`, 'success');
  // Aquí se enviaría la data a una API
  // Luego podrías navegar a la página de detalles del club o a la gestión de clubes
  volver();
};
</script>

<style scoped>
/* --- GENERAL PAGE STYLES --- */
.crear-club-page {
  background-color: #f7f9fc;
  min-height: 100vh;
}

.crear-club-container {
  padding: 20px;
  max-width: 800px; /* Ancho máximo para el formulario */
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
  font-size: 1.8rem;
  font-weight: 700;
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
  font-size: 12px;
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
  margin-bottom: 20px;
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
  box-sizing: border-box; /* Incluye padding y border en el width */
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-textarea {
  min-height: 100px;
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

/* --- FILE INPUT GROUP --- */
.file-input-group {
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 8px;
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

/* --- INFO CARD --- */
.info-card {
  background-color: #e6f7ff; /* Fondo azul claro */
  border: 1px solid #91d5ff; /* Borde azul */
  padding: 15px;
  border-radius: 8px;
  margin-top: 30px;
  margin-bottom: 30px;
}

.info-card h4 {
  font-size: 1.1rem;
  color: #212121; /* Color de texto más oscuro para el título */
  margin-top: 0;
  margin-bottom: 10px;
}

.info-card ul {
  list-style: disc; /* Puntos de lista */
  padding-left: 20px;
  margin: 0;
  color: #555;
  font-size: 0.9rem;
}

.info-card ul li {
  margin-bottom: 5px;
  line-height: 1.4;
}

/* --- FORM ACTIONS --- */
.form-actions {
  display: flex;
  justify-content: flex-end; /* Alinear a la derecha */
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

.btn-crear-club {
  padding: 10px 20px;
  background-color: #4c7ef3;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  transition: background-color 0.2s;
}

.btn-crear-club:hover {
  background-color: rgb(18, 44, 114);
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
  .crear-club-container {
    padding: 15px;
  }

  .page-title {
    font-size: 1.5rem;
  }

  .form-card {
    padding: 20px;
  }

  .form-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .btn-cancelar,
  .btn-crear-club {
    width: 100%;
  }
}
</style>