<template>
  <div class="page-container">
    <EncabezadoAdmin />

    <div class="main-content">
      
      <div class="top-header">
        <h2>Gestión de Torneos</h2>
        <button class="btn-create-tournament" @click="createNewTournament">
          <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg> Crear Torneo</span>
        </button>
      </div>

      <div class="stats-grid">
        <div class="stat-card total">
          <span class="stat-icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6m0 0V2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m0 0h1.5a2.5 2.5 0 0 1 0 5H18m0 0V9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9m0 0H6m12 3v7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-7"/></svg></span>
          <p class="stat-label">Total Torneos</p>
          <h3 class="stat-value">{{ stats.total }}</h3>
        </div>
        <div class="stat-card open">
          <span class="stat-icon"><svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#2ecc71"/></svg></span>
          <p class="stat-label">Abiertos</p>
          <h3 class="stat-value">{{ stats.open }}</h3>
        </div>
        <div class="stat-card progress">
          <span class="stat-icon"><svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#f39c12"/></svg></span>
          <p class="stat-label">En Progreso</p>
          <h3 class="stat-value">{{ stats.inProgress }}</h3>
        </div>
        <div class="stat-card finished">
          <span class="stat-icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20,6 9,17 4,12"/></svg></span>
          <p class="stat-label">Finalizados</p>
          <h3 class="stat-value">{{ stats.finished }}</h3>
        </div>
      </div>

      <div class="table-card">
        <div class="table-container">
          
          <div class="table-row header">
            <div class="col-tournament">TORNEO</div>
            <div class="col-category">CATEGORÍA</div>
            <div class="col-modality">MODALIDAD</div>
            <div class="col-state">ESTADO</div>
            <div class="col-participants">PARTICIPANTES</div>
            <div class="col-dates">FECHAS</div>
            <div class="col-actions">ACCIONES</div>
          </div>

          <div v-for="(tournament, index) in paginatedTournaments" :key="index" class="table-row item">
            
            <div class="col-tournament tournament-info">
              <img :src="tournament.image" alt="Icono Torneo" class="tournament-icon">
              <div>
                <p class="tournament-name">{{ tournament.name }}</p>
                <p class="tournament-creator">Creado por {{ tournament.creator }}</p>
              </div>
            </div>

            <div class="col-category">
              <span class="badge" :class="tournament.category === 'Masculino' ? 'badge-male' : 'badge-female'">
                <span class="icon">
                  <svg v-if="tournament.category === 'Masculino'" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4" r="2"/><path d="M12 6v6m-4 0h8m-4 0v6"/></svg>
                  <svg v-else xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4" r="2"/><path d="M12 6v6m-4 4h8m-4-4v4"/></svg>
                </span>
                {{ tournament.category }}
              </span>
            </div>

            <div class="col-modality">
              <span class="badge badge-modality">
                <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/></svg></span>
                {{ tournament.modality }}
              </span>
            </div>

            <div class="col-state">
              <span class="state-badge" :class="getStateClass(tournament.state)">
                {{ tournament.state }}
              </span>
            </div>
            
            <div class="col-participants">{{ tournament.participants }}</div>
            
            <div class="col-dates dates-info">
              <p>Inscripciones: {{ tournament.regDates }}</p>
              <p>Torneo: {{ tournament.tourneyDates }}</p>
            </div>

            <div class="col-actions actions-group">
             <router-link to="/editarTorneo">
              <button class="btn-action btn-edit" title="Editar">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </button>
            </router-link>

                <button 
                  class="btn-action btn-detail" 
                  title="Detalles" 
                  @click="$router.push('/detalleTorneo')"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                </button>
              <button class="btn-action btn-delete" title="Eliminar" @click="deleteTournament(tournament, index)"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,6 5,6 21,6"/><path d="M19,6v14a2,2 0 0,1-2,2H7a2,2 0 0,1-2-2V6m3,0V4a2,2 0 0,1,2-2h4a2,2 0 0,1,2,2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg></button>
            </div>
          </div>
        </div>

        <div class="pagination-container">
          <span class="showing-text">Showing 1 to 10 of {{ stats.total }} results</span>
          <div class="pagination-controls">
            <button class="page-btn prev" :disabled="currentPage === 1" @click="changePage(currentPage - 1)">&lt;</button>
            <button class="page-btn active">1</button>
            <button class="page-btn" @click="changePage(2)">2</button>
            <button class="page-btn next" :disabled="currentPage === 2" @click="changePage(currentPage + 1)">&gt;</button>
          </div>
        </div>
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
import { reactive, ref, computed } from 'vue';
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

