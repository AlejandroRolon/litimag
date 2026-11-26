<template>
  <div class="form-producto-container">
    <div class="toast-container">
      <transition name="toast-fade">
        <div v-if="toastVisible" :class="['toast-notification', toastType]">
          <span v-html="toastMessage"></span>
          <button class="toast-close" @click="hideToast">×</button>
        </div>
      </transition>
    </div>

    <EncabezadoAdmin />

    <div class="form-content">
      <div class="form-card">
        <header class="form-header">
          <h1>Editar Producto</h1>
        </header>

        <form @submit.prevent="actualizarProducto" class="product-form" novalidate>
          <div class="form-group">
            <label for="nombre">Nombre</label>
            <input type="text" id="nombre" v-model="producto.nombre">
            <div class="mensaje-error" id="nombreError"></div>
          </div>

          <div class="form-group">
            <label for="descripcion">Descripción</label>
            <textarea id="descripcion" v-model="producto.descripcion"></textarea>
          </div>

          <div class="form-group">
            <label for="categoria">Categoría</label>
            <select id="categoria" v-model="producto.categoria">
              <option value="global">Producto Global (Todas las categorías)</option>
              <option v-for="cat in categoriasDisponibles" :key="cat" :value="cat">{{ cat }}</option>
            </select>
            <small class="help-text">Si no seleccionas una categoría, el producto estará disponible en todas las categorías</small>
          </div>

          <div class="form-group">
            <label for="precio">Precio</label>
            <input type="number" id="precio" v-model.number="producto.precio" min="0" step="0.01">
            <div class="mensaje-error" id="precioError"></div>
          </div>

          <div class="form-group">
            <label for="stock">Stock</label>
            <input type="number" id="stock" v-model.number="producto.stock" min="0" required>
          </div>
          
          <div class="form-group section-divider">
            <label class="section-title">Configuración de Promoción por Lotes</label>
            <div class="checkbox-group">
              <input type="checkbox" id="activarPromocion" v-model="producto.activarPromocion">
              <label for="activarPromocion" class="checkbox-label">Activar Promoción por Lotes</label>
            </div>
          </div>

          <div class="form-group">
            <label for="tipo">Tipo</label>
            <select id="tipo" v-model="producto.tipo" required>
              <option disabled value="">Seleccione un tipo</option>
              <option>Munición</option>
              <option>Arma Corta</option>
              <option>Arma Larga</option>
              <option>Accesorio</option>
            </select>
          </div>
          
          <div class="form-group form-group-checkbox">
            <div class="checkbox-group">
                <input type="checkbox" id="estadoActivo" v-model="producto.activo">
                <label for="estadoActivo" class="checkbox-label">Activo</label>
            </div>
          </div>

          <div class="form-actions right-align">
            <button type="button" class="btn btn-cancelar" @click="cancelar">CANCELAR</button>
            <button type="submit" class="btn btn-guardar">GUARDAR</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import EncabezadoAdmin from './EncabezadoAdmin.vue'; 

// --- SIMULACIÓN DE DATOS CARGADOS (Ajustado para el nuevo checkbox 'activo') ---
const productoCargado = {
    id: 123,
    nombre: 'prueba2',
    descripcion: '',
    categoria: 'global', 
    precio: 100.00,
    stock: 0,
    activo: true, // Nuevo campo booleano que mapea el checkbox
    activarPromocion: true,
    tipo: 'Munición',
};

// --- ESTADO REACTIVO DEL FORMULARIO CON DATOS CARGADOS ---
const producto = ref({ ...productoCargado });

const categoriasDisponibles = ref([
    'Táctico',
    'Caza',
    'Defensa Personal'
]);

const router = useRouter();

// Toast notification
const toastVisible = ref(false);
const toastMessage = ref('');
const toastType = ref('success');

