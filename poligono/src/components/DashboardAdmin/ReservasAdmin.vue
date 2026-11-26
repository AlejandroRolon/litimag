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
          <h1>Gestión de Reservas</h1>
        </div>
      </div>

      <section class="stats-section">
        <h2>Estadísticas de Reservas</h2>
        <div class="stats-card">
          <div class="stat-category paintball-box">
            <div class="stat-icon-title">
              <span class="icon-circle paintball-circle">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20">
                  <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm0 8.625a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25zM15.375 12a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z" clip-rule="evenodd"></path>
                </svg>
              </span>
              <h2>Paintball</h2>
            </div>
            <div class="stat-row">
              <div class="stat-item">
                <span class="value total">{{ stats.paintball.total }}</span>
                <span class="label">Total</span>
              </div>
              <div class="stat-item">
                <span class="value pending">{{ stats.paintball.pending }}</span>
                <span class="label">Pendientes</span>
              </div>
              <div class="stat-item">
                <span class="value confirmed">{{ stats.paintball.confirmed }}</span>
                <span class="label">Confirmadas</span>
              </div>
            </div>
          </div>
          
          <div class="stat-category poligono-box">
            <div class="stat-icon-title">
              <span class="icon-circle poligono-circle">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20">
                  <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm0 8.625a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25zM15.375 12a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z" clip-rule="evenodd"></path>
                </svg>
              </span>
              <h2>Polígono</h2>
            </div>
            <div class="stat-row">
              <div class="stat-item">
                <span class="value total">{{ stats.poligono.total }}</span>
                <span class="label">Total</span>
              </div>
              <div class="stat-item">
                <span class="value pending">{{ stats.poligono.pending }}</span>
                <span class="label">Pendientes</span>
              </div>
              <div class="stat-item">
                <span class="value confirmed">{{ stats.poligono.confirmed }}</span>
                <span class="label">Confirmadas</span>
              </div>
            </div>
          </div>
        </div>

        <div class="total-stats">
          <div class="summary-item total-box">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg>
            <strong>{{ totalRequests }}</strong>
            <span>Total</span>
          </div>
          <div class="summary-item pending-box">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <strong>{{ totalPending }}</strong>
            <span>Pendientes</span>
            
          </div>
          <div class="summary-item contacted-box">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.717 21 3 14.283 3 6V5z"></path></svg>
            <strong>{{ stats.contacted }}</strong>
            <span>Contactadas</span>
          </div>
          <div class="summary-item confirmed-box">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            <strong>{{ totalConfirmed }}</strong>
            <span>Confirmadas</span>
          </div>
          <div class="summary-item canceled-box">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            <strong>{{ stats.canceled }}</strong>
            <span>Canceladas</span>
          </div>
        </div>
      </section>

      <section class="filters-section">
        <div class="filter-form">
          <input type="text" placeholder="Nombre o email..." v-model="filters.search" class="input-filter name-email-filter">
          
          <select v-model="filters.activity" class="select-filter">
            <option value="all">Todas las actividades</option>
            <option value="Paintball">Paintball</option>
            <option value="Polígono">Polígono</option>
          </select>

          <select v-model="filters.state" class="select-filter">
            <option value="all">Todos los estados</option>
            <option value="pending">Pendiente</option>
            <option value="confirmed">Confirmado</option>
            <option value="canceled">Cancelado</option>
          </select>

          <input type="date" placeholder="dd/mm/aaaa" v-model="filters.dateFrom" class="input-filter date-input">
          <input type="date" placeholder="dd/mm/aaaa" v-model="filters.dateTo" class="input-filter date-input">

          <button class="btn-filter" @click="applyFilters">
            <svg data-v-ae69a65c="" class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
              <circle data-v-ae69a65c="" cx="11" cy="11" r="8"></circle>
              <line data-v-ae69a65c="" x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            Filtrar
          </button>
        </div>
      </section>

      <section class="requests-section">
        <div class="requests-container">
          <table class="reservas-table">
            <thead>
              <tr>
                <th class="client-col">CLIENTE</th>
                <th>ACTIVIDAD</th>
                <th>CONTACTO</th>
                <th>DETALLE</th>
                <th>FECHA RESERVA</th>
                <th>ESTADO</th>
                <th class="actions-col">ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="reservation in filteredReservations" :key="reservation.id">
                <td class="client-col">
                  <span class="user-name">{{ reservation.clientName }}</span>
                  <span class="user-id">{{ reservation.clientId }}</span>
                </td>
                <td>
                  <span :class="['activity-badge', reservation.activity.toLowerCase()]">
                    {{ reservation.activity }}
                  </span>
                </td>
                <td class="contact-col">
                  <span class="contact-email">{{ reservation.userEmail }}</span>
                  <span class="contact-phone">{{ reservation.userPhone }}</span>
                </td>
                <td class="detail-col">
                  <span class="detail-people">{{ reservation.detail.people }}</span>
                  <span class="detail-time">{{ reservation.detail.time }}</span>
                </td>
                <td class="date-col">
                  {{ reservation.date }}
                </td>
                <td>
                  <span :class="['status-badge', reservation.status.toLowerCase()]">
                    <template v-if="reservation.status.toLowerCase() === 'pending'">
                      <svg class="status-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </template>
                    <template v-else-if="reservation.status.toLowerCase() === 'confirmed'">
                      <svg class="status-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                    </template>
                    {{ reservation.statusText }}
                  </span>
                </td>
                <td class="actions-col">
                  <div class="action-icons">
                    <router-link to="/reservaciones" class="icon-btn view" title="Ver Detalle">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                    </router-link>
                    
                    <button class="icon-btn whatsapp" title="Contactar por WhatsApp">
                      <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="100" viewBox="0 0 48 48">
                        <path fill="#fff" d="M4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98c-0.001,0,0,0,0,0h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303z"></path>
                        <path fill="#fff" d="M4.868,43.803c-0.132,0-0.26-0.052-0.355-0.148c-0.125-0.127-0.174-0.312-0.127-0.483l2.639-9.636c-1.636-2.906-2.499-6.206-2.497-9.556C4.532,13.238,13.273,4.5,24.014,4.5c5.21,0.002,10.105,2.031,13.784,5.713c3.679,3.683,5.704,8.577,5.702,13.781c-0.004,10.741-8.746,19.48-19.486,19.48c-3.189-0.001-6.344-0.788-9.144-2.277l-9.875,2.589C4.953,43.798,4.911,43.803,4.868,43.803z"></path>
                        <path fill="#cfd8dc" d="M24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5 M24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974 M24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974C24.014,42.974,24.014,42.974,24.014,42.974 M24.014,4C24.014,4,24.014,4,24.014,4C12.998,4,4.032,12.962,4.027,23.979c-0.001,3.367,0.849,6.685,2.461,9.622l-2.585,9.439c-0.094,0.345,0.002,0.713,0.254,0.967c0.19,0.192,0.447,0.297,0.711,0.297c0.085,0,0.17-0.011,0.254-0.033l9.687-2.54c2.828,1.468,5.998,2.243,9.197,2.244c11.024,0,19.99-8.963,19.995-19.98c0.002-5.339-2.075-10.359-5.848-14.135C34.378,6.083,29.357,4.002,24.014,4L24.014,4z"></path>
                        <path fill="#40c351" d="M35.176,12.832c-2.98-2.982-6.941-4.625-11.157-4.626c-8.704,0-15.783,7.076-15.787,15.774c-0.001,2.981,0.833,5.883,2.413,8.396l0.376,0.597l-1.595,5.821l5.973-1.566l0.577,0.342c2.422,1.438,5.2,2.198,8.032,2.199h0.006c8.698,0,15.777-7.077,15.78-15.776C39.795,19.778,38.156,15.814,35.176,12.832z"></path>
                        <path fill="#fff" fill-rule="evenodd" d="M19.268,16.045c-0.355-0.79-0.729-0.806-1.068-0.82c-0.277-0.012-0.593-0.011-0.909-0.011c-0.316,0-0.83,0.119-1.265,0.594c-0.435,0.475-1.661,1.622-1.661,3.956c0,2.334,1.7,4.59,1.937,4.906c0.237,0.316,3.282,5.259,8.104,7.161c4.007,1.58,4.823,1.266,5.693,1.187c0.87-0.079,2.807-1.147,3.202-2.255c0.395-1.108,0.395-2.057,0.277-2.255c-0.119-0.198-0.435-0.316-0.909-0.554s-2.807-1.385-3.242-1.543c-0.435-0.158-0.751-0.237-1.068,0.238c-0.316,0.474-1.225,1.543-1.502,1.859c-0.277,0.317-0.554,0.357-1.028,0.119c-0.474-0.238-2.002-0.738-3.815-2.354c-1.41-1.257-2.362-2.81-2.639-3.285c-0.277-0.474-0.03-0.731,0.208-0.968c0.213-0.213,0.474-0.554,0.712-0.831c0.237-0.277,0.316-0.475,0.474-0.791c0.158-0.317,0.079-0.594-0.04-0.831C20.612,19.329,19.69,16.983,19.268,16.045z" clip-rule="evenodd"></path>
                      </svg>
                    </button>
                    <button class="icon-btn delete" @click="deleteReservation(reservation.id)" title="Eliminar Reserva">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

    </main>
  </div>
