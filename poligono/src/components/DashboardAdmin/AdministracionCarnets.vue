<template>
  <div class="page-container">
    <EncabezadoAdmin />

    <div class="main-content">
      
      <div class="top-header">
        <h2>Administración de Carnets</h2>
        <div class="top-actions">
          <button class="btn-stats" @click="$router.push('/estadisticaCarnet')">
            ESTADÍSTICAS
          </button>
          <button class="btn-export">EXPORTAR CSV</button>
        </div>
      </div>

      <div class="filter-card">
        <div class="filter-grid">
          <div class="input-group">
            <label>Buscar</label>
            <input 
              type="text" 
              placeholder="Nombre, email o documento..." 
              v-model="filters.search"
            >
          </div>
          <div class="input-group">
            <label>Estado de Afiliación</label>
            <select v-model="filters.status">
              <option value="Todos">Todos</option>
              <option value="Afiliado">Afiliado</option>
              <option value="No Afiliado">No Afiliado</option>
            </select>
          </div>
          <div class="input-group btn-container">
            <button class="btn-search">Buscar</button>
          </div>
        </div>
      </div>

      <div class="results-card">
        <div class="card-header">
          <h3>Carnets de Usuarios ({{ totalUsers }} total)</h3>
        </div>

        <div class="table-container">
          <div class="table-row header">
            <div class="col-user">USUARIO</div>
            <div class="col-club">CLUB</div>
            <div class="col-status">ESTADO</div>
            <div class="col-actions">ACCIONES</div>
          </div>

          <div v-for="(user, index) in users" :key="index" class="table-row item">
            
            <div class="col-user user-info">
              <div class="avatar">
                <svg class="icon-svg" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="8" cy="4" r="3" fill="currentColor"/>
                  <path d="M8 9c-3 0-5 1.5-5 3v1h10v-1c0-1.5-2-3-5-3z" fill="currentColor"/>
                </svg>
              </div>
              <span class="email">{{ user.email }}</span>
            </div>

            <div class="col-club">
              <span class="club-text">{{ user.club }}</span>
            </div>

            <div class="col-status">
              <span class="badge" :class="getStatusClass(user.status)">
                <svg v-if="user.status === 'No Afiliado'" class="warning-svg" width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 1l7 13H1L8 1z" fill="#856404"/>
                  <text x="8" y="12" text-anchor="middle" fill="white" font-size="10">!</text>
                </svg>
                <svg v-if="user.status === 'Afiliado'" class="success-svg" width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 0 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z" fill="currentColor"/>
                </svg>
                {{ user.status }}
              </span>
            </div>

            <div class="col-actions actions-group">
           <router-link
  to="/carnetUsuario"
  class="btn-view"
  custom
  v-slot="{ navigate }"
>
  <button class="btn-view" @click="navigate">
     <svg class="view-svg" width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 3c-3.5 0-6.5 2-8 5 1.5 3 4.5 5 8 5s6.5-2 8-5c-1.5-3-4.5-5-8-5zm0 8c-1.7 0-3-1.3-3-3s1.3-3 3 1.3 3 3-1.3 3-3 3z" fill="currentColor"/>
    <circle cx="8" cy="8" r="1.5" fill="currentColor"/>
  </svg>
    Ver
  </button>
</router-link>
              <button class="btn-qr">
                <svg class="qr-svg" width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="0" y="0" width="4" height="4" fill="currentColor"/>
                  <rect x="6" y="0" width="4" height="4" fill="currentColor"/>
                  <rect x="12" y="0" width="4" height="4" fill="currentColor"/>
                  <rect x="0" y="6" width="4" height="4" fill="currentColor"/>
                  <rect x="12" y="6" width="4" height="4" fill="currentColor"/>
                  <rect x="0" y="12" width="4" height="4" fill="currentColor"/>
                  <rect x="6" y="12" width="4" height="4" fill="currentColor"/>
                  <rect x="12" y="12" width="4" height="4" fill="currentColor"/>
                </svg>
                Qr
              </button>
            </div>
          </div>
        </div>

        <div class="pagination-container">
          <span class="showing-text">Showing 1 to 15 of {{ totalUsers }} results</span>
          <div class="pagination-controls">
            <button class="page-btn prev">&lt;</button>
            <button class="page-btn active">1</button>
            <button class="page-btn">2</button>
            <button class="page-btn">3</button>
            <button class="page-btn">4</button>
            <button class="page-btn">5</button>
            <button class="page-btn">6</button>
            <button class="page-btn">...</button>
            <button class="page-btn">44</button>
            <button class="page-btn">45</button>
            <button class="page-btn next">&gt;</button>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import EncabezadoAdmin from './EncabezadoAdmin.vue';

// Estado para filtros
const filters = reactive({
  search: '',
  status: 'Todos'
});



const totalUsers = ref(672);

