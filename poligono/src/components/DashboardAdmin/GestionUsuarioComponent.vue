<template>
  <div class="admin-layout">
    <div class="toast-container">
      <transition name="toast-fade">
        <div v-if="toastVisible" :class="['toast-notification', toastType]">
          <span v-html="toastMessage"></span>
          <button class="toast-close" @click="hideToast">×</button>
        </div>
      </transition>
    </div>

    <EncabezadoAdmin />

    <main class="main-content">
      
      <div class="page-header">
        <h1 class="page-title">Usuarios</h1>
        <router-link to="/crearUsuario" class="router-link-no-underline">
  <button class="btn btn-new-user">NUEVO USUARIO</button>
</router-link>
      </div>
      <div class="card-panel">
        
        <div class="stats-section">
          <div class="stat-card">
            <div class="stat-icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-blue">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-label">Total Usuarios</span>
              <span class="stat-value">{{ totalUsers }}</span>
            </div>
          </div>
        </div>

        <div class="filters-toolbar">
          <div class="filter-group search-group">
            <label>Buscar</label>
            <div class="input-icon-container">
              <input type="text" placeholder="Nombre o email..." v-model="filters.search" />
              <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
          </div>

          <div class="filter-group">
            <label>Filtrar por</label>
            <select v-model="filters.type">
              <option value="all">Todos los usuarios</option>
              <option value="afiliados">Afiliados</option>
              <option value="no-afiliados">No afiliados</option>
              <option value="suscripción-activa">Suscripción activa</option>
              <option value="próximos-a-expirar">Próximos a expirar</option>
              <option value="Expirados">Expirados</option>
            </select>
          </div>

          <div class="filter-group">
            <label>Filtrar por Club</label>
            <select v-model="filters.club">
              <option value="all">Todos los clubes</option>
            </select>
          </div>

          <div class="actions-group">
            <button class="btn btn-primary">Aplicar</button>
            <button class="btn btn-secondary">Limpiar</button>
            <button class="btn btn-excel">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="8" y1="13" x2="16" y2="13"></line>
                <line x1="8" y1="17" x2="16" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
              CSV exportar todos los {{ totalUsers }} usuarios
            </button>
          </div>
        </div>

        <div class="table-container">
          <table class="users-table">
            <thead>
              <tr>
                <th>USUARIO</th>
                <th>ROLES</th>
                <th>ESTADO SUSCRIPCIÓN</th>
                <th>FECHA REGISTRO</th>
                <th>ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in userList" :key="user.id">
                <td>
                  <div class="user-profile">
                    <div class="avatar">
                      <img v-if="user.avatarImg" :src="user.avatarImg" :alt="user.name" />
                      <span v-else class="initials">{{ user.initials }}</span>
                    </div>
                    <div class="user-details">
                      <div class="user-name">{{ user.name }}</div>
                      <div class="user-email">{{ user.email }}</div>
                      <div class="user-id">ID: {{ user.id }}</div>
                    </div>
                  </div>
                </td>

                <td>
                  <span class="badge-role">{{ user.role }}</span>
                </td>

                <td>
                  <div class="sub-status-container">
                    <svg class="status-dot" :class="user.subStatus" width="10" height="10" viewBox="0 0 10 10">
                      <circle cx="5" cy="5" r="4" fill="currentColor" />
                    </svg>

                    <div v-if="user.subStatus === 'inactive'" class="status-text inactive">
                      Sin fecha
                    </div>
                    <div v-else class="status-text active-detail">
                      <span class="days-left">{{ user.daysLeft }} días</span>
                      <span class="expiry-date">{{ user.expiryDate }}</span>
                    </div>
                  </div>
                </td>

                <td class="reg-date">
                  {{ user.registeredAt }}
                </td>

                <td>
                  <div class="action-links">
                  <router-link to="/detalleUsuario" class="link-blue">Ver</router-link>
                    <router-link to="/editarUsuario" class="link-blue">Editar</router-link>
                    <a href="#" class="link-red" @click.prevent="eliminarUsuario(user.id, user.name)">Eliminar</a>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="pagination-footer">
          <div class="pagination-info">
            Showing 11 to 10 of {{ totalUsers }} results
          </div>
          <div class="pagination-controls">
            <button class="page-btn prev">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <button class="page-btn">1</button>
            <button class="page-btn">2</button>
            <button class="page-btn">3</button>
            <button class="page-btn">4</button>
            <button class="page-btn">5</button>
            <button class="page-btn">6</button>
            <button class="page-btn">7</button>
            <button class="page-btn">8</button>
            <button class="page-btn">9</button>
            <button class="page-btn active">10</button>
            <span class="dots">...</span>
            <button class="page-btn">67</button>
            <button class="page-btn">68</button>
            <button class="page-btn next">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>
        </div>

      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue';
// Importación del componente de navegación
import EncabezadoAdmin from './EncabezadoAdmin.vue';

// Estado de filtros
const filters = ref({
  search: '',
  type: 'all',
  club: 'all'
});