</template>

<script>
import EncabezadoAdmin from './EncabezadoAdmin.vue'; 

export default {
  name: "GestionReservas",
  components: {
    EncabezadoAdmin,
  },
  data() {
    return {
      stats: {
        paintball: { total: 5, pending: 0, confirmed: 5 }, 
        poligono: { total: 6, pending: 4, confirmed: 2 },  
        contacted: 0,
        canceled: 0,
      },
      filters: {
        search: '',
        activity: 'all',
        state: 'all',
        dateFrom: '',
        dateTo: '',
      },
      reservations: [
        { id: 1, clientName: "Carlos Del Valle", clientId: "IT-3", userEmail: "carlosdelvalle@gmail.com", userPhone: "301 544 19-38", activity: "Polígono", status: "pending", statusText: "Pendiente", date: "08/07/2025 19:00", detail: { people: "1 personas", time: "05/08/2025 a las 09:30" } },
        { id: 2, clientName: "Sergio Molina", clientId: "IT-2", userEmail: "sergioca32@gmail.com", userPhone: "314 544 12-22", activity: "Polígono", status: "pending", statusText: "Pendiente", date: "06/06/2025 20:30", detail: { people: "1 persona", time: "04/09/2025 a las 10:25" } },
        { id: 3, clientName: "Verónica Polo", clientId: "IT-1", userEmail: "veronicapolo@gmail.com", userPhone: "320 660 38-17", activity: "Polígono", status: "pending", statusText: "Pendiente", date: "24/06/2025 17:30", detail: { people: "2 personas", time: "05/09/2025 a las 17:00" } },
        { id: 4, clientName: "Wilmar Bolaño", clientId: "IT-10", userEmail: "wilmar@hotmail.com", userPhone: "317 468 98-90", activity: "Polígono", status: "confirmed", statusText: "Confirmado", date: "08/06/2025 10:47", detail: { people: "1 persona", time: "04/09/2025 a las 10:47" } },
        { id: 5, clientName: "Jamer Useche", clientId: "IT-6", userEmail: "jamer.useche@gmail.com", userPhone: "317 659 47-91", activity: "Paintball", status: "confirmed", statusText: "Confirmado", date: "01/06/2025 19:35", detail: { people: "10 personas", time: "04/09/2025 a las 18:30" } },
        { id: 6, clientName: "Miler Amila", clientId: "IT-5", userEmail: "sofia.perez@gmail.com", userPhone: "301 399 15-34", activity: "Polígono", status: "pending", statusText: "Pendiente", date: "26/01/2025 18:30", detail: { people: "3 personas", time: "05/09/2025 a las 09:00" } },
        { id: 7, clientName: "William Ortiz", clientId: "IT-8", userEmail: "william.ortiz@gmail.com", userPhone: "300 843 96-93", activity: "Paintball", status: "confirmed", statusText: "Confirmado", date: "30/08/2025 20:00", detail: { people: "5 personas", time: "12/09/2025 a las 20:00" } },
        { id: 8, clientName: "Diego Torres", clientId: "IT-7", userEmail: "equipotemp@fantasia.com", userPhone: "311 810 71-15", activity: "Paintball", status: "confirmed", statusText: "Confirmado", date: "19/11/2025 17:04", detail: { people: "20 personas", time: "27/12/2025 a las 18:30" } },
        { id: 9, clientName: "Anderson Jimenez", clientId: "IT-4", userEmail: "anderson.jimenez@gmail.com", userPhone: "312 856 90-44", activity: "Polígono", status: "confirmed", statusText: "Confirmado", date: "09/10/2025 04:30", detail: { people: "1 persona", time: "21/09/2025 a las 04:30" } },
        { id: 10, clientName: "Jhonny Sierra", clientId: "IT-9", userEmail: "jhonny.sierra@gmail.com", userPhone: "317 420 32-52", activity: "Paintball", status: "confirmed", statusText: "Confirmado", date: "08/06/2025 08:34", detail: { people: "10 personas", time: "24/07/2025 a las 10:00" } },
        { id: 11, clientName: "William Uchañan", clientId: "IT-2", userEmail: "wf.seguridad@hotmail.com", userPhone: "318 424 12-05", activity: "Paintball", status: "confirmed", statusText: "Confirmado", date: "20/06/2025 13:21", detail: { people: "25 personas", time: "05/09/2025 a las 08:00" } },
      ],
      currentReservations: [],
      
      // PROPIEDADES DEL TOAST
      toastVisible: false,
      toastMessage: '',
      toastType: '',
      toastTimeout: null,
    };
  },
  computed: {
    totalRequests() {
      return this.stats.paintball.total + this.stats.poligono.total;
    },
    totalPending() {
      return this.stats.paintball.pending + this.stats.poligono.pending;
    },
    totalConfirmed() {
      return this.stats.paintball.confirmed + this.stats.poligono.confirmed;
    },
    filteredReservations() {
        // En un entorno real, aquí se aplicaría la lógica de filtrado usando 'this.filters'
        return this.reservations;
    }
  },
  methods: {
    applyFilters() {
      console.log('Aplicando filtros:', this.filters);
      // Aquí iría la lógica para filtrar realmente el array 'reservations' y actualizar 'filteredReservations'
    },
    viewDetails(reservation) {
      console.log('Navegando a detalles de la reserva:', reservation.id);
      // La navegación ahora es manejada por router-link en el template (solo a /reservaciones).
    },
    changeStatus(id, newStatus) {
      const reservation = this.reservations.find(r => r.id === id);
      if (reservation) {
        reservation.status = newStatus.toLowerCase();
        reservation.statusText = newStatus === 'Confirmed' ? 'Confirmado' : (newStatus === 'Canceled' ? 'Cancelado' : 'Pendiente');
        console.log(`Reserva ${reservation.id} actualizada a ${reservation.statusText}`);
      }
    },
    
    // Toast solo en eliminación y con color ROJO (tipo 'error')
    deleteReservation(id) {
      const initialLength = this.reservations.length;
      const reservation = this.reservations.find(r => r.id === id);
      
      if (reservation) {
        // Simulación de eliminación: Filtra el array
        this.reservations = this.reservations.filter(r => r.id !== id);
        
        if (this.reservations.length < initialLength) {
          // Mostrar toast de éxito (ROJO)
          this.showToastNotification(`La reserva de ${reservation.clientName} ha sido eliminada con éxito.`, 'error');
        } else {
          // Manejo de error simulado (ROJO)
          this.showToastNotification(`Error al intentar eliminar la reserva ID ${id}.`, 'error');
        }
      }
    },
    
    // MÉTODOS DE CONTROL DEL TOAST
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
  created() {
    this.currentReservations = this.reservations;
  }
};
</script>

<style scoped>
/* Importación de fuentes */
@import url('https://fonts.bunny.net/css?family=figtree:400,500,600,700&display=swap');

* { 
    box-sizing: border-box; 
    font-family: 'Figtree', sans-serif;
}

.dashboard-wrapper {
  background-color: #F3F4F6;
  min-height: 100vh;
}

.main-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 30px;
}