// --- MÉTODOS ---
const actualizarProducto = () => {
  // Limpiar errores previos
  limpiarError('nombre');
  limpiarError('precio');

  let hayErrores = false;

  // Validar nombre de producto
  if (!producto.value.nombre.trim()) {
    mostrarError('nombre', 'El nombre del producto es obligatorio.');
    hayErrores = true;
  }

  // Validar precio de producto
  if (producto.value.precio <= 0) {
    mostrarError('precio', 'El precio del producto debe ser mayor a 0.');
    hayErrores = true;
  }

  // Si hay errores de validación, detener envío
  if (hayErrores) {
    return;
  }

  // Lógica para enviar los datos del producto a la API/backend
  console.log(`Enviando actualización para Producto ID ${producto.value.id}:`, producto.value);
  showToast(`Producto "${producto.value.nombre}" actualizado con éxito!`, 'success');

  // Aquí iría el código para hacer el PUT
};

const cancelar = () => {
  router.push('/ventas/productos');
  // Aquí iría la lógica para redirigir o cerrar el modal
};

// Validation methods
const mostrarError = (idEntrada, mensaje) => {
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
};

const limpiarError = (idEntrada) => {
  const entrada = document.getElementById(idEntrada);
  const elementoError = document.getElementById(idEntrada + 'Error');

  if (entrada && elementoError) {
    entrada.classList.remove('error');
    elementoError.classList.remove('mostrar');
  }
};

// Toast methods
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
/* --------------------------------------------------------------------- */
/* CSS (ESTILOS) - Ajustes para alinear botones a la derecha y checkbox de Estado */
/* --------------------------------------------------------------------- */

.form-producto-container {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.form-content {
  padding: 20px;
  display: flex;
  justify-content: center;
}

/* --- Tarjeta del Formulario --- */
.form-card {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 800px;
  padding: 30px;
}

.form-header {
  padding-bottom: 20px;
  border-bottom: 1px solid #e0e0e0;
  margin-bottom: 30px;
}

.form-header h1 {
  font-size: 1.5rem;
  font-weight: 500;
  color: #333;
  margin: 0;
}

/* --- Grupos de Campos --- */
.product-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #555;
  margin-bottom: 8px;
}

/* Campos de entrada (Input, Select, Textarea) */
.form-group input:not([type="checkbox"]),
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
  box-sizing: border-box;
  background-color: #fff;
}

.form-group textarea {
  resize: vertical;
  min-height: 100px;
}

.form-group select {
  appearance: none; 
  padding-right: 30px; 
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path fill="%23666" d="M7 10l5 5 5-5z"/></svg>');
  background-repeat: no-repeat;
  background-position: right 10px top 50%;
}

/* Texto de ayuda */
.help-text {
  font-size: 0.8rem;
  color: #888;
  margin-top: 5px;
}

/* Título de sección */
.section-title {
  font-size: 1rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px !important;
}

/* --- Checkbox y Label (General y Estado) --- */
.checkbox-group {
  display: flex;
  align-items: center;
  gap: 3px;
  margin-top: 5px; /* Para el checkbox de Promoción */
}
.form-group-checkbox .checkbox-group {
    /* Ajuste para el checkbox de 'Activo' */
    margin-top: 0; 
}

.checkbox-group input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.checkbox-label {
  font-weight: 400 !important;
  color: #333;
  margin: 10px;
}

/* --- Botones de Acción (Alineación corregida) --- */
.form-actions {
  display: flex;
  gap: 10px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
  margin-top: 10px;
}

/* Alineación a la derecha para los botones */
.form-actions.right-align {
    justify-content: flex-end; /* CRUCIAL para alinear a la derecha */
}

.btn {
  padding: 10px 20px;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  text-transform: uppercase;
  font-size: 0.9rem;
}

.btn-guardar {
  background-color: #333d47;
  color: #fff;
  border: 1px solid #333d47;
}

.btn-guardar:hover {
  background-color: #1e242a;
}

.btn-cancelar {
  background-color: #fff;
  color: #333d47;
  border: 1px solid #ccc;
}

.btn-cancelar:hover {
  background-color: #f0f0f0;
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
input.error {
  border-color: #ef4444;
  animation: sacudir 0.4s ease-in-out;
}

input.error:focus {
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
