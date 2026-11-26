<template>
  <div class="detalles-club-page">
    <div class="toast-container">
      <transition name="toast-fade">
        <div v-if="toastVisible" :class="['toast-notification', toastType]">
          <span v-html="toastMessage"></span>
          <button class="toast-close" @click="hideToast">×</button>
        </div>
      </transition>
    </div>

    <EncabezadoAdmin />

    <div class="detalles-club-container">
      <div class="page-header-actions">
        <h1 class="club-title">{{ clubData.nombre }}</h1>
        <div class="action-buttons-group">
          <router-link to="/editarClub" class=" btn-action btn-edit" @click="editarClub">EDITAR CLUB</router-link>
          <button class="btn-action btn-delete" @click="eliminarClub">ELIMINAR CLUB</button>
           <router-link to="/clubes" class=" btn-action btn-volver" @click="volver">VOLVER</router-link>
        </div>
      </div>

      <div class="info-stats-grid">
        <div class="info-card club-details">
          <h2>Información del Club</h2>
          <div class="detail-row">
            <span class="detail-label">Nombre</span>
            <span class="detail-value">{{ clubData.nombre }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Descripción</span>
            <span class="detail-value club-description">{{ clubData.descripcion }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Plantilla de Carnet</span>
            <div class="carnet-preview">
              <div class="image-placeholder">
                
              </div>
            </div>
          </div>
          <div class="detail-row">
            <span class="detail-label">Fecha de Creación</span>
            <span class="detail-value">{{ clubData.fechaCreacion }}</span>
          </div>
        </div>

        <div class="info-card stats-card">
          <h2>Estadísticas</h2>
          <div class="stat-item">
            <div class="stat-icon-wrap">
              <span class="stat-icon stat-total-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </span>
              <div class="stat-content">
                <p class="stat-label">Total Miembros</p>
                <p class="stat-value">{{ totalMiembros }}</p>
              </div>
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-icon-wrap">
              <span class="stat-icon stat-affiliated-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </span>
              <div class="stat-content">
                <p class="stat-label">Miembros Afiliados</p>
                <p class="stat-value">{{ clubData.stats.miembrosAfiliados }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="members-section">
        <h2 class="members-title">Miembros del Club ({{ totalMiembros }} total)</h2>

        <div class="members-toolbar">
          <div class="search-filter-group">
            <input type="text" v-model="searchQuery" placeholder="Buscar por nombre, email o documento..." class="search-input" />
            <select v-model="filterStatus" class="filter-select">
              <option value="Todos">Todos los estados</option>
              <option value="Afiliado">Afiliado</option>
              <option value="Pendiente">Pendiente</option>
            </select>
            <button class="btn-buscar">BUSCAR</button>
          </div>
          <button class="btn-agregar-usuario" @click="openModal">AGREGAR USUARIO</button>
        </div>

        <div class="members-table-card">
          <table>
            <thead>
              <tr>
                <th class="col-usuario">USUARIO</th>
                <th class="col-estado">ESTADO</th>
                <th class="col-fecha-ingreso">FECHA INGRESO</th>
                <th class="col-acciones">ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="member in miembrosFiltradosPaginados" :key="member.id">
                <td class="col-usuario">
                  <div class="user-info">
                    <img :src="member.avatar" alt="Avatar" class="user-avatar" />
                    <div>
                      <span class="user-name">{{ member.nombre }}</span>
                      <span class="user-email-id">{{ member.email }}</span>
                      <span class="user-email-id">ID: {{ member.id }}</span>
                    </div>
                  </div>
                </td>
                <td class="col-estado">
                  <span :class="['member-status', member.estado.toLowerCase()]">{{ member.estado }}</span>
                </td>
                <td class="col-fecha-ingreso">{{ member.fechaIngreso }}</td>
                <td class="col-acciones">
                   <router-link to="/detalleUsuario" class=" action-btn action-view">Ver</router-link>
                    <router-link to="/editarUsuario" class="action-btn action-edit">Editar</router-link>
                  
                  <button class="action-btn action-remove" @click="removeMember(member)">Remover</button>
                </td>
              </tr>
              <tr v-if="miembrosFiltradosPaginados.length === 0">
                <td colspan="4" class="no-results">No se encontraron miembros.</td>
              </tr>
            </tbody>
          </table>
          
          <div class="pagination">
            <span class="pagination-info">Mostrando {{ startRange }} to {{ endRange }} of {{ miembrosFiltrados.length }} results</span>
            <div class="page-numbers">
                <button v-for="page in totalPages" :key="page" 
                        :class="['page-btn', { 'active': page === currentPage }]" 
                        @click="goToPage(page)">
                    {{ page }}
                </button>
            </div>
          </div>
        </div>
      </div>
      
      <div class="modal-overlay" v-if="isModalVisible" @click.self="closeModal">
        <div class="modal-content">
          <div class="modal-header">
            <h3 class="modal-title">Agregar Usuario al Club</h3>
            <button class="btn-close" @click="closeModal">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <div class="modal-body">
            <h4 class="form-section-title">Buscar y Seleccionar Usuario</h4>
            
            <div class="search-input-group">
              <input 
                type="text" 
                v-model="modalSearchQuery" 
                placeholder="Buscar usuario por nombre, email o documento..." 
                class="search-select-input"
              />
              <span class="dropdown-icon">
                 <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                   <polyline points="6 9 12 15 18 9"></polyline>
                 </svg>
              </span>
            </div>
            
            <p class="input-hint">Busque por nombre, email o documento de identidad</p>
          </div>

          <div class="modal-footer">
            <button class="btn-cancelar" @click="closeModal">Cancelar</button>
            <button class="btn-agregar-usuario-modal" @click="handleUserAdded">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 5px;">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              Agregar Usuario
            </button>
          </div>
        </div>
      </div>

      <!-- Modal de Confirmación para Eliminar Club -->
      <div class="modal-overlay" v-if="isConfirmModalVisible" @click.self="closeConfirmModal">
        <div class="modal-content">
          <div class="modal-header">
            <h3 class="modal-title">Confirmar Eliminación</h3>
            <button class="btn-close" @click="closeConfirmModal">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <div class="modal-body">
            <p>¿Estás seguro de que deseas eliminar el club "<strong>{{ clubData.nombre }}</strong>"?</p>
            <p class="warning-text">Esta acción no se puede deshacer.</p>
          </div>

          <div class="modal-footer">
            <button class="btn-cancelar" @click="closeConfirmModal">Cancelar</button>
            <button class="btn-confirmar" @click="confirmEliminarClub">
              Confirmar Eliminación
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import EncabezadoAdmin from './EncabezadoAdmin.vue'; // Asegúrate de que la ruta sea correcta

const router = useRouter();

// --- Datos Simulados ---

const clubData = ref({
    nombre: 'CLUB DE TIRO A.N.L',
    descripcion: 'CLUB importado desde CSV',
    fechaCreacion: '05/06/2025 10:09',
    stats: {
        totalMiembros: 152,
        miembrosAfiliados: 122,
    },
});

const miembrosData = ref([
    { id: 137, nombre: 'ADRIAN ARTURO SOLANO INCASTRO', email: 'adriansolano@gmail.com', estado: 'Afiliado', fechaIngreso: '01/04/2025', avatar: 'https://i.pravatar.cc/150?img=1' },
    { id: 98, nombre: 'ALBERTO DE JESUS HERNANDEZ MORALES', email: 'albertohdz@gmail.com', estado: 'Afiliado', fechaIngreso: '01/04/2025', avatar: 'https://i.pravatar.cc/150?img=2' },
    { id: 100, nombre: 'ALBERTO JOSE OROZCO ALVAREZ SANTANDER', email: 'albertoalvarez@gmail.com', estado: 'Afiliado', fechaIngreso: '01/04/2025', avatar: 'https://i.pravatar.cc/150?img=3' },
    { id: 89, nombre: 'ALEXANDRA EMILIO RIVAS OSPINO', email: 'emilior@yahoo.com', estado: 'Afiliado', fechaIngreso: '01/04/2025', avatar: 'https://i.pravatar.cc/150?img=4' },
    { id: 56, nombre: 'ALEJANDRO DAVID GRANADOS GOMEZ', email: 'alejandrogg@hotmail.com', estado: 'Afiliado', fechaIngreso: '01/04/2025', avatar: 'https://i.pravatar.cc/150?img=5' },
    { id: 47, nombre: 'ALEXANDER ALBERTO LARA BARRAZA', email: 'alexandertl@hotmail.com', estado: 'Afiliado', fechaIngreso: '01/04/2025', avatar: 'https://i.pravatar.cc/150?img=6' },
    { id: 62, nombre: 'ALEXANDER DE JESUS CONSUEGRA VARGAS', email: 'alexanderjd@gmail.com', estado: 'Afiliado', fechaIngreso: '01/04/2025', avatar: 'https://i.pravatar.cc/150?img=7' },
    { id: 75, nombre: 'ALVARO ANDRES PELAEZ GOMEZ', email: 'alvaro_pelaez@hotmail.com', estado: 'Afiliado', fechaIngreso: '01/04/2025', avatar: 'https://i.pravatar.cc/150?img=8' },
    { id: 80, nombre: 'ANDRES FELIPE INFANTI ROMAN', email: 'andresir@hotmail.com', estado: 'Afiliado', fechaIngreso: '01/04/2025', avatar: 'https://i.pravatar.cc/150?img=9' },
    { id: 99, nombre: 'ANDY MICHELL GONZALEZ MONTENEGRO', email: 'andygonzalez@hotmail.com', estado: 'Afiliado', fechaIngreso: '01/04/2025', avatar: 'https://i.pravatar.cc/150?img=10' },
    { id: 101, nombre: 'PENDIENTE DE PAGO UNO', email: 'pendiente1@mail.com', estado: 'Pendiente', fechaIngreso: '10/05/2025', avatar: 'https://i.pravatar.cc/150?img=11' },
    { id: 102, nombre: 'PENDIENTE DE PAGO DOS', email: 'pendiente2@mail.com', estado: 'Pendiente', fechaIngreso: '10/05/2025', avatar: 'https://i.pravatar.cc/150?img=12' },
    ...Array(140).fill().map((_, i) => ({
        id: 200 + i,
        nombre: `Miembro ${200 + i}`,
        email: `miembro${200 + i}@club.com`,
        estado: (i % 5 === 0) ? 'Pendiente' : 'Afiliado',
        fechaIngreso: `01/04/2025`,
        avatar: `https://i.pravatar.cc/150?img=${i + 13}`
    }))
]);

// --- Variables de Búsqueda y Paginación ---
const searchQuery = ref('');
const filterStatus = ref('Todos');
const currentPage = ref(1);
const itemsPerPage = 10;

// --- Variables del Modal ---
const isModalVisible = ref(false);
const modalSearchQuery = ref(''); // Nueva variable para la búsqueda dentro del modal

// --- Variables del Modal de Confirmación ---
const isConfirmModalVisible = ref(false);

// --- Toast Notification ---
const toastVisible = ref(false);
const toastMessage = ref('');
const toastType = ref('success'); // 'success', 'error', 'warning'

// --- Funciones de Filtrado y Paginación ---

const totalMiembros = computed(() => miembrosData.value.length);

const miembrosFiltrados = computed(() => {
    let miembros = miembrosData.value;

    // 1. Filtrar por Estado
    if (filterStatus.value !== 'Todos') {
        miembros = miembros.filter(m => m.estado === filterStatus.value);
    }

    // 2. Filtrar por Búsqueda (en la tabla principal)
    if (searchQuery.value.trim()) {
        const query = searchQuery.value.trim().toLowerCase();
        miembros = miembros.filter(m =>
            m.nombre.toLowerCase().includes(query) ||
            m.email.toLowerCase().includes(query) ||
            String(m.id).includes(query)
        );
    }

    return miembros;
});

const totalPages = computed(() => {
    return Math.ceil(miembrosFiltrados.value.length / itemsPerPage);
});

const miembrosFiltradosPaginados = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return miembrosFiltrados.value.slice(start, end);
});

const startRange = computed(() => {
    if (miembrosFiltrados.value.length === 0) return 0;
    return (currentPage.value - 1) * itemsPerPage + 1;
});

const endRange = computed(() => {
    const end = currentPage.value * itemsPerPage;
    return Math.min(end, miembrosFiltrados.value.length);
});

const goToPage = (page) => {
    if (page >= 1 && page <= totalPages.value) {
        currentPage.value = page;
    }
};

// --- Métodos de Acción del Club ---

const volver = () => {
   
};

const editarClub = () => {
    
};

const eliminarClub = () => {
    isConfirmModalVisible.value = true;
};

// --- Métodos del Modal ---

const openModal = () => {
    isModalVisible.value = true;
};

const closeModal = () => {
    isModalVisible.value = false;
    modalSearchQuery.value = ''; // Limpiar la búsqueda del modal al cerrar
};

const handleUserAdded = () => {
    const query = modalSearchQuery.value.trim();
    if (query.length < 4) {
        showToast('Por favor, ingrese un término de búsqueda válido (mínimo 4 caracteres) para buscar un usuario.', 'warning');
        return;
    }

    // Lógica para manejar la acción después de agregar el usuario (Simulación)
    console.log(`Usuario encontrado con query "${query}" agregado al club. (Simulación)`);
    showToast(`Usuario asociado a "${query}" agregado al club con éxito. (Simulación)`, 'success');
    closeModal();
};

// --- Métodos del Modal de Confirmación ---

const closeConfirmModal = () => {
    isConfirmModalVisible.value = false;
};

const confirmEliminarClub = () => {
    showToast('Club eliminado. Navegando a la Gestión de Clubes.', 'success');
    closeConfirmModal();
    router.push('/clubes');
};

// --- Método para Remover Miembro ---

const removeMember = (member) => {
    showToast(`Miembro "${member.nombre}" removido del club. (Simulación)`, 'error');
};

// --- Toast Methods ---
const showToast = (message, type = 'success') => {
    toastMessage.value = message;
    toastType.value = type;
    toastVisible.value = true;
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
.detalles-club-page {
    background-color: #f7f9fc;
    min-height: 100vh;
}

.detalles-club-container {
    padding: 20px;
    max-width: 1200px;
    margin: 0 auto;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* --- HEADER AND ACTIONS --- */
.page-header-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
    border-bottom: 1px solid #ddd;
    padding-bottom: 15px;
}

.club-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #333;
    margin: 0;
}

.action-buttons-group {
    display: flex;
    gap: 10px;
}

.btn-action {
    padding: 8px 16px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 0.85rem;
    font-weight: 600;
    transition: background-color 0.2s;
}

.btn-edit { background-color: #4c7ef3; color: white;     text-decoration: none; }
.btn-edit:hover { background-color: rgb(18, 44, 114); }

.btn-delete { background-color: #dc3545; color: white; }
.btn-delete:hover { background-color: #c82333; }

.btn-volver { background-color: #6c757d; color: white;    text-decoration: none;  }
.btn-volver:hover { background-color: #5a6268; }

/* --- INFO & STATS GRID --- */
.info-stats-grid {
    display: grid;
    grid-template-columns: 2fr 1fr; /* 2/3 para info, 1/3 para stats */
    gap: 20px;
    margin-bottom: 30px;
}

.info-card {
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.info-card h2 {
    font-size: 1.1rem;
    font-weight: 600;
    color: #333;
    margin-top: 0;
    margin-bottom: 20px;
    border-bottom: 1px solid #eee;
    padding-bottom: 10px;
}

.club-details .detail-row {
    margin-bottom: 15px;
}

.detail-label {
    display: block;
    font-size: 0.9rem;
    color: #6c757d;
    font-weight: 500;
    margin-bottom: 4px;
}

.detail-value {
    font-size: 1rem;
    color: #333;
    font-weight: 400;
}

.club-description {
    white-space: pre-wrap;
}

.carnet-preview {
    margin-top: 5px;
}

.image-placeholder {
    width: 120px;
    height: 80px;
    background-color: #eee;
    border: 2px solid #ccc;
    border-radius: 4px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 0.7rem;
    color: #888;
}

/* --- STATS CARD STYLES --- */
.stats-card h2 {
    margin-bottom: 15px;
}

.stat-item {
    padding: 15px 0;
    border-bottom: 1px solid #eee;
}
.stat-item:last-child {
    border-bottom: none;
}

.stat-icon-wrap {
    display: flex;
    align-items: center;
}

.stat-icon {
    /* Contenedor del SVG */
    display: flex;
    justify-content: center;
    align-items: center;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    margin-right: 15px;
}

.stat-icon svg {
    /* Estilo del SVG en sí */
    width: 24px;
    height: 24px;
    fill: none;
}

.stat-total-icon {
    background-color: #e6f0ff;
}
.stat-total-icon svg {
    stroke: #4c7ef3;
}

.stat-affiliated-icon {
    background-color: #e6fff0;
}
.stat-affiliated-icon svg {
    stroke: #28a745;
}

.stat-content {
    line-height: 1.2;
}

.stat-label {
    margin: 0;
    font-size: 0.9rem;
    color: #6c757d;
}

.stat-value {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 700;
    color: #333;
}


/* --- MEMBERS SECTION --- */
.members-section {
    padding: 20px;
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.members-title {
    font-size: 1.2rem;
    font-weight: 600;
    color: #333;
    margin-top: 0;
    margin-bottom: 20px;
}

.members-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    gap: 15px;
}

.search-filter-group {
    display: flex;
    gap: 10px;
    flex-grow: 1;
}

.search-input {
    flex-grow: 1;
    padding: 8px 12px;
    border: 1px solid #ccc;
    border-radius: 5px;
}

.filter-select {
    padding: 8px 12px;
    border: 1px solid #ccc;
    border-radius: 5px;
    background-color: white;
}

.btn-buscar {
    padding: 8px 15px;
    background-color: #4c7ef3;
    color: white;
    border: none;
    border-radius: 5px;
    font-weight: 600;
    cursor: pointer;
}

.btn-agregar-usuario {
    padding: 8px 15px;
    background-color: #28a745; /* Verde para agregar */
    color: white;
    border: none;
    border-radius: 5px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
}

/* --- MEMBERS TABLE --- */
.members-table-card {
    overflow-x: auto;
}

table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
    table-layout: fixed;
}

th, td {
    padding: 12px 10px;
    border-bottom: 1px solid #eee;
}

th {
    background-color: #f7f9fc;
    color: #6c757d;
    font-size: 0.85rem;
    font-weight: 600;
    text-transform: uppercase;
    white-space: nowrap;
}

/* Distribución de Anchos (Simulación) */
.col-usuario { width: 45%; }
.col-estado { width: 15%; }
.col-fecha-ingreso { width: 20%; }
.col-acciones { width: 20%; text-align: center; }

.user-info {
    display: flex;
    align-items: center;
    gap: 10px;
}

.user-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    object-fit: cover;
}

.user-info > div {
    display: flex;
    flex-direction: column;
}

.user-name {
    font-weight: 600;
    color: #333;
    font-size: 0.95rem;
}

.user-email-id {
    font-size: 0.8rem;
    color: #777;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
}

.member-status {
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 600;
    white-space: nowrap;
}

.afiliado {
    background-color: #e6fff0;
    color: #28a745;
}

.pendiente {
    background-color: #fff3e0;
    color: #ffc107;
}

.action-btn {
    padding: 4px 8px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.9rem;
    font-weight: 500;
    margin-right: 5px;
    text-decoration: none; 
}

.action-view, .action-edit { background-color: transparent; color: #4c7ef3; }
.action-remove { background-color: transparent; color: #dc3545; }

.action-view:hover, .action-edit:hover { background-color: rgba(76, 126, 243, 0.1); }
.action-remove:hover { background-color: rgba(220, 53, 69, 0.1); }

/* --- PAGINATION --- */
.pagination {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 15px;
    margin-top: 15px;
    border-top: 1px solid #eee;
}

.pagination-info {
    font-size: 0.9rem;
    color: #6c757d;
}

.page-numbers {
    display: flex;
    gap: 5px;
}

.page-btn {
    padding: 6px 12px;
    border: 1px solid #ccc;
    background-color: white;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.9rem;
}

.page-btn.active {
    background-color: #4c7ef3;
    color: white;
    border-color: #4c7ef3;
    font-weight: 600;
}

/* --- TOAST NOTIFICATIONS --- */
.toast-container {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 10000;
}

.toast-notification {
    padding: 12px 16px;
    border-radius: 8px;
    color: white;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    max-width: 300px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    animation: slideIn 0.3s ease-out;
}

.toast-notification.success {
    background-color: #28a745;
}

.toast-notification.error {
    background-color: #dc3545;
}

.toast-notification.warning {
    background-color: #ffc107;
    color: #333;
}

.toast-close {
    background: none;
    border: none;
    color: inherit;
    font-size: 18px;
    cursor: pointer;
    margin-left: 10px;
}

.toast-fade-enter-active, .toast-fade-leave-active {
    transition: opacity 0.5s;
}

.toast-fade-enter-from, .toast-fade-leave-to {
    opacity: 0;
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

/* --- RESPONSIVE ADJUSTMENTS --- */
@media (max-width: 992px) {
    .info-stats-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .detalles-club-container {
        padding: 10px;
    }
    
    .page-header-actions {
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
    }
    
    .action-buttons-group {
        width: 100%;
        justify-content: space-between;
    }

    .members-toolbar {
        flex-direction: column;
        align-items: stretch;
    }

    .search-filter-group {
        width: 100%;
    }

    .btn-agregar-usuario {
        width: 100%;
    }
}

/* ============================ */
/* --- ESTILOS DEL MODAL NATIVO --- */
/* ============================ */

/* --- MODAL OVERLAY --- */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

/* --- MODAL CONTENT BOX --- */
.modal-content {
  background: white;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
}

/* --- HEADER --- */
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
}

.modal-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.btn-close {
  background: none;
  border: none;
  cursor: pointer;
  color: #888;
  padding: 5px;
  transition: color 0.2s;
}

.btn-close:hover {
  color: #333;
}

/* --- BODY --- */
.modal-body {
  padding: 20px;
}

.form-section-title {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  margin-top: 0;
  margin-bottom: 10px;
}

/* Input de Búsqueda con Dropdown Icon */
.search-input-group {
    position: relative;
    margin-bottom: 5px;
}

.search-select-input {
    width: 100%;
    padding: 10px 35px 10px 15px;
    border: 1px solid #ccc;
    border-radius: 5px;
    font-size: 1rem;
    box-sizing: border-box;
}

.dropdown-icon {
    position: absolute;
    top: 50%;
    right: 10px;
    transform: translateY(-50%);
    color: #888;
    pointer-events: none;
}

.input-hint {
  font-size: 0.85rem;
  color: #6c757d;
  margin-top: 5px;
}

/* --- FOOTER --- */
.modal-footer {
  display: flex;
  justify-content: flex-end;
  padding: 15px 20px;
  border-top: 1px solid #eee;
  gap: 10px;
}

.btn-cancelar, .btn-agregar-usuario-modal {
  padding: 10px 15px;
  border-radius: 5px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn-cancelar {
  background-color: #e0e0e0;
  color: #333;
  border: 1px solid #ccc;
}

.btn-cancelar:hover {
  opacity: 0.8;
}

.btn-agregar-usuario-modal {
  background-color: #28a745;
  color: white;
  border: none;
  display: flex;
  align-items: center;
}

.btn-agregar-usuario-modal:hover {
  opacity: 0.9;
}

.warning-text {
  color: #dc3545;
  font-size: 0.9rem;
  margin-top: 10px;
}

.btn-confirmar {
  background-color: #dc3545;
  color: white;
  padding: 10px 5px;
  border: none;
  font-weight: 600;
  border-radius: 5px;
}

.btn-confirmar:hover {
  opacity: 0.9;
}
</style>