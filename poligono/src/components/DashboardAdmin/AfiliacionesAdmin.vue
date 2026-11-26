<template>
  <div class="dashboard-wrapper">
    
    <div class="toast-container">
      <transition name="toast-fade">
        <div v-if="toastVisible" :class="['toast-notification', toastType]">
          {{ toastMessage }}
          <button class="toast-close" @click="hideToast">×</button>
        </div>
      </transition>
    </div>
    <EncabezadoAdmin />

    <main class="main-content">
      
      <div class="page-header">
        <div class="header-text">
          <h1>
            Solicitudes de Afiliación
          </h1>
        </div>
      </div>

      <section class="affiliations-section">
        <div class="requests-container">
          
          <table class="requests-table table-desktop">
            <thead>
              <tr>
                <th class="user-col">USUARIO</th>
                <th>ESTADO</th>
                <th class="date-col">FECHA</th>
                <th class="actions-col"></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="request in affiliationRequests" :key="request.id">
                <td class="user-col">
                  <span class="user-name">{{ request.userName }}</span>
                  <span class="user-email">{{ request.userEmail }}</span>
                </td>
                <td>
                  <span :class="['status-badge', request.status.toLowerCase()]">
                    {{ request.status }}
                  </span>
                </td>
                <td class="date-col">{{ request.date }}</td>
                <td class="actions-cell actions-col">
                  <router-link 
                    to="/detalleAfiliaciones" 
                    class="btn-action view" 
                    @click="viewDetails(request)"
                  >
                    Ver
                  </router-link>
                  <template v-if="request.status === 'Pendiente'">
                    <button class="btn-action approve" @click="changeStatus(request.id, 'Aprobado')">
                      Aprobar
                    </button>
                    <button class="btn-action reject" @click="changeStatus(request.id, 'Rechazado')">
                      Rechazar
                    </button>
                  </template>
                </td>
              </tr>
            </tbody>
          </table>

          <div class="requests-list list-mobile">
            <div class="request-card" v-for="request in affiliationRequests" :key="request.id">
              <div class="card-header">
                <div class="card-title">
                  <span class="user-name">{{ request.userName }}</span>
                  <span class="user-email">{{ request.userEmail }}</span>
                </div>
                <div class="card-status">
                  <span :class="['status-badge', request.status.toLowerCase()]">
                    {{ request.status }}
                  </span>
                </div>
              </div>
              <div class="card-body">
                <div class="card-date">
                  <span class="label">Fecha:</span>
                  <span>{{ request.date }}</span>
                </div>
                <div class="actions-mobile">
                  <router-link 
                    to="/detalleAfiliaciones" 
                    class="btn-action view"
                    @click="viewDetails(request)"
                  >
                    Ver detalles
                  </router-link>
                  <template v-if="request.status === 'Pendiente'">
                    <button class="btn-action approve" @click="changeStatus(request.id, 'Aprobado')">
                      Aprobar
                    </button>
                    <button class="btn-action reject" @click="changeStatus(request.id, 'Rechazado')">
                      Rechazar
                    </button>
                  </template>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  </div>
</template>

<script>
import EncabezadoAdmin from './EncabezadoAdmin.vue'; 

