<template>
  <div class="reserva-detalle-page">
    
    <div class="toast-container">
      <transition name="toast-fade">
        <div v-if="toastVisible" :class="['toast-notification', toastType]">
          <span v-html="toastMessage"></span>
          <button class="toast-close" @click="hideToast">×</button>
        </div>
      </transition>
    </div>
    <EncabezadoAdmin />

    <div class="reserva-detalle-container">
      <div class="header-reserva">
        <span class="reserva-id">Reserva #{{ reserva.id }}</span>
        <button class="btn-volver-reservas" @click="goBack">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Volver a Reservas
        </button>
      </div>

      <div class="card-principal">
        
        <div class="seccion-informacion-superior">
          <div class="info-cliente">
            <h3>
              <svg class="icon-card icon-azul" viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="currentColor" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              Información del Cliente
            </h3>
            <div class="info-item">
              <p class="label">Nombre completo:</p>
              <p class="valor text-dark">
                <svg class="icon-small icon-azul" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                {{ reserva.cliente.nombre }}
              </p>
            </div>
            <div class="info-item">
              <p class="label">Email:</p>
              <a :href="'mailto:' + reserva.cliente.email" class="valor link-email">
                <svg class="icon-small icon-azul" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                {{ reserva.cliente.email }}
              </a>
            </div>
            <div class="info-item">
              <p class="label">Teléfono:</p>
              <p class="valor link-tel">
                <svg class="icon-small icon-azul" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6.7-6.7A19.79 19.79 0 0 1 2 4.18 2 2 0 0 1 4.18 2h3a2 2 0 0 1 2 1.72c.1.75.29 1.48.56 2.19.2.69-.13 1.46-.7 2.03L6.5 10.5a13.98 13.98 0 0 0 6.99 6.99l1.66-1.66c.57-.57 1.34-.9 2.03-.7.71.27 1.44.46 2.19.56a2 2 0 0 1 1.72 2v3z"></path></svg>
                {{ reserva.cliente.telefono }}
              </p>
            </div>
          </div>

          <div class="detalles-reserva">
            <h3>
              <svg class="icon-card icon-verde" viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              Detalles de la Reserva
            </h3>
            <div class="info-item">
              <p class="label">Tipo de Actividad:</p>
              <span class="badge" :class="reserva.reserva.tipoActividad.toLowerCase()">{{ reserva.reserva.tipoActividad }}</span>
            </div>
            <div class="info-item">
              <p class="label">Tamaño del grupo:</p>
              <p class="valor text-dark">
                <svg class="icon-small icon-verde" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                {{ reserva.reserva.tamanoGrupo }} persona{{ reserva.reserva.tamanoGrupo > 1 ? 's' : '' }}
              </p>
            </div>
            <div class="info-item">
              <p class="label">Fecha preferida:</p>
              <p class="valor text-dark">
                <svg class="icon-small icon-verde" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                {{ reserva.reserva.fechaPreferida }}
              </p>
            </div>
            <div class="info-item">
              <p class="label">Hora preferida:</p>
              <p class="valor text-dark">
                <svg class="icon-small icon-verde" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                {{ reserva.reserva.horaPreferida }}
              </p>
            </div>
            <div class="info-item">
              <p class="label">Solicitud enviada:</p>
              <p class="valor text-dark">
                <svg class="icon-small icon-verde" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                {{ reserva.reserva.solicitudEnviada }}
              </p>
            </div>
          </div>
        </div>

        <hr class="separator">

        <div class="seccion-gestion-admin">
          <h3>
            <svg class="icon-card icon-negro" viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33 1.65 1.65 0 0 0 1.51-1V3a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1.51 1 1.65 1.65 0 0 0 1.82-.33l-.06-.06a2 2 0 0 1 0 2.83 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82 1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
            </svg>
            Gestión Administrativa
          </h3>
          
          <div class="gestion-content-grid">
            <div class="estado-group">
              <p class="label-gestion">Estado de la Reserva</p>
              <div class="estado-select-button">
                <select v-model="estadoActual" class="select-estado"> 
                  <option v-for="estado in estados" :key="estado" :value="estado">{{ estado }}</option>
                </select>
                <button class="btn-actualizar" @click="guardarEstado">Actualizar Estado</button>
              </div>
            </div>
            
            <div class="notas-group">
              <p class="label-gestion">Notas Administrativas</p>
              <textarea v-model="comentariosAdmin" placeholder="Agregar notas internas sobre el seguimiento de esta reserva..."></textarea>
              <p class="nota-disclaimer">Estas notas son solo para uso interno y no son visibles para el cliente.</p>
            </div>
          </div>
        </div>

      </div> 

      <div class="secciones-inferiores-grid">
        
        <div class="acciones-rapidas card-separada">
          <h3>
            <svg class="icon-card icon-ambar" viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
            Acciones Rápidas
          </h3>
          <div class="acciones-group">
            <button class="btn-accion btn-whatsapp" @click="contactar('whatsapp')">
              <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="20" height="20" viewBox="0 0 48 48" data-v-325a1770=""><path fill="#fff" d="M4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98c-0.001,0,0,0,0,0h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303z" data-v-325a1770=""></path><path fill="#fff" d="M4.868,43.803c-0.132,0-0.26-0.052-0.355-0.148c-0.125-0.127-0.174-0.312-0.127-0.483l2.639-9.636c-1.636-2.906-2.499-6.206-2.497-9.556C4.532,13.238,13.273,4.5,24.014,4.5c5.21,0.002,10.105,2.031,13.784,5.713c3.679,3.683,5.704,8.577,5.702,13.781c-0.004,10.741-8.746,19.48-19.486,19.48c-3.189-0.001-6.344-0.788-9.144-2.277l-9.875,2.589C4.953,43.798,4.911,43.803,4.868,43.803z" data-v-325a1770=""></path><path fill="#cfd8dc" d="M24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5 M24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974 M24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974 M24.014,4C24.014,4,24.014,4,24.014,4C12.998,4,4.032,12.962,4.027,23.979c-0.001,3.367,0.849,6.685,2.461,9.622l-2.585,9.439c-0.094,0.345,0.002,0.713,0.254,0.967c0.19,0.192,0.447,0.297,0.711,0.297c0.085,0,0.17-0.011,0.254-0.033l9.687-2.54c2.828,1.468,5.998,2.243,9.197,2.244c11.024,0,19.99-8.963,19.995-19.98c0.002-5.339-2.075-10.359-5.848-14.135C34.378,6.083,29.357,4.002,24.014,4L24.014,4z" data-v-325a1770=""></path><path fill="#40c351" d="M35.176,12.832c-2.98-2.982-6.941-4.625-11.157-4.626c-8.704,0-15.783,7.076-15.787,15.774c-0.001,2.981,0.833,5.883,2.413,8.396l0.376,0.597l-1.595,5.821l5.973-1.566l0.577,0.342c2.422,1.438,5.2,2.198,8.032,2.199h0.006c8.698,0,15.777-7.077,15.78-15.776C39.795,19.778,38.156,15.814,35.176,12.832z" data-v-325a1770=""></path><path fill="#fff" fill-rule="evenodd" d="M19.268,16.045c-0.355-0.79-0.729-0.806-1.068-0.82c-0.277-0.012-0.593-0.011-0.909-0.011c-0.316,0-0.83,0.119-1.265,0.594c-0.435,0.475-1.661,1.622-1.661,3.956c0,2.334,1.7,4.59,1.937,4.906c0.237,0.316,3.282,5.259,8.104,7.161c4.007,1.58,4.823,1.266,5.693,1.187c0.87-0.079,2.807-1.147,3.202-2.255c0.395-1.108,0.395-2.057,0.277-2.255c-0.119-0.198-0.435-0.316-0.909-0.554s-2.807-1.385-3.242-1.543c-0.435-0.158-0.751-0.237-1.068,0.238c-0.316,0.474-1.225,1.543-1.502,1.859c-0.277,0.317-0.554,0.357-1.028,0.119c-0.474-0.238-2.002-0.738-3.815-2.354c-1.41-1.257-2.362-2.81-2.639-3.285c-0.277-0.474-0.03-0.731,0.208-0.968c0.213-0.213,0.474-0.554,0.712-0.831c0.237-0.277,0.316-0.475,0.474-0.791c0.158-0.317,0.079-0.594-0.04-0.831C20.612,19.329,19.69,16.983,19.268,16.045z" clip-rule="evenodd" data-v-325a1770=""></path></svg>
              Contactar por WhatsApp
            </button>
            <button class="btn-accion btn-email" @click="contactar('email')">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              Enviar Email
            </button>
            <button class="btn-accion btn-llamar" @click="contactar('call')">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6.7-6.7A19.79 19.79 0 0 1 2 4.18 2 2 0 0 1 4.18 2h3a2 2 0 0 1 2 1.72c.1.75.29 1.48.56 2.19.2.69-.13 1.46-.7 2.03L6.5 10.5a13.98 13.98 0 0 0 6.99 6.99l1.66-1.66c.57-.57 1.34-.9 2.03-.7.71.27 1.44.46 2.19.56a2 2 0 0 1 1.72 2v3z"></path></svg>
              Llamar
            </button>
          </div>
        </div>

        <div class="estimacion-precios card-separada">
          <h3>
            <svg class="icon-card icon-turquesa" viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
            Estimación de Precios
          </h3>
          <div class="precios-group">
            <div class="precio-stat-card card-precio-persona">
              <p class="precio-valor">{{ formatPrice(reserva.precios.porPersona) }}</p>
              <p class="precio-label">Precio por persona</p>
            </div>
            <div class="precio-stat-card card-precio-total">
              <p class="precio-valor">{{ formatPrice(reserva.precios.totalEstimado) }}</p>
              <p class="precio-label">Total estimado</p>
            </div>
            <div class="precio-stat-card card-precio-personas">
              <p class="precio-valor">{{ reserva.reserva.tamanoGrupo }}</p>
              <p class="precio-label">Persona{{ reserva.reserva.tamanoGrupo > 1 ? 's' : '' }}</p>
            </div>
          </div>
          <p class="precios-disclaimer">*Precios estimados basados en las tarifas actuales. Los precios finales pueden variar según promociones y servicios adicionales.</p>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import EncabezadoAdmin from './EncabezadoAdmin.vue'; 

