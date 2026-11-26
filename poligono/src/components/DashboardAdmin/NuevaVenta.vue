<template>
  <div class="form-venta-container">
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
          <h1>Nueva Venta</h1>
          <button class="btn btn-volver" @click="volver">
            <span class="icon">←</span> Volver
          </button>
        </header>

        <form @submit.prevent="registrarVenta" class="venta-form" novalidate>

          <div class="form-section-grid">

            <div class="form-group">
              <label for="cliente">Cliente</label>
              <select id="cliente" v-model="venta.clienteId">
                <option disabled value="">Buscar cliente...</option>
                <option value="1">Cliente A</option>
                <option value="2">Cliente B</option>
              </select>
              <div class="mensaje-error" id="clienteError"></div>
            </div>

            <div class="form-group">
              <label for="categoria">Categoría</label>
              <select id="categoria" v-model="venta.categoriaSeleccionada">
                <option disabled value="">Seleccione una categoría</option>
                <option value="Táctico">Táctico</option>
                <option value="Caza">Caza</option>
              </select>
            </div>

            <div class="form-group">
              <label for="producto">Producto</label>
              <select id="producto" v-model="venta.productoId" :disabled="!venta.categoriaSeleccionada" required>
                <option disabled value="">Primero seleccione una categoría</option>
              </select>
            </div>

            <div class="form-group">
              <label for="cantidad">Cantidad</label>
              <input type="number" id="cantidad" v-model.number="venta.cantidad" min="1" required>
            </div>

          </div>
          
          <hr class="section-divider-line">

          <h2 class="section-title-h2">Información de Precios</h2>
          
          <div class="form-section-grid price-inputs">
            
            <div class="form-group">
              <label for="precioSugerido">Precio Sugerido (Total)</label>
              <input type="text" id="precioSugerido" :value="calcularTotales.precioSugeridoTotal.toFixed(2)" disabled class="disabled-input">
              <small class="help-text">Precio automático del sistema</small>
            </div>

            <div class="form-group">
              <label for="precioUnitarioFinal">Precio Unitario Final</label>
              <input type="number" id="precioUnitarioFinal" v-model.number="venta.precioUnitarioFinal" min="0" step="0.01">
              <small class="help-text">Puede modificar para aplicar descuentos</small>
            </div>

            <div class="form-group">
              <label for="descuentoAdicional">Descuento Adicional</label>
              <input type="number" id="descuentoAdicional" v-model.number="venta.descuentoAdicional" min="0" step="0.01">
            </div>

          </div>

          <div class="totals-display">
            <div class="total-item">
              <span class="label">Subtotal:</span>
              <span class="value">{{ formatCurrency(calcularTotales.subtotal) }}</span>
            </div>
            <div class="total-item discount-item">
              <span class="label">Descuento:</span>
              <span class="value discount-value">{{ formatCurrency(calcularTotales.descuento, true) }}</span>
            </div>
            <div class="total-item total-final-item">
              <span class="label">Total Final:</span>
              <span class="value total-final-value">{{ formatCurrency(calcularTotales.totalFinal) }}</span>
            </div>
            <div class="total-item saving-item">
              <span class="label">Ahorro:</span>
              <span class="value-saving-value">{{ formatCurrency(calcularTotales.ahorro) }}</span>
            </div>
          </div>
          
          <hr class="section-divider-line">

          <h2 class="section-title-h2">Información de Pago</h2>

          <div class="form-section-grid payment-inputs">
            
            <div class="form-group">
              <label for="montoPagado">Monto Pagado</label>
              <input type="number" id="montoPagado" v-model.number="venta.montoPagado" min="0" step="0.01">
            </div>

            <div class="form-group">
              <label>Saldo Pendiente:</label>
              <div class="saldo-pendiente-box">
                {{ formatCurrency(calcularTotales.saldoPendiente) }}
              </div>
            </div>

          </div>

          <div class="form-group notes-group">
            <label for="notas">Notas (Opcional)</label>
            <textarea id="notas" v-model="venta.notas" placeholder="Información adicional sobre la venta..."></textarea>
          </div>

          <div class="form-actions right-align">
            <button type="button" class="btn btn-cancelar" @click="cancelar">Cancelar</button>
            <button type="submit" class="btn btn-registrar">
              <span class="icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <polyline points="17,21 17,13 7,13 7,21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="m7 3v5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
              Registrar Venta
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import EncabezadoAdmin from './EncabezadoAdmin.vue'; 

const router = useRouter();

// --- ESTADO REACTIVO DEL FORMULARIO ---
const venta = ref({
  clienteId: '',
  categoriaSeleccionada: 'Táctico',
  productoId: '',
  cantidad: 1,

  // Valores iniciales
  precioBaseUnitarioSugerido: 100.00,
  precioUnitarioFinal: 100.00,
  descuentoAdicional: 0.00,

  // Información de Pago
  montoPagado: 0.00,
  notas: '',
});

// Toast notification
const toastVisible = ref(false);
const toastMessage = ref('');
const toastType = ref('success');

// --- FUNCIÓN DE UTILIDAD ---
const formatCurrency = (value, isNegative = false) => {
    const formattedValue = Math.abs(value).toFixed(2);
    const sign = isNegative && value < 0 ? '-' : '';
    return `${sign}$${formattedValue}`;
};