// Datos de Estadísticas
const stats = reactive({
  total: 16, // Total Torneos
  open: 0,   // Abiertos
  inProgress: 0, // En Progreso
  finished: 7, // Finalizados
});

// Paginación
const currentPage = ref(1);
const itemsPerPage = 10;

// Datos simulados (mock data) para replicar la tabla
const allTournaments = reactive([
  // Borradores (Inscripciones abiertas/futuras)
  { 
    name: 'TERCER REGIONAL SIERRA NEVADA 2025: RIFLE PCP', 
    creator: 'Carlos Rolon', 
    image: 'URL_IMG_TORNEO', 
    category: 'Masculino', 
    modality: 'Rifles', 
    state: 'Borrador', 
    participants: '0', 
    regDates: '12/11/2025 - 30/11/2025', 
    tourneyDates: '29/11/2025 - 30/11/2025' 
  },
  { 
    name: 'TERCER REGIONAL SIERRA NEVADA 2025: RECORRIDO DE TIRO', 
    creator: 'Carlos Rolon', 
    image: 'URL_IMG_TORNEO', 
    category: 'Femenino', 
    modality: 'Pistolas', 
    state: 'Borrador', 
    participants: '0', 
    regDates: '12/11/2025 - 30/11/2025', 
    tourneyDates: '29/11/2025 - 30/11/2025' 
  },
  { 
    name: 'TERCER REGIONAL SIERRA NEVADA 2025: RECORRIDO DE TIRO', 
    creator: 'Carlos Rolon', 
    image: 'URL_IMG_TORNEO', 
    category: 'Masculino', 
    modality: 'Pistolas', 
    state: 'Borrador', 
    participants: '0', 
    regDates: '12/11/2025 - 30/11/2025', 
    tourneyDates: '29/11/2025 - 30/11/2025' 
  },
  // Finalizados
  { 
    name: 'PRIMER REGIONAL SIERRA NEVADA 2025: RIFLE 10 METROS (CATEGORIA FEMENINA)', 
    creator: 'Carlos Rolon', 
    image: 'URL_IMG_TORNEO', 
    category: 'Masculino', 
    modality: 'Pistolas', 
    state: 'Finalizado', 
    participants: '4/4', 
    regDates: '10/04/2025 - 02/05/2025', 
    tourneyDates: '03/05/2025 - 03/05/2025' 
  },
  { 
    name: 'PRIMER REGIONAL SIERRA NEVADA 2025: RIFLE 10 METROS', 
    creator: 'Carlos Rolon', 
    image: 'URL_IMG_TORNEO', 
    category: 'Masculino', 
    modality: 'Pistolas', 
    state: 'Finalizado', 
    participants: '3/3', 
    regDates: '10/04/2025 - 02/05/2025', 
    tourneyDates: '03/05/2025 - 03/05/2025' 
  },
  { 
    name: 'PRIMER REGIONAL SIERRA NEVADA 2025: PISTOLA 10 METROS (CATEGORIA MASCULINA)', 
    creator: 'Carlos Rolon', 
    image: 'URL_IMG_TORNEO', 
    category: 'Masculino', 
    modality: 'Pistolas', 
    state: 'Finalizado', 
    participants: '7/7', 
    regDates: '10/04/2025 - 02/05/2025', 
    tourneyDates: '04/05/2025 - 04/05/2025' 
  },
  { 
    name: 'PRIMER REGIONAL SIERRA NEVADA 2025: PISTOLA 10 METROS (CATEGORIA FEMENINA)', 
    creator: 'Carlos Rolon', 
    image: 'URL_IMG_TORNEO', 
    category: 'Masculino', 
    modality: 'Pistolas', 
    state: 'Finalizado', 
    participants: '4/4', 
    regDates: '10/04/2025 - 02/05/2025', 
    tourneyDates: '04/05/2025 - 04/05/2025' 
  },
  { 
    name: 'PRIMER REGIONAL SIERRA NEVADA 2025: RIFLE 10 METROS (CATEGORIA RESORTEROS)', 
    creator: 'Carlos Rolon', 
    image: 'URL_IMG_TORNEO', 
    category: 'Masculino', 
    modality: 'Pistolas', 
    state: 'Finalizado', 
    participants: '5/5', 
    regDates: '10/04/2025 - 02/05/2025', 
    tourneyDates: '03/05/2025 - 03/05/2025' 
  },
  { 
    name: 'PRIMER REGIONAL SIERRA NEVADA 2025: RIFLE 25 METROS (CATEGORIA PCP)', 
    creator: 'Carlos Rolon', 
    image: 'URL_IMG_TORNEO', 
    category: 'Masculino', 
    modality: 'Pistolas', 
    state: 'Finalizado', 
    participants: '7/7', 
    regDates: '10/04/2025 - 02/05/2025', 
    tourneyDates: '03/05/2025 - 03/05/2025' 
  },
  { 
    name: 'PRIMER REGIONAL SIERRA NEVADA 2025: RECORRIDO DE TIRO (CATEGORIA MASCULINA)', 
    creator: 'Carlos Rolon', 
    image: 'URL_IMG_TORNEO', 
    category: 'Masculino', 
    modality: 'Pistolas', 
    state: 'Finalizado', 
    participants: '15/15', 
    regDates: '10/04/2025 - 02/05/2025', 
    tourneyDates: '04/05/2025 - 04/05/2025' 
  },
]);