// Datos simulados para replicar la imagen
const users = ref([
  { email: 'erlindsey-tife@gmail.com', club: 'Sin club', status: 'No Afiliado' },
  { email: 'tjkenyon12@gmail.com', club: 'Sin club', status: 'No Afiliado' },
  { email: 'tomasmartinez.ibiza@gmail.com', club: 'Sin club', status: 'No Afiliado' },
  { email: 'timvanvanwyk@gmail.com', club: 'Sin club', status: 'Afiliado' },
  { email: 'leoshiraishi76@gmail.com', club: 'Sin club', status: 'No Afiliado' },
  { email: 'catsfarmtk@gmail.com', club: 'Sin club', status: 'No Afiliado' },
  { email: 'pinktech@gmail.com', club: 'Sin club', status: 'No Afiliado' },
  { email: 'david.pons@hotmail.co.uk', club: 'Sin club', status: 'No Afiliado' },
  { email: 'pedrojr90@mail.com', club: 'Sin club', status: 'No Afiliado' },
  { email: 'kztytt@hotmail.com', club: 'Sin club', status: 'No Afiliado' },
  { email: 'ptrapani@cox.net', club: 'Sin club', status: 'No Afiliado' },
  { email: 'pedrostiv21@gmail.com', club: 'Sin club', status: 'No Afiliado' },
]);

// Helper para clases CSS dinámicas según estado
const getStatusClass = (status) => {
  if (status === 'No Afiliado') return 'status-warning';
  if (status === 'Afiliado') return 'status-success';
  return '';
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
  max-width: 1400px;
  margin: 0 auto;
}

/* Header Superior (Título y Botones de colores) */
.top-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.top-header h2 {
  font-size: 1.25rem;
  color: #333;
  font-weight: 700;
}

.top-actions {
  display: flex;
  gap: 10px;
}

.btn-stats {
  background-color: #3b5bdb; /* Azul royal */
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.8rem;
  cursor: pointer;
}

.btn-export {
  background-color: #2ecc71; /* Verde esmeralda */
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.8rem;
  cursor: pointer;
}

/* Card de Filtros */
.filter-card {
  background: white;
  padding: 20px;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  margin-bottom: 25px;
}

.filter-grid {
  display: grid;
  grid-template-columns: 2fr 1.5fr 1fr;
  gap: 20px;
  align-items: end; /* Alinea el botón con los inputs */
}

.input-group label {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #555;
  margin-bottom: 6px;
}

.input-group input,
.input-group select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  color: #555;
  outline: none;
}

.btn-search {
  width: 100%;
  background-color: #4854e0; /* Azul índigo de la imagen */
  color: white;
  border: none;
  padding: 11px;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  height: 40px; /* Asegura altura igual a inputs */
}

/* Card de Resultados */
.results-card {
  background: white;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  padding: 20px;
}

.card-header h3 {
  font-size: 1rem;
  color: #333;
  margin-bottom: 20px;
}

/* Estilos de Tabla (Grid Layout) */
.table-container {
  width: 100%;
}

.table-row {
  display: grid;
  grid-template-columns: 2.5fr 1.5fr 1.5fr 1fr; /* Proporciones de columnas */
  padding: 12px 10px;
  align-items: center;
  border-bottom: 1px solid #f0f0f0;
}

.table-row.header {
  font-size: 0.7rem;
  font-weight: 700;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 2px solid #f0f0f0;
}

.table-row.item:hover {
  background-color: #fafafa;
}

.col-user, .col-club, .col-status, .col-actions {
  padding: 0 10px;
}

/* Usuario (Avatar + Email) */
.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 36px;
  height: 36px;
  background-color: #e9ecef;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #6c757d;
}

.email {
  font-size: 0.9rem;
  color: #555;
}

/* Club */
.club-text {
  font-weight: 600;
  color: #444;
  font-size: 0.9rem;
}

/* Estado (Badge) */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
}

.status-warning {
  background-color: #fff8c5; /* Amarillo pálido */
  color: #8a6d3b; /* Texto ocre oscuro */
}

.status-success {
  background-color: #d4edda; /* Verde pálido */
  color: #155724; /* Texto verde oscuro */
}

.warning-icon {
  font-size: 0.8rem;
}

/* Acciones */
.actions-group {
  display: flex;
  gap: 8px;
  justify-content: flex-end; /* Alineados a la derecha */
}

.btn-view {
  background: white;
  border: 1px solid #ddd;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 0.8rem;
  color: #555;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
}

.btn-qr {
  background-color: #fff3cd;
  border: 1px solid #ffeeba;
  color: #856404;
  padding: 4px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

/* SVG Styles */
.icon-svg {
  width: 16px;
  height: 16px;
  color: #6c757d;
}

.warning-svg {
  width: 12px;
  height: 12px;
}

.success-svg {
  width: 12px;
  height: 12px;
  color: #155724;
}

.view-svg {
  width: 14px;
  height: 14px;
  color: #555;
}

.qr-svg {
  width: 14px;
  height: 14px;
  color: #856404;
}

/* Paginación */
.pagination-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 25px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.showing-text {
  font-size: 0.85rem;
  color: #777;
}

.pagination-controls {
  display: flex;
}

.page-btn {
  background: white;
  border: 1px solid #dee2e6;
  color: #007bff;
  padding: 6px 12px;
  font-size: 0.85rem;
  cursor: pointer;
  margin-left: -1px; /* Unir bordes */
}

.page-btn:first-child {
  border-top-left-radius: 4px;
  border-bottom-left-radius: 4px;
}

.page-btn:last-child {
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
}

.page-btn.active {
  background-color: #007bff;
  color: white;
  border-color: #007bff;
}

.page-btn:hover:not(.active) {
  background-color: #e9ecef;
}

/* Responsive */
@media (max-width: 900px) {
  .filter-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .table-row {
    grid-template-columns: 1fr;
    gap: 10px;
    border-bottom: 2px solid #ddd;
    text-align: left;
  }

  .table-row.header {
    display: none; /* Ocultar headers en móvil */
  }

  .actions-group {
    justify-content: flex-start;
  }
}
</style>