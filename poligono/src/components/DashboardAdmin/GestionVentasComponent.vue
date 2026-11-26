<template>
  <div class="gestion-ventas-container">
    <EncabezadoAdmin />

    <div class="ventas-content">
      
      <header class="ventas-header">
        <h1>Gestión de Ventas</h1>
        <div class="action-buttons">
          <button class="btn btn-primary btn-nueva-venta" @click="nuevaVenta">
            <span class="icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span> Nueva Venta
          </button>
          <button class="btn btn-warning btn-saldos-pendientes" @click="saldosPendientes">
            <span class="icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span> Saldos Pendientes
          </button>
          <button class="btn btn-success btn-reportes" @click="reportes">
            <span class="icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="12" width="4" height="8" fill="currentColor"/><rect x="9" y="8" width="4" height="12" fill="currentColor"/><rect x="15" y="4" width="4" height="16" fill="currentColor"/></svg></span> Reportes
          </button>
        </div>
      </header>

      <div class="filter-card">
        <form @submit.prevent="aplicarFiltros" class="filter-form">
          <div class="filter-group">
            <label for="categoria">Categoría</label>
            <select id="categoria" v-model="filtros.categoria">
              <option>Todas las categorías</option>
              <option>Táctico</option>
              <option>Caza</option>
            </select>
          </div>

          <div class="filter-group">
            <label for="estadoPago">Estado de Pago</label>
            <select id="estadoPago" v-model="filtros.estadoPago">
              <option>Todos los estados</option>
               <option>Pendiente</option>
              <option>Parcial</option>
             <option>Pagado</option>
              
            </select>
          </div>

          <div class="filter-group">
            <label for="fechaDesde">Fecha Desde</label>
            <input type="text" id="fechaDesde" v-model="filtros.fechaDesde" placeholder="dd/mm/aaaa">
          </div>

          <div class="filter-group">
            <label for="fechaHasta">Fecha Hasta</label>
            <input type="text" id="fechaHasta" v-model="filtros.fechaHasta" placeholder="dd/mm/aaaa">
          </div>

          <div class="filter-group search-group">
            <label for="buscar">Buscar</label>
            <input type="text" id="buscar" v-model="filtros.busqueda" placeholder="Número de venta, cliente, p">
          </div>
          
          <div class="filter-actions">
            <button type="submit" class="btn btn-info btn-filtrar">
              <span class="icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/><path d="M21 21L16.65 16.65" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span> Filtrar
            </button>
            <button type="button" class="btn btn-light-secondary btn-limpiar" @click="limpiarFiltros">
              <span class="icon">X</span> Limpiar
            </button>
          </div>
        </form>
      </div>

      <div class="ventas-list-card">
        <table class="ventas-table">
          <thead>
            <tr>
              <th>NÚMERO DE VENTA</th>
              <th>CLIENTE</th>
              <th>PRODUCTO</th>
              <th>CATEGORÍA</th>
              <th>CANTIDAD</th>
              <th>TOTAL</th>
              <th>PAGADO</th>
              <th>PENDIENTE</th>
              <th>ESTADO</th>
              <th>FECHA</th>
              <th>ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colspan="11" class="no-data-row">
                No hay ventas registradas
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import EncabezadoAdmin from './EncabezadoAdmin.vue';

const router = useRouter();

// --- ESTADO REACTIVO DE FILTROS ---
const filtrosIniciales = {
  categoria: 'Todas las categorías',
  estadoPago: 'Todos los estados',
  fechaDesde: '',
  fechaHasta: '',
  busqueda: '',
};

const filtros = ref({ ...filtrosIniciales });

// --- MÉTODOS ---
const aplicarFiltros = () => {
  console.log('Aplicando filtros:', filtros.value);
};

const limpiarFiltros = () => {
  filtros.value = { ...filtrosIniciales };
  console.log('Filtros limpiados.');
};

// --- MÉTODOS DE BOTONES SUPERIORES (AHORA ESTÁN ENLAZADOS) ---
// Resuelve los errores 'nuevaVenta', 'saldosPendientes', y 'reportes' never used
const nuevaVenta = () => { 
    router.push('/nuevaVenta');
};

const saldosPendientes = () => {
    router.push('/ventas/saldos');
};