.page-header h1 {
  font-size: 24px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 25px 0;
}

/* --- TÍTULO DE ESTADÍSTICAS --- */
.stats-section h2 {
    font-size: 20px;
    font-weight: 600;
    color: #111827;
    margin-bottom: 25px;
}

/* --- 1. SECCIÓN DE ESTADÍSTICAS (CARTA GRANDE) --- */

.stats-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
  
  /* ESTILO DE CARTA GRANDE */
  background: white; 
  padding: 20px 25px; 
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
}

/* Tarjetas de Categoría (Paintball y Polígono) */
.stats-card {
  display: flex;
  gap: 20px;
  background: none; 
  box-shadow: none;
}

.stat-category {
    padding: 20px;
    flex: 1;
    display: flex;
    flex-direction: column;
    border-radius: 8px;
}

.stat-icon-title {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 15px;
}

.stat-icon-title h2 {
    font-size: 18px;
    font-weight: 600;
    margin: 0;
}

.icon-circle {
    width: 35px;
    height: 35px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}
.icon-circle svg {
    /* El tamaño se controla principalmente por el width/height del contenedor */
    width: 18px; 
    height: 18px;
    color: white;
}

/* Colores de categorías */
.paintball-box {
    background-color: #EEF4FF; /* Fondo Azul Claro */
    color: #3B82F6; /* Texto Azul Oscuro */
}
.paintball-circle {
    background-color: #3B82F6;
}