// Lógica de Paginación
const paginatedTournaments = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return allTournaments.slice(start, end);
});

const changePage = (page) => {
  if (page > 0) {
    currentPage.value = page;
    console.log(`Cambiando a página ${page}`);
  }
};

// Lógica para asignar clases CSS según el estado
const getStateClass = (state) => {
  switch (state) {
    case 'Finalizado':
      return 'state-finished';
    case 'Borrador':
      return 'state-draft';
    case 'Abierto':
      return 'state-open';
    case 'En Progreso':
      return 'state-in-progress';
    default:
      return '';
  }
};

// Lógica de botones
const createNewTournament = () => {
 router.push('/torneos/crear');
};

const deleteTournament = (tournament, index) => {
  // Simulate deletion (in real app, this would be an API call)
  allTournaments.splice(index, 1);
  stats.total -= 1;
  showToast(`Torneo "${tournament.name}" eliminado exitosamente`, 'success');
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

/* --- TOP HEADER (Título y Botón) --- */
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

.btn-create-tournament {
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

.btn-create-tournament .icon {
  display: inline-flex;
  align-items: center;
}

/* --- STATS GRID (Estadísticas) --- */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 25px;
}

.stat-card {
  background: white;
  padding: 20px;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  border-left: 5px solid transparent;
}

.stat-card.total { border-color: #007bff; }
.stat-card.open { border-color: #2ecc71; }
.stat-card.progress { border-color: #f39c12; }
.stat-card.finished { border-color: #6c757d; }

.stat-icon {
  font-size: 1.5rem;
  float: right;
  opacity: 0.6;
}

.stat-label {
  font-size: 0.8rem;
  color: #777;
  text-transform: uppercase;
  font-weight: 600;
  margin: 0 0 5px 0;
}

.stat-value {
  font-size: 1.8rem;
  font-weight: 700;
  color: #333;
  margin: 0;
}

/* --- TABLA DE TORNEOS --- */
.table-card {
  background: white;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  overflow-x: auto;
}

.table-container {
  padding: 0 20px;
}

/* Estilos de Fila (Grid Layout) */
.table-row {
  display: grid;
  /* Proporciones: Torneo (2.5), Categoría (1), Modalidad (1), Estado (1), Participantes (0.8), Fechas (1.5), Acciones (0.8) */
  grid-template-columns: 2.5fr 1fr 1fr 1fr 0.8fr 1.5fr 0.8fr; 
  padding: 12px 0;
  align-items: center;
  border-bottom: 1px solid #f0f0f0;
}

.table-row.header {
  font-size: 0.7rem;
  font-weight: 700;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 15px 0 10px 0;
  border-bottom: 2px solid #f0f0f0;
}

.table-row.item {
  font-size: 0.85rem;
  color: #555;
}

.table-row.item:hover {
  background-color: #fafafa;
}

/* Columna Torneo (Nombre + Creador) */
.tournament-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tournament-icon {
  width: 35px;
  height: 35px;
  border-radius: 4px;
  object-fit: cover;
  background-color: #eee; /* Placeholder */
}

.tournament-name {
  font-weight: 600;
  color: #333;
  margin: 0;
  line-height: 1.2;
}

.tournament-creator {
  font-size: 0.75rem;
  color: #777;
  margin: 0;
}

/* Badges (Categoría, Modalidad) */
.badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: 600;
}

.badge .icon {
  font-size: 0.8rem;
  margin-right: 4px;
}

.badge-male { background-color: #e6f7ff; color: #007bff; }
.badge-female { background-color: #ffe6f7; color: #eb3b5a; }
.badge-modality { background-color: #f0f0f0; color: #555; }

/* Estado del Torneo */
.state-badge {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
}

.state-finished { background-color: #e0f7e9; color: #2ecc71; } /* Verde claro */
.state-draft { background-color: #f0f0f0; color: #6c757d; } /* Gris */
.state-open { background-color: #e6f7ff; color: #007bff; }
.state-in-progress { background-color: #fffde7; color: #f39c12; }

/* Fechas */
.dates-info p {
  margin: 0;
  line-height: 1.3;
  font-size: 0.75rem;
}

/* Acciones */
.actions-group {
  display: flex;
  gap: 5px;
  justify-content: center;
}

.btn-action {
  background: transparent;
  border: none;
  font-size: 1rem;
  cursor: pointer;
  padding: 5px;
  line-height: 1;
}

.btn-action:hover {
  opacity: 0.7;
}

/* --- PAGINACIÓN --- */
.pagination-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-top: 1px solid #eee;
}

.showing-text {
  font-size: 0.8rem;
  color: #777;
}

.pagination-controls {
  display: flex;
}

.page-btn {
  background: white;
  border: 1px solid #dee2e6;
  color: #007bff;
  padding: 6px 10px;
  font-size: 0.85rem;
  cursor: pointer;
  margin-left: -1px; 
}

.page-btn.active {
  background-color: #007bff;
  color: white;
  border-color: #007bff;
}

.page-btn:disabled {
  color: #ccc;
  cursor: not-allowed;
}

/* Responsive */
@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 900px) {
  .table-row {
    grid-template-columns: 1fr;
    gap: 5px;
    border-bottom: 2px solid #ddd;
    padding: 15px;
  }
  .table-row.header {
    display: none;
  }
  .actions-group {
    justify-content: flex-start;
  }
}

/* Toast Notification Styles */
.toast-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
}

.toast-notification {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-width: 300px;
  max-width: 500px;
  padding: 12px 16px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-size: 14px;
  line-height: 1.4;
  animation: slideIn 0.3s ease-out;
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

.toast-notification.info {
  background-color: #d1ecf1;
  color: #0c5460;
  border: 1px solid #bee5eb;
}

.toast-message {
  flex: 1;
  margin-right: 10px;
}

.toast-close {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.7;
  transition: opacity 0.2s;
}

.toast-close:hover {
  opacity: 1;
}

.toast-close svg {
  width: 16px;
  height: 16px;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
</style>
