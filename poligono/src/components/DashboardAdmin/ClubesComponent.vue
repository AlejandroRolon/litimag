<template>
  <div class="gestion-clubes-page">
    <EncabezadoAdmin />

    <div class="gestion-clubes-container">
      <div class="page-header">
        <h1 class="page-title">Gestión de Clubes</h1>
         <router-link to="/crearClub" class="btn-nuevo-club" @click="crearNuevoClub">NUEVO CLUB</router-link>
      </div>

      <div class="stats-cards-grid">
        <div class="stat-card">
          <div class="stat-icon stat-icon-blue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 3v18h18" /><path d="M18.7 8l-1.3 2.6-3.4-3.4L10 16l-4-4" />
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-label">Total Clubes</p>
            <p class="stat-value">{{ totalClubes }}</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon stat-icon-green">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-label">Usuarios en Clubes</p>
            <p class="stat-value">{{ totalUsuarios }}</p>
            <p class="stat-sub-label">{{ (totalUsuarios / totalGeneralUsuarios * 100).toFixed(1) }}% del total</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon stat-icon-purple">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line>
            </svg>
          </div>
          <div class="stat-info">
            <p class="stat-label">Promedio por Club</p>
            <p class="stat-value">{{ promedioUsuariosPorClub }}</p>
            <p class="stat-sub-label">usuarios por club</p>
          </div>
        </div>
      </div>

      <div class="search-bar-card">
        <input type="text" v-model="searchTerm" placeholder="Buscar por nombre o descripción..." class="search-input" @keyup.enter="performSearch" />
        <button class="btn-primary" @click="performSearch">Buscar</button>
        <button class="btn-secondary" @click="clearSearch">Limpiar</button>
      </div>

      <div class="table-card">
        <table>
          <thead>
            <tr>
              <th>CLUB</th>
              <th>MIEMBROS</th>
              <th>FECHA CREACIÓN</th>
              <th>ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="filteredClubs.length === 0">
              <td colspan="4" class="no-results">No se encontraron clubes que coincidan con la búsqueda.</td>
            </tr>
            <tr v-for="club in filteredClubs" :key="club.id">
              <td>
                <span class="club-name">{{ club.nombre }}</span>
                <span v-if="club.importado" class="club-imported">Club importado desde CSV</span>
              </td>
              <td>
                <span class="member-count">{{ club.miembros }}</span>
                <span class="member-label">miembros</span>
              </td>
              <td>{{ club.fechaCreacion }}</td>
              <td>
                <router-link to="/verClub">
                <button class="action-btn action-view" @click="verClub">Ver</button>
              </router-link>
                <router-link to="/editarClub">
                <button class="action-btn action-edit" @click="editarClub">
                  Editar
                </button>
              </router-link>

              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import EncabezadoAdmin from './EncabezadoAdmin.vue'; // Asegúrate de que la ruta sea correcta

// --- Datos de Simulación ---
const allClubs = ref([
  { id: 1, nombre: 'CLUB DE TIRO A.N.L', miembros: 122, fechaCreacion: '05/06/2025', importado: true },
  { id: 2, nombre: 'CLUB SANTA MARTA', miembros: 53, fechaCreacion: '05/06/2025', importado: true },
  { id: 3, nombre: 'CLUB TAYRONA', miembros: 69, fechaCreacion: '05/06/2025', importado: true },
]);

const totalGeneralUsuarios = ref(1500); 

// --- Estados Reactivos ---
const searchTerm = ref('');

// --- Propiedades Computadas para las Stats Cards ---
const totalClubes = computed(() => allClubs.value.length);
const totalUsuarios = computed(() => allClubs.value.reduce((sum, club) => sum + club.miembros, 0));
const promedioUsuariosPorClub = computed(() => {
  if (totalClubes.value === 0) return 0;
  return Math.round(totalUsuarios.value / totalClubes.value);
});

// --- Lógica de Búsqueda y Filtrado ---
const filteredClubs = computed(() => {
  if (!searchTerm.value) {
    return allClubs.value;
  }
  const lowerCaseSearchTerm = searchTerm.value.toLowerCase();
  return allClubs.value.filter(club =>
    club.nombre.toLowerCase().includes(lowerCaseSearchTerm) ||
    (club.importado && 'club importado desde csv'.includes(lowerCaseSearchTerm))
  );
});

const performSearch = () => {
  console.log('Buscando:', searchTerm.value);
};

const clearSearch = () => {
  searchTerm.value = '';
  console.log('Búsqueda limpiada.');
};

// --- Métodos de Acción ---
const crearNuevoClub = () => {
 
};

const verClub = () => {
  
};

const editarClub = () => {
  
};

// --- Lifecycle Hook ---
onMounted(() => {
  console.log('Componente GestionClubes montado.');
});
</script>

<style scoped>
/* --- GENERAL --- */
.gestion-clubes-page {
    /* Fondo general */
    background-color: #f7f9fc;
    min-height: 100vh;
}

.gestion-clubes-container {
    padding: 20px;
    max-width: 1200px;
    margin: 0 auto;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* --- HEADER --- */
.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
    padding-left: 10px;
}

.page-title {
    font-size: 1.8rem;
    font-weight: 700;
    color: #333;
    margin: 0;
}

.btn-nuevo-club {
    padding: 10px 20px;
    background-color: #0f1938;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 600;
    transition: background-color 0.2s;
    text-decoration: none;
}

.btn-nuevo-club:hover {
    background-color: #14275e;
}

/* --- STATS CARDS Y COLORES CORREGIDOS --- */
.stats-cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
    margin-bottom: 30px;
}

.stat-card {
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
}

.stat-icon {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    margin-right: 15px;
}

.stat-icon svg {
    width: 24px;
    height: 24px;
}

