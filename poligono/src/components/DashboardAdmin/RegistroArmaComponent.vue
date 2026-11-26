<template>
  <div class="page-container">
    <div class="toast-container">
      <transition name="toast-fade">
        <div v-if="toastVisible" :class="['toast-notification', toastType]">
          <span v-html="toastMessage"></span>
          <button class="toast-close" @click="hideToast">×</button>
        </div>
      </transition>
    </div>

    <EncabezadoAdmin />

    <div class="main-content">
      
      <div class="top-header">
        <h2>Registro de Armas</h2>
        <span class="total-count">{{ totalWeapons }} armas registradas</span>
        <button class="btn-new-weapon" @click="addNewWeapon">
          + Nueva Arma
        </button>
      </div>

      <div class="filter-card">
        <div class="filter-grid">
          <div class="input-group search-input">
            <label>Buscar</label>
            <input 
              type="text" 
              placeholder="Tipo, serie, marca o usuario..." 
              v-model="filters.search"
            >
          </div>
          
          <div class="input-group select-input">
            <label>Tipo de Arma</label>
            <select v-model="filters.weaponType">
              <option value="Todos">Todos los tipos</option>
              <option value="PISTOLA">Pistola</option>
              <option value="REVOLVER">Revólver</option>
              <option value="ESCOPETA">Escopeta</option>
              <option value="TRAUMATICA">Traumática</option>
            </select>
          </div>
          
          <div class="input-group select-input">
            <label>Usuario</label>
            <select v-model="filters.user">
              <option value="Todos">Todos los usuarios</option>
              <option value="user1">Abraham Elias Salgue ...</option>
              </select>
          </div>
          
          <div class="input-group btn-container">
            <button class="btn-filter" @click="applyFilters">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg> Filtrar
            </button>
            <button class="btn-clear" @click="clearFilters">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg> Limpiar
            </button>
          </div>
        </div>
      </div>

      <div class="results-card">
        <div class="table-container">
          <div class="table-row header">
            <div class="col-user">USUARIO</div>
            <div class="col-type">TIPO DE ARMA</div>
            <div class="col-brand">MARCA</div>
            <div class="col-serial">NÚMERO DE SERIE</div>
            <div class="col-caliber">CALIBRE</div>
            <div class="col-date">REGISTRADO</div>
            <div class="col-actions">ACCIONES</div>
          </div>

          <div v-for="(weapon, index) in weapons" :key="index" class="table-row item">
            
            <div class="col-user user-info">
              <p class="user-name">{{ weapon.userName }}</p>
              <p class="user-email">{{ weapon.userEmail }}</p>
            </div>

            <div class="col-type">
              <span class="type-badge" :class="getWeaponTypeClass(weapon.type)">
                {{ weapon.type }}
              </span>
            </div>

            <div class="col-brand">{{ weapon.brand }}</div>

            <div class="col-serial">{{ weapon.serial }}</div>

            <div class="col-caliber">{{ weapon.caliber }}</div>
            
            <div class="col-date">{{ weapon.registeredDate }}</div>

            <div class="col-actions actions-group">
             <button class="btn-action btn-view" title="Ver" @click="$router.push('/detalleArma')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </button>

              <router-link to="/editarArma">
              <button class="btn-action btn-edit" title="Editar">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </button>
            </router-link>

              <button class="btn-action btn-delete" title="Eliminar" @click="deleteWeapon(index)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3,6 5,6 21,6"/><path d="m19,6v14a2,2 0 0,1-2,2H7a2,2 0 0,1-2-2V6m3,0V4a2,2 0 0,1,2-2h4a2,2 0 0,1,2,2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg></button>
            </div>
          </div>
        </div>

        <div class="pagination-container">
          <span class="showing-text">Showing 1 to 15 of {{ totalWeapons }} results</span>
          <div class="pagination-controls">
            <button class="page-btn prev">&lt;</button>
            <button class="page-btn active">1</button>
            <button class="page-btn">2</button>
            <button class="page-btn">3</button>
            <button class="page-btn">...</button>
            <button class="page-btn">22</button>
            <button class="page-btn">23</button>
            <button class="page-btn next">&gt;</button>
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

// Estado para filtros
const filters = reactive({
  search: '',
  weaponType: 'Todos',
  user: 'Todos'
});

// Toast notification
const toastVisible = ref(false);
const toastMessage = ref('');
const toastType = ref('success');