// --- 1. Datos Simulación ---
const reservaData = {
    id: 13,
    cliente: {
        nombre: 'Carlos Del Valle',
        email: 'carlosandresdelvallecorrea@gmail.com',
        telefono: '3148430483'
    },
    reserva: {
        tipoActividad: 'Polígono - Holster', 
        tamanoGrupo: 1,
        fechaPreferida: '06/11/2025',
        horaPreferida: '15:00',
        solicitudEnviada: '04/11/2025 18:40'
    },
    precios: {
        porPersona: 50000,
        totalEstimado: 50000
    },
    gestion: {
        estado: 'Pendiente',
        comentarios: ''
    }
};

const reserva = ref(reservaData);
const estados = ref(['Pendiente', 'Confirmada', 'Cancelada', 'Contactada']);
const estadoActual = ref(reserva.value.gestion.estado);
const comentariosAdmin = ref(reserva.value.gestion.comentarios);

// --- 2. Variables de Estado del Toast ---
const toastVisible = ref(false);
const toastMessage = ref('');
const toastType = ref(''); // success, error, info (warning, contacted)
let toastTimeout = null;

// --- 3. Métodos ---

const goBack = () => {
    window.history.back(); 
};

// Función de Toast
const showToastNotification = (msg, type) => {
    if (toastTimeout) {
        clearTimeout(toastTimeout);
    }
    
    toastMessage.value = msg;
    toastType.value = type; 
    toastVisible.value = true;
    
    toastTimeout = setTimeout(() => {
        toastVisible.value = false;
    }, 3500); 
};