export default {
  name: "AfiliacionesPage",
  components: {
    EncabezadoAdmin,
  },
  data() {
    return {
      affiliationRequests: [
        { id: 1, userName: "Abraham Elias Sarquis Luna", userEmail: "sarquisctos3@gmail.com", status: "Aprobado", date: "07/10/2025 09:04" },
        { id: 2, userName: "Sergio Alex Molina Castañeda", userEmail: "sergioca32@gmail.com", status: "Aprobado", date: "06/09/2025 18:27" },
        { id: 3, userName: "Andres Enrique de plaza Monsalve", userEmail: "andres.de.plaza@gmail.com", status: "Pendiente", date: "03/09/2025 17:51" },
        { id: 4, userName: "Carlos Alberto Hernández Bedoya", userEmail: "carloshernandezb53@gmail.com", status: "Aprobado", date: "22/08/2025 17:53" },
        { id: 5, userName: "Martin Jose Llanca Pertuz", userEmail: "martinjlp@unimagdalena.edu.co", status: "Pendiente", date: "21/08/2025 23:22" },
        { id: 6, userName: "JAIRO LUIS TEJEDA REYES", userEmail: "jtejeda.reyes@gmail.com", status: "Aprobado", date: "09/08/2025 10:36" },
        { id: 7, userName: "Maika Irina De la hoz Persia", userEmail: "maikairena@gmail.com", status: "Aprobado", date: "29/07/2025 12:01" },
        { id: 8, userName: "German Leonardo Barraza Lombardi", userEmail: "germanleonardobarrazal@gmail.com", status: "Pendiente", date: "07/07/2025 14:31" },
        { id: 9, userName: "Daniel Enrique Rolon Bedoya", userEmail: "rolonbedoya777@gmail.com", status: "Aprobado", date: "24/06/2025 15:09" },
        { id: 10, userName: "Juan David Pérez Gómez", userEmail: "juandperezgomez@gmail.com", status: "Pendiente", date: "20/06/2025 18:18" },
        { id: 11, userName: "Diego Torres", userEmail: "diegoantonio004@gmail.com", status: "Aprobado", date: "19/06/2025 13:17" },
        { id: 12, userName: "Ricardo Eligio Guerra Medina", userEmail: "ricardoguerram@gmail.com", status: "Aprobado", date: "17/06/2025 11:45" },
      ],
      toastVisible: false,
      toastMessage: '',
      toastType: '',
      toastTimeout: null,
    };
  },
  methods: {
    viewDetails(request) {
      // Nota: Aunque el click se dispara, la navegación la maneja el router-link
      console.log(`Intentando navegar a /detalleAfiliaciones para la solicitud ID: ${request.id}`);
      this.showToastNotification(`Navegando a detalles (Ruta fija) de ${request.userName}`, 'info'); 
    },
    changeStatus(id, newStatus) {
      const request = this.affiliationRequests.find(r => r.id === id);
      if (request) {
        request.status = newStatus;
        
        const action = newStatus === 'Aprobado' ? 'Aprobada' : 'Rechazada';
        const type = newStatus === 'Aprobado' ? 'success' : 'error';
        const message = `La solicitud de ${request.userName} ha sido ${action}.`;

        this.showToastNotification(message, type);
      }
    },
    showToastNotification(msg, type) {
      if (this.toastTimeout) {
        clearTimeout(this.toastTimeout);
      }
      
      this.toastMessage = msg;
      this.toastType = type;
      this.toastVisible = true;
      
      this.toastTimeout = setTimeout(() => {
        this.toastVisible = false;
      }, 3500); 
    },
    hideToast() {
      this.toastVisible = false;
      if (this.toastTimeout) {
        clearTimeout(this.toastTimeout);
      }
    }
  },
};
</script>

<style scoped>
/* Estilos globales y base */
@import url('https://fonts.bunny.net/css?family=figtree:400,500,600,700&display=swap');

/* RESET BASE CORREGIDO */
* { 
    height: auto; 
    margin: 0; 
    padding: 0; 
    box-sizing: border-box; 
}
#app, html, body { 
    min-height: 100%; 
    height: 100%;
}

/* Layout principal */
.dashboard-wrapper {
  background-color: #F3F4F6;
  font-family: 'Figtree', sans-serif;
  min-height: 100%;
}

.main-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 30px;
}

/* Encabezado de página */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.header-text h1 {
  font-size: 24px;
  font-weight: 700;
  color: #111827;
  margin: 0;
}

/* --- SECCIÓN DE AFILIACIONES --- */

.affiliations-section {
    margin-top: 5px; 
}

.requests-container {
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  overflow-x: auto;
}

/* --- Estilos de la Tabla (Escritorio) --- */
.requests-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 14px;
  text-align: left;
  min-width: 700px;
}

.requests-table th, .requests-table td {
  padding: 15px 20px;
  border-bottom: 1px solid #E5E7EB;
  vertical-align: middle;
}

.requests-table thead th {
  background-color: #F9FAFB;
  color: #6B7280;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 12px;
}

.requests-table tbody tr:hover {
  background-color: #F3F4F6;
}