// --- PROPIEDADES COMPUTADAS para Cálculos ---
const calcularTotales = computed(() => {
  const cantidad = venta.value.cantidad || 0;
  const precioUnitarioFinal = venta.value.precioUnitarioFinal || 0;
  const descuentoAdicional = venta.value.descuentoAdicional || 0;
  const precioBaseUnitarioSugerido = venta.value.precioBaseUnitarioSugerido || 0;
  const montoPagado = venta.value.montoPagado || 0;

  const precioSugeridoTotal = precioBaseUnitarioSugerido * cantidad;
  const subtotal = precioUnitarioFinal * cantidad;
  const totalFinal = subtotal - descuentoAdicional;
  
  const descuentoTotal = precioSugeridoTotal - totalFinal;
  const ahorro = descuentoTotal;
  const saldoPendiente = totalFinal - montoPagado;

  return {
    precioSugeridoTotal: Math.max(0, precioSugeridoTotal),
    subtotal: Math.max(0, subtotal), 
    descuento: descuentoTotal, 
    totalFinal: Math.max(0, totalFinal),
    ahorro: Math.max(0, ahorro),
    saldoPendiente: Math.max(0, saldoPendiente),
  };
});


// --- MÉTODOS ---
const registrarVenta = () => {
  // Limpiar errores previos
  limpiarError('cliente');

  let hayErrores = false;

  // Validar cliente
  if (!venta.value.clienteId) {
    mostrarError('cliente', 'Debe seleccionar un cliente.');
    hayErrores = true;
  }

  // Si hay errores de validación, detener envío
  if (hayErrores) {
    return;
  }

  // Lógica para enviar los datos de la venta a la API/backend
  console.log('Registrando Venta:', venta.value, 'Totales:', calcularTotales.value);
  showToast('Venta registrada exitosamente!', 'success');

  // Aquí iría el código para hacer el POST
};

const cancelar = () => {
  router.push('/ventas/gestion')
};

const volver = () => {
  router.push('/ventas/gestion')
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
    entrada.addEventListener('change', function handler() {
      entrada.classList.remove('error');
      elementoError.classList.remove('mostrar');
      entrada.removeEventListener('change', handler);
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

.form-venta-container {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.form-content {
  padding: 20px;
  display: flex;
  justify-content: center;
}

.form-card {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 900px; 
  padding: 30px;
}

/* --- Header y Botón Volver --- */
.form-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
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

.btn-volver {
  background-color: #6c757d; 
  color: #fff;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
}

/* --- Estructura del Formulario --- */
.venta-form {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.form-section-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}
.price-inputs {
    grid-template-columns: repeat(3, 1fr);
}
.payment-inputs {
    grid-template-columns: repeat(2, 1fr);
    max-width: 500px;
    gap: 30px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-size: 0.9rem;
  font-weight: 500;
  color: #555;
  margin-bottom: 8px;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
  box-sizing: border-box;
}

.disabled-input {
    background-color: #f8f8f8;
    color: #888;
}

.help-text {
  font-size: 0.8rem;
  color: #888;
  margin-top: 5px;
}

/* Títulos de Sección y Separadores */
.section-title-h2 {
    font-size: 1.1rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 5px;
}
.section-divider-line {
    border: 0;
    height: 1px;
    background-color: #e0e0e0;
    margin: 10px 0 20px 0;
}


/* --- Display de Totales: ESTILOS ACTUALIZADOS --- */
.totals-display {
    display: flex; /* Mantenemos flex para compatibilidad, aunque usamos grid */
    width: 100%;
    max-width: none;
    /* Estilos añadidos por el usuario */
    background-color: rgb(249 250 251); 
    border-radius: .5rem; 
    
    /* Configuración de Grid */
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr)); /* grid-template-columns: repeat(4, 1fr) */
    gap: 20px;
    padding: 15px 20px; /* Padding interno */
    margin: 10px 0 30px 0;
}

.total-item {
    display: flex;
    flex-direction: column;
    text-align: left; 
}

.total-item .label {
    font-size: 0.85rem;
    color: #555;
    margin-bottom: 5px;
    font-weight: 500;
}

.total-item .value {
    font-size: 1.2rem;
    font-weight: 600;
    color: 37 99 235;
    text-align: left; 
}



/* Colores específicos solicitados */
.discount-value {
    color: rgb(220 38 38); /* Rojo */
}
.total-final-value {
    color: rgb(37 99 235); /* Azul */
}
.value-saving-value {
    color: rgb(22 163 74); /* Verde */
    font-size: 1.2rem;
    font-weight: 600;
}


/* --- Saldo Pendiente Box --- */
.saldo-pendiente-box {
    padding: 10px 12px;
    background-color: #fff3e0; 
    border: 1px solid #ffcc80; 
    border-radius: 4px;
    font-weight: 600;
    color: #ff9800; 
    font-size: 1rem;
    text-align: left;
}


/* --- Botones de Acción (Footer) --- */
.form-actions {
  display: flex;
  gap: 10px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
  margin-top: 30px;
  justify-content: flex-end; 
}

.btn-cancelar {
  background-color: #fff;
  color: #333d47;
  border: 1px solid #ccc;
  padding: 10px 20px;
  border-radius: 4px;
}

.btn-registrar {
  background-color: #007bff;
  color: #fff;
  border: 1px solid #007bff;
  padding: 10px 20px;
  border-radius: 4px;
  font-weight: 600;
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
select.error {
  border-color: #ef4444;
  animation: sacudir 0.4s ease-in-out;
}

select.error:focus {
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