// Ocultar Toast manualmente
const hideToast = () => {
    toastVisible.value = false;
    if (toastTimeout) {
        clearTimeout(toastTimeout);
    }
}


// Lógica de Guardar Estado (CORREGIDA)
const guardarEstado = () => {
    const estadoPrevio = reserva.value.gestion.estado;
    const nuevoEstado = estadoActual.value;

    if (nuevoEstado === estadoPrevio) {
        // CORRECCIÓN: Usar <strong> para negrita
        showToastNotification(`El estado ya es <strong>${nuevoEstado}</strong>. No se realizaron cambios.`, 'info');
        return;
    }
    
    // Simulación de actualización de estado
    reserva.value.gestion.estado = nuevoEstado;
    
    let mensaje = '';
    let tipoToast = '';

    // Asignación de mensaje y tipo de toast según el nuevo estado
    switch (nuevoEstado) {
        case 'Pendiente':
            // CORRECCIÓN: Usar <strong> para negrita
            mensaje = `¡Estado cambiado! Reserva #${reserva.value.id} está ahora <strong>Pendiente</strong>.`;
            tipoToast = 'warning'; // Usaremos este tipo para el naranja
            break;
        case 'Confirmada':
            // CORRECCIÓN: Usar <strong> para negrita
            mensaje = `¡Reserva #${reserva.value.id} <strong>Confirmada</strong> con éxito!`;
            tipoToast = 'success'; // Verde
            break;
        case 'Contactada':
            // CORRECCIÓN: Usar <strong> para negrita
            mensaje = `Reserva #${reserva.value.id} marcada como <strong>Contactada</strong>.`;
            tipoToast = 'contacted'; // Usaremos este tipo para el azul claro
            break;
        case 'Cancelada':
            // CORRECCIÓN: Usar <strong> para negrita
            mensaje = `Reserva #${reserva.value.id} <strong>Cancelada</strong>.`;
            tipoToast = 'error'; // Rojo
            break;
        default:
            mensaje = `Estado de la reserva #${reserva.value.id} actualizado a ${nuevoEstado}.`;
            tipoToast = 'info';
    }

    // Mostrar el Toast
    showToastNotification(mensaje, tipoToast);
};