/* 1. Tarjeta Azul (Total Clubes) */
.stat-icon-blue {
    background-color: #e6f0ff;
}
.stat-icon-blue svg {
    stroke: #4c7ef3; 
    fill: none;
}
.stat-card:first-child .stat-value {
    color: #4c7ef3; 
}


/* 2. Tarjeta Verde (Usuarios en Clubes) */
.stat-icon-green {
    background-color: #e6fff0;
}
.stat-icon-green svg {
    stroke: #28a745;
    fill: none;
}
.stat-card:nth-child(2) .stat-value {
    color: #28a745; 
}
.stat-sub-label {
    color: #999;
    font-size: 0.8rem;
    margin-top: 5px;
}


/* 3. Tarjeta Púrpura (Promedio por Club) */
.stat-icon-purple {
    background-color: #f0e6ff;
}
.stat-icon-purple svg {
    stroke: #6f42c1;
    fill: none;
}
.stat-card:last-child .stat-value {
    color: #6f42c1; 
}

/* --- BARRA DE BÚSQUEDA --- */
.search-bar-card {
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    display: flex;
    gap: 10px;
    margin-bottom: 30px;
    align-items: center;
}

.search-input {
    flex-grow: 1;
    padding: 10px 15px;
    border: 1px solid #ccc;
    border-radius: 5px;
    font-size: 1rem;
}

.btn-primary, .btn-secondary {
    padding: 10px 18px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 600;
    transition: background-color 0.2s;
}

/* Botón Buscar (Azul) */
.btn-primary {
    background-color: #4c7ef3;
    color: white;
}

.btn-primary:hover {
    background-color: rgb(18, 44, 114);
}

/* Botón Limpiar (Gris Claro) */
.btn-secondary {
    background-color: #e0e0e0;
    color: #333;
}

.btn-secondary:hover {
    background-color: #c7c7c7;
}

/* --- TABLA (DISTRIBUCIÓN CORREGIDA) --- */
.table-card {
    background-color: #fff;
    border-radius: 10px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    overflow-x: auto;
}

table {
    /* 1. Aseguramos el 100% del ancho del contenedor */
    width: 100%;
    border-collapse: collapse;
    text-align: left;
    /* 2. Forzamos el uso de los anchos de columna definidos */
    table-layout: fixed; 
}

th, td {
    padding: 12px 15px;
    border-bottom: 1px solid #eee;
}

th {
    background-color: #f7f9fc;
    color: #6c757d;
    font-size: 0.85rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    /* 3. Evita que el texto de encabezado rompa la línea y afecte el ancho */
    white-space: nowrap; 
}

/* 🎯 Distribución de Anchos de Columna (45% + 15% + 20% + 20% = 100%) */
th:nth-child(1) { width: 45%; } /* CLUB */
th:nth-child(2) { width: 15%; } /* MIEMBROS */
th:nth-child(3) { width: 20%; } /* FECHA CREACIÓN */
th:nth-child(4) { width: 20%; text-align: center; } /* ACCIONES (Centrado) */

td {
    color: #333;
    font-size: 0.95rem;
}

/* Centrar contenido de la columna de ACCIONES */
td:nth-child(4) { 
    text-align: center; 
}

.club-name {
    display: block;
    font-weight: 600;
    color: #333;
}

.club-imported {
    display: block;
    font-size: 0.8rem;
    color: #999;
    margin-top: 2px;
}

/* Miembros (Texto verde) */
.member-count {
    font-weight: 600;
    color: #28a745;
}

.member-label {
    font-size: 0.8rem;
    color: #999;
    margin-left: 4px;
}

/* Botones de Acción (Ver/Editar) */
.action-btn {
    /* 4. Ajuste de botones para que quepan en el 20% */
    padding: 6px 8px; 
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.85rem;
    font-weight: 500;
    transition: background-color 0.2s, color 0.2s;
    margin-right: 2px; /* Margen reducido */
    box-sizing: border-box; 
}

.action-view, .action-edit {
    background-color: transparent;
    color: #4c7ef3;
}

.action-view:hover, .action-edit:hover {
    background-color: rgba(76, 126, 243, 0.1);
}

/* --- Responsividad --- */
@media (max-width: 768px) {
    .page-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
    }
    .page-title {
        font-size: 1.5rem;
    }
    .stats-cards-grid {
        grid-template-columns: 1fr;
    }
    .search-bar-card {
        flex-direction: column;
        align-items: stretch;
    }
    .search-input {
        width: 100%;
    }
    .btn-primary, .btn-secondary {
        width: 100%;
    }
    /* El siguiente bloque revierte la tabla a diseño responsivo (modo tarjeta) */
    table, thead, tbody, th, td, tr {
        display: block;
    }
    thead tr {
        position: absolute;
        top: -9999px;
        left: -9999px;
    }
    tr {
        margin-bottom: 15px;
        border: 1px solid #eee;
        border-radius: 8px;
        overflow: hidden;
    }
    td {
        border: none;
        position: relative;
        padding-left: 50%;
        text-align: right;
    }
    td:before {
        position: absolute;
        left: 15px;
        width: 45%;
        padding-right: 10px;
        white-space: nowrap;
        content: attr(data-label);
        font-weight: 600;
        color: #6c757d;
        text-align: left;
    }
    td:nth-of-type(1):before { content: "CLUB"; }
    td:nth-of-type(2):before { content: "MIEMBROS"; }
    td:nth-of-type(3):before { content: "FECHA CREACIÓN"; }
    td:nth-of-type(4):before { content: "ACCIONES"; }
    .action-btn {
        display: inline-block;
        width: auto;
        margin-right: 10px;
        margin-bottom: 5px;
    }
    .no-results {
        text-align: center;
        padding: 20px 10px;
        font-size: 0.9rem;
    }
}
</style>