.poligono-box {
    background-color: #E6F7EC; /* Fondo Verde Claro */
    color: #10B981; /* Texto Verde Oscuro */
}
.poligono-circle {
    background-color: #10B981;
}

.stat-row {
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    text-align: center;
}

.stat-item {
    display: flex;
    flex-direction: column;
    flex: 1;
}

.stat-item .value {
    font-size: 22px;
    font-weight: 700;
    line-height: 1.2;
}
.stat-item .label {
    font-weight: 500;
    color: #4B5563;
}

/* Colores de los valores */
.stat-item .value.total { color: #3B82F6; } 
.stat-item .value.pending { color: #F59E0B; } 
.stat-item .value.confirmed { color: #10B981; } 


/* Estadísticas totales (Inferiores) */
.total-stats {
    display: flex;
    justify-content: center;
    gap: 60px;
    flex-wrap: wrap;
    margin-top: 25px; 
}

.summary-item {
    background: #ffffff; 
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05); 
    padding: 15px 20px;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 12px;
    font-weight: 500;
    color: #4B5563;
    min-width: 120px;
    text-align: center;
    border-bottom: 3px solid transparent; 
}

.summary-item strong {
    font-size: 24px;
    font-weight: 700;
    line-height: 1.2;
    margin-top: 5px;
}
.summary-item svg {
    width: 20px;
    height: 20px;
}

/* Colores específicos para los totales (basados en la imagen) */
.summary-item.total-box { border: 1px solid #3B82F6; border-bottom: 3px solid #3B82F6; }
.summary-item.total-box strong, .summary-item.total-box svg { color: #3B82F6; }

.summary-item.pending-box { border: 1px solid #F59E0B; border-bottom: 3px solid #F59E0B; }
.summary-item.pending-box strong, .summary-item.pending-box svg { color: #F59E0B; }

.summary-item.contacted-box { border: 1px solid #9CA3AF; border-bottom: 3px solid #9CA3AF; }
.summary-item.contacted-box strong, .summary-item.contacted-box svg { color: #9CA3AF; }

.summary-item.confirmed-box { border: 1px solid #10B981; border-bottom: 3px solid #10B981; }
.summary-item.confirmed-box strong, .summary-item.confirmed-box svg { color: #10B981; }

.summary-item.canceled-box { border: 1px solid #EF4444; border-bottom: 3px solid #EF4444; }
.summary-item.canceled-box strong, .summary-item.canceled-box svg { color: #EF4444; }


/* --- 2. SECCIÓN DE FILTROS --- */

.filters-section {
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    margin-bottom: 30px;
}

.filter-form {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
}

.input-filter, .select-filter {
    padding: 10px 12px;
    border: 1px solid #D1D5DB;
    border-radius: 6px;
    font-size: 14px;
    color: #4B5563;
    background-color: white;
    flex-grow: 1;
    min-width: 120px;
}

.input-filter.name-email-filter {
    max-width: 250px;
}
.input-filter.date-input {
    min-width: 140px;
}

.input-filter:focus, .select-filter:focus {
    border-color: #3B82F6;
    outline: none;
    box-shadow: 0 0 0 1px #3B82F6;
}

.btn-filter {
    padding: 10px 20px;
    background-color: #3B82F6;
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s;
    display: flex;
    align-items: center;
    gap: 5px;
    min-width: 100px;
}
.btn-filter:hover {
    background-color: #2563EB;
}

.btn-filter .icon {
    /* El SVG de lupa es un poco más pequeño, mantenemos el tamaño para que se vea bien */
    width: 18px; 
    height: 18px;
}

/* --- 3. SECCIÓN DE TABLA --- */

.requests-section {
    margin-top: -80px;
}

.requests-container {
    background: #ffffff;
    border-radius: 8px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
    overflow-x: auto;
}

.reservas-table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    font-size: 14px;
    text-align: left;
    min-width: 1100px; 
}

.reservas-table th, .reservas-table td {
    padding: 15px 15px;
    border-bottom: 1px solid #E5E7EB;
    vertical-align: middle;
}

.reservas-table thead th {
    background-color: #F9FAFB;
    color: #6B7280;
    font-weight: 600;
    text-transform: uppercase;
    font-size: 12px;
}

.reservas-table tbody tr:hover {
    background-color: #F3F4F6;
}

.reservas-table tbody tr:last-child td {
    border-bottom: none; 
}

/* Estilos de Cliente */
.client-col {
  min-width: 150px; /* Asegura que la columna de cliente tenga espacio */
}
.user-name {
    display: block;
    font-weight: 600;
    color: #1F2937;
    margin-bottom: 2px;
}
.user-id {
    display: block;
    font-size: 12px;
    color: #6B7280;
}

/* Badge de Actividad */
.activity-badge {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 9999px;
    font-weight: 600;
    font-size: 11px;
    text-transform: uppercase;
}
.activity-badge.paintball {
    background-color: #DBEAFE; 
    color: #1E40AF; /* Azul */
}
.activity-badge.polígono {
    background-color: #D1FAE5; 
    color: #065F46; /* Verde */
}

/* Columna de Contacto */
.contact-col {
    display: flex;
    flex-direction: column;
}
.contact-email {
    font-weight: 500;
    color: #1F2937;
    margin-bottom: 2px;
}
.contact-phone {
    font-size: 12px;
    color: #6B7280;
}

/* Columna de Detalle */
.detail-col {
    font-size: 13px;
    color: #4B5563;
}
.detail-people {
    display: block;
    font-weight: 600;
    color: #1F2937;
    margin-bottom: 2px;
}

/* Badge de Estado */
.status-badge {
    display: inline-flex; /* Cambiado de block a inline-flex para alinear SVG y texto */
    align-items: center; /* Alinea verticalmente los items */
    padding: 4px 10px;
    border-radius: 9999px;
    font-weight: 600;
    font-size: 12px;
    text-transform: uppercase;
    white-space: nowrap; 
}

.status-badge .status-icon {
    width: 16px; 
    height: 16px;
    margin-right: 5px; /* Espacio entre el ícono y el texto */
    stroke: currentColor; /* Usa el color del texto para el SVG */
}

.status-badge.confirmed {
    background-color: #DCFCE7;
    color: #15803D; 
}
.status-badge.pending {
    background-color: #FEF3C7;
    color: #B45309; 
}
.status-badge.canceled {
    background-color: #FEE2E2; 
    color: #DC2626; 
}

/* Iconos de Acción */
.actions-col {
  text-align: center;
}
.action-icons {
    display: flex;
    justify-content: center;
    gap: 15px; /* Aumentado el espacio para que el SVG de WhatsApp se vea mejor */
}
.icon-btn {
    background: none;
    border: none;
    padding: 5px;
    cursor: pointer;
    transition: color 0.2s;
}
/* Estilo específico para router-link como botón */
.icon-btn.view {
    color: #3B82F6; /* Color del ícono de Ver */
    text-decoration: none; /* Quita el subrayado si lo tiene */
    display: flex; /* Para centrar el SVG */
    align-items: center;
}

.icon-btn svg {
    width: 22px; /* Aumentado ligeramente el tamaño para mejor visibilidad */
    height: 22px;
}
.icon-btn.view svg { color: #3B82F6; }
.icon-btn.whatsapp svg { color: #10B981; }
.icon-btn.delete svg { color: #EF4444; } /* Edit eliminado */

.icon-btn:hover {
    opacity: 0.8;
}


/* --- TOAST NOTIFICATION (AÑADIDOS) --- */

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
    background-color: #10B981; /* Verde */
}

.toast-notification.error {
    background-color: #EF4444; /* Rojo */
}

.toast-notification.info {
    background-color: #3B82F6; /* Azul */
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


/* Media Queries (Responsive Básico) */
@media (max-width: 1024px) {
  .filter-form {
    justify-content: center;
  }
}
@media (max-width: 768px) {
  .main-content {
    padding: 20px 15px;
  }
  .stats-card {
    flex-direction: column;
  }
  .total-stats {
    flex-wrap: wrap;
    justify-content: center;
  }
  .reservas-table {
    min-width: 700px; 
  }
  /* Ajustes para Toast en móvil */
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