const contactar = (tipo) => {
    showToastNotification(`Simulando acción de ${tipo} con el cliente ${reserva.value.cliente.nombre}.`, 'info');
};

const formatPrice = (value) => {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0,
    }).format(value);
};
</script>

<style scoped>
/* Variables de Color Primario (Basadas en los botones de la imagen) */
:root {
    --color-primary: #4c7ef3; /* Azul para botones/links principales */
    --color-whatsapp: #28a745;
    --color-email: #0d6efd;
    --color-call: #6f42c1; /* Púrpura */
    
    /* Variables de Toast (Añadido para consistencia) */

 
    --toast-info: #4c7ef3; /* Azul primario por defecto */
}

/* --- Contenedor General --- */
.reserva-detalle-page {
    background-color: #f7f9fc; /* Fondo general de la página */
    min-height: 100vh;
}

.reserva-detalle-container {
    padding: 20px;
    max-width: 1200px;
    margin: 0 auto;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* --- 1. Header y Botón Volver --- */
.header-reserva {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
}

.reserva-id {
    font-size: 1.5rem;
    font-weight: 700;
    color: #333;
}

.btn-volver-reservas {
    display: flex;
    align-items: center;
    padding: 8px 15px;
    background-color:rgb(75 85 99);
    color: #fffefe;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    transition: background-color 0.2s;
}

.btn-volver-reservas:hover {
    background-color: rgb(52, 59, 68);
}

.btn-volver-reservas svg {
    margin-right: 5px;
}

/* --- Tarjeta Principal (Información y Gestión) --- */
.card-principal {
    background: #fff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.separator {
    border: none;
    border-top: 1px solid #eee;
    margin: 20px 0;
}

/* --- Títulos y Secciones --- */
h3 {
    display: flex;
    align-items: center;
    font-size: 1.1rem;
    font-weight: 600;
    margin: 0 0 15px 0;
    padding-bottom: 10px;
    border-bottom: 1px solid #f0f0f0; 
}
.icon-card {
    margin-right: 8px;
    font-size: 1.2rem;
}
.icon-azul { stroke: var(--color-primary); }
.icon-verde { stroke: #28a745; }
.icon-negro { stroke: #333; }
.icon-ambar { stroke: #ffc107; }
.icon-turquesa { stroke: #1abc9c; }
.btn-whatsapp svg {
    fill: #fff; 
    stroke: none;
}
/* --- Sección 1: Información y Detalles de Reserva --- */
.seccion-informacion-superior {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 40px; 
}
.info-item {
    display: flex;
    margin-bottom: 10px;
    line-height: 1.4;
    align-items: center; 
}
.info-item .label {
    font-weight: 500;
    color: #6c757d;
    width: 150px; 
    flex-shrink: 0;
}
.info-item .valor {
    color: #343a40;
    font-weight: 400;
    word-break: break-word;
    display: flex; 
    align-items: center;
}
.link-email, .link-tel {
    color: var(--color-primary);
    font-weight: 500;
}
.icon-small {
    margin-right: 5px;
    font-size: 0.9rem;
}
.info-cliente .icon-small {
    stroke: var(--color-primary);
}
.detalles-reserva .icon-small {
    stroke: #28a745;
}
.badge {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 0.8rem;
    font-weight: 600;
    color: #0d9488;
    background-color: #ccfbf1;
}

/* --- Sección 2: Gestión Administrativa --- */
.seccion-gestion-admin {
    padding-bottom: 5px;
}
.gestion-content-grid {
    display: grid;
    grid-template-columns: 1fr 2fr; /* Columna de estado más pequeña que la de notas */
    gap: 20px;
}
.label-gestion {
    font-weight: bold;
    color: #333;
    margin-bottom: 8px;
}
.estado-group {
    grid-column: 1 / 2;
}
.notas-group {
    grid-column: 2 / 3;
}
.estado-select-button {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}
.select-estado {
    padding: 8px 10px;
    border-radius: 5px;
    border: 1px solid #ccc;
    font-size: 14px;
    flex-grow: 1;
    min-width: 150px;
    appearance: none;
    font-weight: 400; 
    background-color: #fff; 
    border-color: #ccc;
    color: #333;
}
.btn-actualizar {
    padding: 8px 15px;
    background-color: #4c7ef3;
    color: rgb(248, 247, 247);
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 600;
    transition: background-color 0.2s;
}
.btn-actualizar:hover {
    background-color: rgb(18, 44, 114);
}
.notas-group textarea {
    width: 100%;
    min-height: 100px;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
    resize: vertical;
    font-size: 14px;
    box-sizing: border-box;
    margin-top: 5px;
}
.nota-disclaimer {
    font-size: 0.75rem;
    color: #999;
    margin-top: 5px;
}

/* --- Sección 3: Acciones y Precios --- */
.secciones-inferiores-grid {
    display: grid;
    grid-template-columns: 1.5fr 2fr; /* Mantiene la proporción original */
    gap: 20px; /* Espacio entre las tarjetas */
    margin-top: 20px; /* Espacio debajo de la tarjeta principal */
}
.card-separada {
    background: #fff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.acciones-group {
    display: grid;
    gap: 10px;
}
.btn-accion {
    padding: 12px 20px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 600;
    color: white; 
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 0.2s;
}
.btn-accion:hover {
    opacity: 0.9;
}
.btn-whatsapp { background-color: #28a745; }
.btn-email { background-color: #0d6efd; }
.btn-llamar { background-color:#6f42c1; }
.btn-accion svg {
    margin-right: 8px;
    font-size: 1.1rem;
}
.precios-group {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
    margin-top: 15px;
    margin-bottom: 10px;
}
.precio-stat-card {
    padding: 15px 10px;
    border-radius: 6px;
    text-align: center;
}
.card-precio-persona { background-color: #e6f0ff; }
.card-precio-total { background-color: #e6fff0; }
.card-precio-personas { background-color: #f0e6ff; }
.precio-valor {
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.2;
    color: #4c7ef3; 
}
.card-precio-total .precio-valor {
    color: #28a745; 
}
.card-precio-personas .precio-valor {
    color: #6f42c1; 
}
.precio-label {
    font-size: 0.8rem;
    color: #6c757d;
    margin-top: 5px;
}
.precios-disclaimer {
    font-size: 0.75rem;
    color: #999;
    text-align: center;
    margin-top: 10px;
}

/* --- ESTILOS DEL TOAST --- */

.toast-container {
    position: fixed;
    bottom: 20px; 
    left: 0;
    right: 0;
    z-index: 2000;
    display: flex; 
    justify-content: center;
    pointer-events: none; 
}

.toast-notification {
    color: rgb(0, 0, 0);
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    font-size: 14px;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: auto; 
    max-width: 90%; 
    pointer-events: auto;
}

/* Estilos de tipo de Toast para la Reserva */

/* Confirmada (Verde) */
.toast-notification.success {
    background-color: #28a745; 
}

/* Cancelada (Rojo) */
.toast-notification.error {
    background-color: #dc3545; ; 
}

/* Pendiente (Naranja) */
.toast-notification.warning {
    background-color: #ffc107; 
     /* Texto oscuro para contrastar con el naranja claro */
}

/* Contactada (Azul) - Tipo 'contacted' personalizado */
.toast-notification.contacted {
    background-color: #0d6efd;
}

/* Info por defecto (usando tu azul primario) */
.toast-notification.info {
    background-color: #fff;
}

.toast-close {
    background: none;
    border: none;
    color: rgb(10, 10, 10);
    font-size: 20px;
    font-weight: 300;
    margin-left: 15px;
    cursor: pointer;
    line-height: 1;
    opacity: 0.8;
}

/* Ajuste del color del botón de cierre para el Toast de 'warning' (Pendiente) */
.toast-notification.warning .toast-close {
    color: #333;
}

.toast-close:hover {
    opacity: 1;
}

/* Transición del Toast */
.toast-fade-enter-active, .toast-fade-leave-active { 
    transition: opacity 0.3s, transform 0.3s; 
}
.toast-fade-enter-from, .toast-fade-leave-to { 
    opacity: 0; 
    transform: translateY(10px); 
}

/* --- Responsividad --- */
@media (max-width: 992px) {
    .secciones-inferiores-grid { 
        grid-template-columns: 1fr; 
    }
    
    .acciones-group {
        grid-template-columns: repeat(3, 1fr); 
    }
}
@media (max-width: 768px) {
    .seccion-informacion-superior, 
    .gestion-content-grid { 
        grid-template-columns: 1fr;
    }
    .acciones-group {
        grid-template-columns: 1fr;
    }
    .precios-group {
        grid-template-columns: 1fr;
    }
    .toast-container {
        bottom: 10px; 
    }
    .toast-notification {
        padding: 10px 15px;
        font-size: 13px;
        max-width: 95%; 
    }
}
</style>