const totalWeapons = ref(344);

// Datos simulados (mock data) para replicar la tabla
const weapons = ref([
  { 
    userName: 'ABRAHAM ELIAS SALGUE LUNA', 
    userEmail: 'abrahm_e.s@gmail.com', 
    type: 'PISTOLA', 
    brand: 'Córdoba', 
    serial: '2ZE84W9Y', 
    caliber: '9mm', 
    registeredDate: '01/10/2026' 
  },
  { 
    userName: 'TITO MOJANO MALZA', 
    userEmail: 'tito.mojano@gmail.com', 
    type: 'PISTOLA', 
    brand: 'Córdoba', 
    serial: 'ZJK82MN1', 
    caliber: '9mm', 
    registeredDate: '12/06/2026' 
  },
  { 
    userName: 'CARLOS ALBERTO HERNANDEZ URIO', 
    userEmail: 'carloshernandez98@gmail.com', 
    type: 'PISTOLA TRAUMATICA', 
    brand: 'Move 1492', 
    serial: 'B22511-ZAE002187', 
    caliber: '9mm', 
    registeredDate: '22/08/2026' 
  },
  { 
    userName: 'MAIKOL ALBERTO VEGA V...', 
    userEmail: 'maikol.vega@gmail.com', 
    type: 'PISTOLA TRAUMATICA', 
    brand: 'GLOW HAWK', 
    serial: 'B22511-ZAE004790', 
    caliber: '9mm', 
    registeredDate: '28/08/2026' 
  },
  { 
    userName: 'MALKA IRINA DE LA HOZ PEREA', 
    userEmail: 'malka_irina@gmail.com', 
    type: 'PISTOLA TRAUMATICA', 
    brand: 'MGL Volga K', 
    serial: 'V221MSEYM03-ZAE0039V', 
    caliber: '9mm', 
    registeredDate: '28/02/2026' 
  },
  { 
    userName: 'CARLOS ANDRES MOLINA HERRE...', 
    userEmail: 'c.andresm@gmail.com', 
    type: 'PISTOLA', 
    brand: 'CZ', 
    serial: 'K571567', 
    caliber: '9mm', 
    registeredDate: '12/02/2026' 
  },
  { 
    userName: 'CARLOS ANDRES MOLINA HERRE...', 
    userEmail: 'c.andresm@gmail.com', 
    type: 'PISTOLA', 
    brand: 'GLOCK', 
    serial: 'ZAR672N', 
    caliber: '9mm', 
    registeredDate: '09/01/2026' 
  },
  { 
    userName: 'RONALD HARMAN CASTAÑEDA OLAYA', 
    userEmail: 'ronald901@gmail.com', 
    type: 'PISTOLA', 
    brand: 'JERICHO', 
    serial: 'G53T14VT', 
    caliber: '9mm', 
    registeredDate: '13/05/2026' 
  },
  { 
    userName: 'RONALD HARMAN CASTAÑEDA OLAYA', 
    userEmail: 'ronald901@gmail.com', 
    type: 'PISTOLA', 
    brand: 'GLOCK', 
    serial: 'AW587R8', 
    caliber: '9mm', 
    registeredDate: '01/01/2026' 
  },
  { 
    userName: 'SANTIAGO RONCANCIO', 
    userEmail: 's.roncancio@gmail.com', 
    type: 'REVOLVER', 
    brand: 'INDUMIL', 
    serial: 'JK 78493A', 
    caliber: '38', 
    registeredDate: '07/03/2026' 
  },
  { 
    userName: 'JAVIER GUILLERMO PEÑA RODRIGUEZ', 
    userEmail: 'javier.p@gmail.com', 
    type: 'ESCOPETA', 
    brand: 'MGL', 
    serial: 'V221MSEYM03-ZAE0ADAFDGA', 
    caliber: '12', 
    registeredDate: '01/01/2026' 
  },
  { 
    userName: 'ALFONSO IGNACIO ARGUELLO CAMPO', 
    userEmail: 'alfonso.a@gmail.com', 
    type: 'ESCOPETA', 
    brand: 'BENCHMARK', 
    serial: '9788A', 
    caliber: '22', 
    registeredDate: '19/06/2026' 
  },
]);

// Lógica de botones
const addNewWeapon = () => {
   router.push('/registroArmas');
};