const totalUsers = ref(672);

// Toast notification
const toastVisible = ref(false);
const toastMessage = ref('');
const toastType = ref('success');

// Mock Data idéntica a la imagen
const userList = ref([
  {
    id: '679',
    name: 'Francisca Fernanda Monsalve Duarte',
    email: 'franciscafernandamon...@gmail.com',
    initials: 'F',
    avatarImg: null,
    role: 'Usuario',
    subStatus: 'inactive', // 'active' | 'inactive'
    registeredAt: '12/11/2023 13:51'
  },
  {
    id: '678',
    name: 'julio rafael osorio correa',
    email: 'juliora097@gmail.com',
    initials: 'J',
    avatarImg: null,
    role: 'Usuario',
    subStatus: 'inactive',
    registeredAt: '12/11/2023 09:41'
  },
  {
    id: '677',
    name: 'Cliford David Miranda Márquez',
    email: 'cliforddavidmirandamarquez@gmail.com',
    initials: 'C',
    avatarImg: null,
    role: 'Usuario',
    subStatus: 'inactive',
    registeredAt: '11/11/2023 16:35'
  },
  {
    id: '676',
    name: 'Kevin Andrés Suarez Soto',
    email: 'kevinandres.s.s@gmail.com',
    initials: 'K',
    avatarImg: null,
    role: 'Usuario',
    subStatus: 'inactive',
    registeredAt: '14/10/2023 12:04'
  },
  {
    id: '675',
    name: 'steve tafaurie garcia tafaurie garcia',
    email: 'gimnasiolapropuesta@gmail.com',
    initials: 'S',
    avatarImg: null,
    role: 'Usuario',
    subStatus: 'inactive',
    registeredAt: '07/10/2023 16:05'
  },
  {
    id: '674',
    name: 'ABRAHAM ELIAS SARQUIS LUNA',
    email: 'sarquisleon8383@gmail.com',
    initials: null,
    avatarImg: 'https://i.pravatar.cc/150?u=674', // Placeholder de imagen
    role: 'Usuario',
    subStatus: 'active',
    daysLeft: 353,
    expiryDate: '07/10/2024',
    registeredAt: '07/10/2023 08:19'
  },
  {
    id: '673',
    name: 'INSTITUTO INTERNACIONAL DE SEGURIDAD INTEGRAL...',
    email: 'inisisltda@gmail.com',
    initials: 'I',
    avatarImg: null,
    role: 'Usuario',
    subStatus: 'inactive',
    registeredAt: '06/10/2023 10:08'
  },
  {
    id: '672',
    name: 'PABLO MESA HERNANDEZ',
    email: 'pablomesa1@gmail.com',
    initials: null,
    avatarImg: 'https://i.pravatar.cc/150?u=672',
    role: 'Usuario',
    subStatus: 'active',
    daysLeft: 35,
    expiryDate: '31/12/2023',
    registeredAt: '03/10/2023 15:55'
  },
  {
    id: '671',
    name: 'marlon calvo',
    email: 'omarloncalvo@gmail.com',
    initials: 'M',
    avatarImg: null,
    role: 'Usuario',
    subStatus: 'inactive',
    registeredAt: '03/10/2023 17:26'
  },
  {
    id: '670',
    name: 'kevin farid rodriguez avendaño',
    email: 'kavin707@outlook.com',
    initials: 'K',
    avatarImg: null,
    role: 'Usuario',
    subStatus: 'inactive',
    registeredAt: '26/09/2023 08:44'
  }
]);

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

// Eliminar usuario method
const eliminarUsuario = (userId, userName) => {
  // Aquí iría la lógica para eliminar el usuario de la API
  console.log('Eliminando usuario:', userId, userName);

  // Mostrar toast de éxito
  showToast(`Usuario "${userName}" eliminado exitosamente`, 'success');
};
</script>

<style scoped>
/* Reseteo básico y variables */
* {
  box-sizing: border-box;
}