const reportes = () => { 

  router.push('/ventas/reportes');
 
};
</script>

<style scoped>

.gestion-ventas-container {
  min-height: 100vh;
  background-color: #f5f7fa; /* Fondo gris claro */
}

.ventas-content {
  padding: 20px 25px;
}

/* --- HEADER PRINCIPAL --- */
.ventas-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 0 20px 0; /* Espaciado con el filtro */
}

.ventas-header h1 {
  font-size: 1.5rem;
  font-weight: 500;
  color: #333;
  margin: 0;
}

.action-buttons {
  display: flex;
  gap: 10px;
}

.btn {
  padding: 10px 15px;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: background-color 0.2s;
}

/* Colores de botones */
.btn-primary {
  background-color: #007bff; /* Azul */
  color: #fff;
}
.btn-primary:hover { background-color: #0069d9; }

.btn-warning {
  background-color: #ffc107; /* Amarillo/Naranja */
  color: #212529;
}
.btn-warning:hover { background-color: #e0a800; }

.btn-success {
  background-color: #28a745; /* Verde */
  color: #fff;
}
.btn-success:hover { background-color: #1e7e34; }


.filter-card {
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.filter-form {
  display: flex;
  flex-wrap: wrap; 
  gap: 15px;
  align-items: flex-end; 
}

.filter-group {
  display: flex;
  flex-direction: column;
  min-width: 150px; 
  flex-grow: 1; 
}

.filter-group label {
  font-size: 0.85rem;
  color: #555;
  margin-bottom: 5px;
}

.filter-group input,
.filter-group select {
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 0.9rem;
}

/* El campo de búsqueda es más ancho */
.search-group {
    flex-grow: 2; 
    min-width: 250px;
}

/* --- Botones de Filtrar y Limpiar --- */
.filter-actions {
  display: flex;
  gap: 10px;
  align-self: flex-end; 
}

.btn-filtrar {
  background-color: #007bff; 
  color: #fff;
}

.btn-limpiar {
  background-color: #6c757d; 
  color: #fff;
}
.btn-limpiar:hover { background-color: #5a6268; }


/* ---------------------------------- */
/* CARD DE TABLA                      */
/* ---------------------------------- */
.ventas-list-card {
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.ventas-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.ventas-table th {
  padding: 10px 15px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #555;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 1px solid #e0e0e0;
}

.no-data-row {
  text-align: center;
  padding: 30px;
  font-size: 1rem;
  color: #888;
  text-transform: none;
}

/* Media Queries para Responsividad */
@media (max-width: 768px) {
  .ventas-content {
    padding: 15px 10px;
  }

  /* Header */
  .ventas-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
    padding: 0 0 15px 0;
  }

  .ventas-header h1 {
    font-size: 1.3rem;
  }

  .action-buttons {
    flex-wrap: wrap;
    gap: 8px;
    width: 100%;
  }

  .btn {
    padding: 8px 12px;
    font-size: 0.8rem;
    flex: 1 1 calc(50% - 4px);
    justify-content: center;
  }

  /* Filtros */
  .filter-card {
    padding: 15px;
  }

  .filter-form {
    flex-direction: column;
    gap: 10px;
    align-items: stretch;
  }

  .filter-group {
    min-width: auto;
    flex-grow: 0;
  }

  .search-group {
    flex-grow: 0;
    min-width: auto;
  }

  .filter-actions {
    flex-direction: column;
    gap: 8px;
    align-self: stretch;
  }

  .btn-filtrar,
  .btn-limpiar {
    width: 100%;
  }

  /* Tabla */
  .ventas-list-card {
    padding: 15px;
    overflow-x: auto;
  }

  .ventas-table {
    min-width: 800px; /* Asegura que la tabla no se comprima demasiado */
  }

  .ventas-table th,
  .ventas-table td {
    padding: 8px 10px;
    font-size: 0.75rem;
  }
}

@media (max-width: 480px) {
  .ventas-header h1 {
    font-size: 1.1rem;
  }

  .btn {
    flex: 1 1 100%;
    padding: 10px 12px;
  }

  .filter-card {
    padding: 10px;
  }

  .ventas-list-card {
    padding: 10px;
  }

  .ventas-table th,
  .ventas-table td {
    padding: 6px 8px;
    font-size: 0.7rem;
  }
}
</style>