const applyFilters = () => {
  console.log('Aplicando filtros:', filters);
  // Lógica para llamar a la API con los filtros
};

const clearFilters = () => {
  filters.search = '';
  filters.weaponType = 'Todos';
  filters.user = 'Todos';
  console.log('Filtros limpiados.');
  // Opcional: Recargar la lista de armas
};

const getWeaponTypeClass = (type) => {
  // Clase para dar color al badge según el tipo
  switch (type) {
    case 'PISTOLA':
      return 'badge-pistol';
    case 'REVOLVER':
      return 'badge-revolver';
    case 'ESCOPETA':
      return 'badge-shotgun';
    case 'TRAUMATICA':
      return 'badge-traumatic';
    default:
      return '';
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

// Delete weapon method
const deleteWeapon = (index) => {
  // Remove the weapon from the array
  weapons.value.splice(index, 1);
  // Update total count
  totalWeapons.value = weapons.value.length;
  // Show success toast
  showToast('Arma eliminada exitosamente', 'success');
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

/* Toast Notifications */
.toast-container {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
}

.toast-notification {
  min-width: 300px;
  max-width: 500px;
  padding: 12px 16px;
  margin-bottom: 10px;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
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

.toast-close {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  margin-left: 10px;
  color: inherit;
  opacity: 0.7;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toast-close:hover {
  opacity: 1;
}

/* Toast fade transition */
.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: all 0.3s ease;
}

.toast-fade-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-fade-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

.main-content {
  padding: 20px 40px;
  max-width: 1400px;
  margin: 0 auto;
}

/* --- TOP HEADER (Título y Botón) --- */
.top-header {
  display: flex;
  align-items: center;
  margin-bottom: 25px;
}

.top-header h2 {
  font-size: 1.5rem;
  color: #333;
  font-weight: 600;
  margin-right: 15px;
}

.total-count {
  font-size: 0.85rem;
  color: #777;
  font-weight: 500;
  flex-grow: 1; /* Empuja el botón al extremo derecho */
}

.btn-new-weapon {
  background-color: #3b5bdb; /* Azul similar al de la imagen */
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* --- CARD DE FILTROS --- */
.filter-card {
  background: white;
  padding: 20px;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  margin-bottom: 25px;
}

.filter-grid {
  display: grid;
  grid-template-columns: 2fr 1.5fr 1.5fr 1.2fr; /* 4 columnas de filtro + 1 para botones */
  gap: 15px;
  align-items: end; 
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
  height: 40px;
}

/* Contenedor de Botones de Filtro */
.btn-container {
  display: flex;
  gap: 5px;
  white-space: nowrap;
}

.btn-filter, .btn-clear {
  width: 100%;
  padding: 10px 12px;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  height: 40px;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.btn-filter {
  background-color: #4854e0; /* Azul índigo de la imagen */
  color: white;
}

.btn-clear {
  background-color: #f0f0f0;
  color: #555;
  border: 1px solid #ddd;
}

/* --- TABLA DE RESULTADOS --- */
.results-card {
  background: white;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.table-container {
  padding: 0 20px 0 20px;
}

/* Estilos de Fila (Grid Layout) */
.table-row {
  display: grid;
  /* Proporciones: Usuario (2.5), Tipo (1.5), Marca (1.2), Serie (1.2), Calibre (1), Fecha (1), Acciones (1) */
  grid-template-columns: 2.5fr 1.5fr 1.2fr 1.2fr 1fr 1fr 1fr; 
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

/* Columna Usuario */
.user-info {
  line-height: 1.3;
}

.user-name {
  font-weight: 600;
  color: #333;
}

.user-email {
  font-size: 0.75rem;
  color: #777;
}

/* Badge de Tipo de Arma */
.type-badge {
  display: inline-block;
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.badge-pistol { background-color: #e6f7ff; color: #108ee9; }
.badge-revolver { background-color: #fff7e6; color: #fa8c16; }
.badge-shotgun { background-color: #f9f0ff; color: #722ed1; }
.badge-traumatic { background-color: #f0f9eb; color: #52c41a; }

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

/* Responsive básico */
@media (max-width: 1200px) {
  .filter-grid {
    grid-template-columns: 1fr 1fr 1fr;
  }
}

@media (max-width: 900px) {
  .filter-grid {
    grid-template-columns: 1fr 1fr;
  }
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
</style>