.admin-layout {
  min-height: 100vh;
  background-color: #f4f6f9; /* Fondo gris muy claro de la página */
  display: flex;
  flex-direction: column;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.main-content {
  padding: 24px;
  flex: 1;
}

/* --- ESTILOS NUEVA SECCIÓN: Encabezado de Página --- */
.page-header {
  background-color: #ffffff;
  padding: 16px 24px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -24px -24px 24px -24px; /* Extiende la cabecera dentro del padding del main-content */
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.btn-new-user {
  background-color: #1f2937; /* Fondo negro/gris oscuro */
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-new-user:hover {
  background-color: #374151;
}
/* -------------------------------------------------- */


.card-panel {
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.04);
  padding: 24px;
}

/* --- Estadísticas --- */
.stats-section {
  margin-bottom: 24px;
}

.stat-card {
  display: inline-flex;
  align-items: center;
  background-color: #eff6ff; /* Fondo azul muy claro */
  padding: 16px 24px;
  border-radius: 8px;
  min-width: 220px;
}

.stat-icon-wrapper {
  background-color: #dbeafe; /* Azul claro del círculo */
  color: #3b82f6; /* Icono azul */
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 16px;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-label {
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 4px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #2563eb;
}

/* --- Filtros --- */
.filters-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-end; /* Alinear los inputs y botones abajo */
  margin-bottom: 24px;
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 24px;
}

.filter-group {
  display: flex;
  flex-direction: column;
}

.filter-group label {
  font-size: 13px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 6px;
}

/* Input y Selects */
.input-icon-container {
  position: relative;
}

.input-icon-container input,
select {
  height: 38px;
  padding: 0 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background-color: #fff;
  color: #374151;
  outline: none;
}

.input-icon-container input {
  padding-right: 30px; /* Espacio para la lupa */
  width: 240px;
}

.input-icon-container input:focus,
select:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
}

.search-icon {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}

select {
  min-width: 180px;
  cursor: pointer;
}

/* Botones de Filtro */
.actions-group {
  display: flex;
  gap: 10px;
  margin-left: auto; /* Empuja botones a la derecha si hay espacio */
}

@media (max-width: 1024px) {
  .actions-group { margin-left: 0; margin-top: 10px; }
}

.btn {
  height: 38px;
  padding: 0 16px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.2s;
}

.router-link-no-underline {
  text-decoration: none;
}

.btn-primary {
  background-color: #2563eb;
  color: white;
}
.btn-primary:hover { background-color: #1d4ed8; }

.btn-secondary {
  background-color: #e5e7eb;
  color: #374151;
}
.btn-secondary:hover { background-color: #d1d5db; }

.btn-excel {
  background-color: #10b981;
  color: white;
}
.btn-excel:hover { background-color: #059669; }

/* --- Tabla --- */
.table-container {
  overflow-x: auto;
}

.users-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 900px; /* Evitar que se rompa en pantallas pequeñas */
}

.users-table th {
  text-align: left;
  font-size: 11px;
  font-weight: 700;
  color: #6b7280;
  text-transform: uppercase;
  padding: 12px 8px;
  border-bottom: 1px solid #e5e7eb;
}

.users-table td {
  padding: 16px 8px;
  border-bottom: 1px solid #f3f4f6;
  vertical-align: top;
}

/* Detalles Usuario */
.user-profile {
  display: flex;
  gap: 12px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #e5e7eb;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  flex-shrink: 0;
}
.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.avatar .initials {
  font-size: 16px;
  font-weight: 600;
  color: #6b7280;
}

.user-details {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  color: #111827;
}

.user-email {
  font-size: 13px;
  color: #6b7280;
  margin-top: 2px;
}

.user-id {
  font-size: 12px;
  color: #9ca3af;
  margin-top: 2px;
}

/* Badges */
.badge-role {
  display: inline-block;
  background-color: #eff6ff;
  color: #3b82f6;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 999px;
}

/* Estado Suscripción */
.sub-status-container {
  display: flex;
  gap: 8px;
  align-items: flex-start;
}

.status-dot {
  margin-top: 5px;
  flex-shrink: 0;
}
.status-dot.inactive { color: #9ca3af; }
.status-dot.active { color: #10b981; }

.status-text.inactive {
  font-size: 13px;
  color: #374151;
  font-weight: 500;
}

.status-text.active-detail {
  display: flex;
  flex-direction: column;
}

.days-left {
  font-size: 13px;
  font-weight: 700;
  color: #10b981;
}

.expiry-date {
  font-size: 12px;
  color: #6b7280;
}

/* Fecha Registro */
.reg-date {
  font-size: 13px;
  color: #4b5563;
}

/* Links Acciones */
.action-links {
  display: flex;
  gap: 12px;
  font-size: 13px;
  font-weight: 500;
}

.link-blue {
  color: #3b82f6;
  text-decoration: none;
}
.link-blue:hover { text-decoration: underline; }

.link-red {
  color: #ef4444;
  text-decoration: none;
}
.link-red:hover { text-decoration: underline; }

/* --- Paginación --- */
.pagination-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
  color: #6b7280;
  font-size: 14px;
}

.pagination-controls {
  display: flex;
  gap: 4px;
  align-items: center;
}

.page-btn {
  width: 32px;
  height: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: white;
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  color: #374151;
  cursor: pointer;
  font-size: 13px;
}

.page-btn:hover {
  background-color: #f9fafb;
}

.page-btn.active {
  background-color: #eff6ff; /* Azul claro */
  color: #3b82f6;
  border-color: #bfdbfe;
  font-weight: 600;
}

.dots {
  padding: 0 4px;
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

/* Ajustes Responsive básicos */
@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  .filters-toolbar {
    flex-direction: column;
    align-items: stretch;
  }
  .input-icon-container input {
    width: 100%;
  }
  .actions-group {
    flex-direction: column;
  }
  .pagination-footer {
    flex-direction: column;
    gap: 16px;
    align-items: center;
  }
}
</style>