.requests-table tbody tr:last-child td {
    border-bottom: none; 
}

.user-name {
  display: block;
  font-weight: 600;
  color: #1F2937;
  margin-bottom: 2px;
}
.user-email {
  display: block;
  font-size: 12px;
  color: #6B7280;
}

/* Badges de Estado */
.status-badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 12px;
  text-transform: uppercase;
  white-space: nowrap; 
}
/* APROBADO (Verde) */
.status-badge.aprobado {
  background-color: #DCFCE7;
  color: #15803D;
}
/* PENDIENTE (Amarillo) */
.status-badge.pendiente {
  background-color: #FEF3C7;
  color: #B45309;
}
/* RECHAZADO (Rojo) */
.status-badge.rechazado {
  background-color: #FEE2E2; 
  color: #DC2626; 
}


/* Botones de Acción (Escritorio y Móvil) */
.actions-cell {
  white-space: nowrap;
  text-align: right;
}

.btn-action {
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  margin-left: 8px;
  transition: all 0.2s;
  
  /* REQUERIMIENTOS SOLICITADOS (para router-link) */
  text-decoration: none; /* Quitar subrayado */
  display: inline-flex;
  justify-content: center; /* Centrar texto */
  align-items: center;
}

/* Revertir el margin-left en el primer elemento de la celda de acción de escritorio */
.actions-cell .btn-action:first-child {
    margin-left: 0;
}

.btn-action.view {
  background-color: #EFF6FF;
  color: #1D4ED8;
}
.btn-action.view:hover {
  background-color: #DBEAFE; 
}

.btn-action.approve {
  background-color: #10B981;
  color: #ffffff;
}
.btn-action.approve:hover {
  background-color: #059669; 
}

.btn-action.reject {
  background-color: #EF4444;
  color: #ffffff;
}
.btn-action.reject:hover {
  background-color: #DC2626; 
}

/* --- TOAST NOTIFICATION --- */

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
    color: white;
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

/* Estilos de tipo de Toast (Success/Error/Info) */
.toast-notification.success {
    background-color: #10B981; 
}

.toast-notification.error {
    background-color: #EF4444; 
}

.toast-notification.info {
    background-color: #3B82F6;
}

.toast-close {
    background: none;
    border: none;
    color: white;
    font-size: 20px;
    font-weight: 300;
    margin-left: 15px;
    cursor: pointer;
    line-height: 1;
    opacity: 0.8;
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

/* REGLA CORREGIDA: Por defecto, la lista de tarjetas está oculta en escritorio */
.requests-list.list-mobile {
  display: none; 
}

/* Estilos para las tarjetas móviles */
.requests-list {
    flex-direction: column;
    gap: 10px;
}

.request-card {
    background: #ffffff;
    padding: 15px;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding-bottom: 10px;
    border-bottom: 1px solid #E5E7EB;
    margin-bottom: 10px;
}

.card-title {
    display: flex;
    flex-direction: column;
    max-width: 70%;
}

.card-status {
    flex-shrink: 0;
}

.card-body {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.card-date .label {
    font-weight: 600;
    color: #111827;
    margin-right: 5px;
}

.actions-mobile {
    display: flex;
    gap: 8px;
    justify-content: flex-end; 
    margin-top: 5px;
}

/* Ajustes de botones para móvil */
.actions-mobile .btn-action {
    padding: 8px 10px;
    font-size: 12px;
    margin-left: 0;
    flex-grow: 1;
    max-width: 120px;
}

@media (max-width: 768px) {
  .main-content {
    padding: 20px 15px;
  }
  
  /* REGLA CLAVE: Oculta la tabla de escritorio */
  .table-desktop {
    display: none;
  }

  /* REGLA CLAVE: Muestra la lista de tarjetas en móvil */
  .requests-list.list-mobile {
    display: flex; /* Muestra las tarjetas como un flex container */
  }

  .header-text h1 {
    font-size: 20px;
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

@media (max-width: 480px) {
    /* En pantallas muy pequeñas, podemos permitir que los botones llenen el ancho si es necesario */
    .actions-mobile {
        justify-content: space-between;
    }
    .actions-mobile .btn-action {
        max-width: none;
    }
}
</style>