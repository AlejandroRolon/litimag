<template>
  <div>
    <EncabezadoAdmin />

    <div class="context-bar">
      <div class="context-bar-content">
        <h2 class="context-bar-title">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-title">
            <path fill-rule="evenodd" d="M3 3.75a3 3 0 013-3h12a3 3 0 013 3v16.5a3 3 0 01-3 3H6a3 3 0 01-3-3V3.75zM16.5 7.5a.75.75 0 00-1.5 0V15a.75.75 0 001.5 0V7.5zM12 7.5a.75.75 0 00-1.5 0v9a.75.75 0 001.5 0V7.5zM7.5 7.5a.75.75 0 00-1.5 0v7.5a.75.75 0 001.5 0V7.5z" clip-rule="evenodd" />
          </svg>
          Reportes por Categoría
        </h2>
      </div>
    </div>

    <div class="content-container">

      <div class="report-panel filter-panel">
        <h3 class="panel-header">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-filter">
            <path fill-rule="evenodd" d="M3.792 2.983A5.98 5.98 0 016.75 2h10.5c.875 0 1.693.26 2.393.713A5.982 5.982 0 0121 7.25v10.5c0 .875-.26 1.693-.713 2.393A5.98 5.98 0 0117.25 22H6.75a5.98 5.98 0 01-4.93-2.713A5.982 5.982 0 013 16.75V7.25c0-.875.26-1.693.713-2.393zM15 13.5a1.5 1.5 0 00-3 0V15H9a.75.75 0 00-.75.75v1.5a.75.75 0 00.75.75h3v1.5a1.5 1.5 0 003 0v-1.5h3a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-3v-1.5z" clip-rule="evenodd" />
          </svg>
          Filtros de Reporte
        </h3>
        <form @submit.prevent="generarReporte" class="filter-form">
          <div class="form-group">
            <label for="fechaDesde">Fecha Desde</label>
            <input type="date" id="fechaDesde" v-model="filtros.fechaDesde" class="input-date" />
          </div>
          <div class="form-group">
            <label for="fechaHasta">Fecha Hasta</label>
            <input type="date" id="fechaHasta" v-model="filtros.fechaHasta" class="input-date" />
          </div>
          <div class="form-group">
            <label for="categoria">Categoría</label>
            <select id="categoria" v-model="filtros.categoria">
              <option value="Todas">Todas las categorías</option>
              <option value="Membresias">Membresías</option>
              <option value="Armas">Armas</option>
              <option value="Municiones">Municiones</option>
            </select>
          </div>
          <button type="submit" class="btn-generate">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="icon-sm">
              <path d="M6 3.75c0-.663.537-1.2 1.2-1.2h5.6c.663 0 1.2.537 1.2 1.2v.75a.75.75 0 01-1.5 0V4.5c0-.207-.168-.375-.375-.375H7.2c-.207 0-.375.168-.375.375v2.25H6V3.75zM11.25 10.5a.75.75 0 00-1.5 0V15a.75.75 0 001.5 0v-4.5z" />
              <path fill-rule="evenodd" d="M2 7.5a.75.75 0 01.75-.75h14.5a.75.75 0 01.75.75v8.75A2.75 2.75 0 0115.25 19H4.75A2.75 2.75 0 012 16.25V7.5zm11.77 4.09l-2.52 2.52a.75.75 0 01-1.06 0l-2.52-2.52a.75.75 0 011.06-1.06L10 12.44l2.05-2.05a.75.75 0 011.06 1.06z" clip-rule="evenodd" />
            </svg>
            Generar Reporte
          </button>
        </form>
      </div>

      <div class="report-panel">
        <h3 class="panel-header">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-header">
            <path d="M3 3v18h18"></path>
            <path d="M18.7 8l-1.3 2.6-3.4-3.4L10 16l-4-4"></path>
          </svg>
          Resumen General
        </h3>
        <div class="kpi-grid">
          <div class="kpi-card sales-kpi">
            <div class="kpi-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="kpi-svg"><path d="M2.25 2.25a.75.75 0 000 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 00-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 000-1.5H5.378A2.25 2.25 0 017.5 15h11.218a.75.75 0 00.674-.421 60.358 60.358 0 002.96-7.228.75.75 0 00-.525-.965A60.864 60.864 0 005.68 4.509l-.232-.867A1.875 1.875 0 003.636 2.25H2.25zM7.5 18a1.5 1.5 0 101.5 1.5A1.5 1.5 0 007.5 18zm12.75 0a1.5 1.5 0 101.5 1.5 1.5 1.5 0 00-1.5-1.5z"/></svg></div>
            <div class="kpi-content">
              <span class="kpi-title">Total Ventas</span>
              <span class="kpi-value">{{ resumen.totalVentas }}</span>
            </div>
          </div>
          <div class="kpi-card income-kpi">
            <div class="kpi-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="kpi-svg"><path d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v.816a3.836 3.836 0 00-1.72.756c-.712.566-1.112 1.35-1.112 2.178 0 .829.4 1.612 1.113 2.178.502.4 1.102.647 1.719.756v2.978a2.536 2.536 0 01-.921-.421l-.879-.66a.75.75 0 10-.858 1.278l.879.66c.533.4 1.169.645 1.821.74V18a.75.75 0 001.5 0v-.81a4.124 4.124 0 001.821-.749c.745-.559 1.179-1.344 1.179-2.191 0-.847-.434-1.632-1.179-2.191a4.124 4.124 0 00-1.821-.75V8.197c.646.084 1.28.31 1.822.666a.75.75 0 101.03-1.09 8.14 8.14 0 00-1.822-.667V6z"/></svg></div>
            <div class="kpi-content">
              <span class="kpi-title">Ingresos Totales</span>
              <span class="kpi-value">${{ resumen.ingresosTotales.toFixed(2) }}</span>
            </div>
          </div>
          <div class="kpi-card pending-kpi">
            <div class="kpi-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="kpi-svg"><path d="M6 2v6h.01L6 8.01 10 12l-4 4v.01H6V22h12v-5.99h-.01L18 16l-4-4 4-4v-.01H18V2H6zm10 14.5V20H8v-3.5l4-4 4 4zM8 4h8v3.5L12 11.5 8 7.5V4z"/></svg></div>
            <div class="kpi-content">
              <span class="kpi-title">Saldos Pendientes</span>
              <span class="kpi-value">${{ resumen.saldosPendientes.toFixed(2) }}</span>
            </div>
          </div>
          <div class="kpi-card category-kpi">
            <div class="kpi-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="kpi-svg"><circle cx="12" cy="12" r="10"/></svg></div>
            <div class="kpi-content">
              <span class="kpi-title">Categorías Activas</span>
              <span class="kpi-value">{{ resumen.categoriasActivas }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="report-panel sales-category-panel">
        <h3 class="panel-header">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-header">
            <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-2.001 9.75c0 .93.605 1.879 1.549 2.457A.75.75 0 0111.25 15v2.25H12v-2.25c.576-.088 1.1-.337 1.549-.705a3 3 0 00.912-1.488.75.75 0 00-1.393-.56c-.033.081-.137.26-.339.42-.428.341-1.074.453-1.48.42v-2.87c1.312-.416 2.25-1.558 2.25-2.89 0-1.572-1.36-2.752-3.126-3.085V3.75H12v2.25c-1.745.313-2.924 1.48-2.924 2.89 0 .848.396 1.63 1.054 2.11zM11.25 8.908c0-.324.152-.691.546-1.004.394-.313.91-.453 1.284-.42v2.795c-.328.026-.694-.094-.959-.304-.265-.21-.366-.468-.366-.656.03-.19.065-.285.065-.285z" clip-rule="evenodd" />
          </svg>
          Ventas por Categoría
        </h3>
        <div class="data-placeholder">
          <p>Tabla o Gráfico de Desglose de Ventas por Categoría</p>
          <p>Resultados del reporte irán aquí...</p>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
import EncabezadoAdmin from './EncabezadoAdmin.vue';

export default {
  name: 'ReportesCategoria',
  components: {
    EncabezadoAdmin,
  },
  data() {
    return {
      filtros: {
        fechaDesde: '2025-11-01', // Inicializado con fechas de ejemplo
        fechaHasta: '2025-11-30',
        categoria: 'Todas',
      },
      resumen: {
        totalVentas: 0,
        ingresosTotales: 0.00,
        saldosPendientes: 0.00,
        categoriasActivas: 0,
      },
    };
  },
  methods: {
    generarReporte() {
      console.log('Generando reporte con filtros:', this.filtros);
      // Aquí iría la llamada a la API para obtener los datos
      
      // Simulación de datos de resumen
      this.resumen = {
        totalVentas: 45,
        ingresosTotales: 12500.50,
        saldosPendientes: 350.00,
        categoriasActivas: 4,
      };
    },
  },
  mounted() {
    // Generar el reporte inicial al cargar el componente
    this.generarReporte();
  }
};
</script>

<style scoped>
/* --- Estilos de Layout y Contenedor (Reutilizados) --- */
.context-bar {
  background-color: #f8f9fa;
  border-bottom: 1px solid #dee2e6;
  padding: 15px 20px;
  width: 100%;
}

.context-bar-content {
  max-width: 1200px; 
  margin: 0 auto;
  display: flex;
  align-items: center;
}

.context-bar-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0;
  color: #343a40;
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-title {
    width: 22px;
    height: 22px;
    color: #495057;
}

.content-container {
  padding: 0 20px 40px;
  background-color: #ffffff;
  min-height: calc(100vh - 70px - 50px);
  max-width: 1200px;
  margin: 0 auto;
}

/* --- Estilos de Paneles de Reporte --- */
.report-panel {
  background-color: white;
  padding: 20px 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-top: 20px;
}

.panel-header {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin-top: 0;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-header, .icon-filter {
    width: 20px;
    height: 20px;
    color: #007bff;
}

/* --- Panel de Filtros --- */
.filter-form {
  display: flex;
  gap: 20px;
  align-items: flex-end; /* Alinea el botón con los inputs */
}

.form-group {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
}

.form-group label {
    font-weight: 600;
    font-size: 0.9rem;
    color: #555;
    margin-bottom: 5px;
}

.input-date,
select {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 0.9rem;
  min-width: 150px;
}

.btn-generate {
  background-color: #5d5dff; /* Azul Morado del diseño */
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  transition: background-color 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-generate:hover {
  background-color: #4f4fe0;
}

.icon-sm {
    width: 18px;
    height: 18px;
}


/* --- Resumen General (KPI Cards) --- */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.kpi-card {
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.kpi-title {
  font-size: 0.85rem;
  color: #6c757d;
  font-weight: 500;
}

.kpi-value {
  font-size: 1.8rem;
  font-weight: bold;
  margin-top: 5px;
}

/* Colores de las tarjetas */
.sales-kpi { background-color: #e6f3ff; border: 1px solid #cce5ff; color: #007bff; }
.income-kpi { background-color: #e9fbe6; border: 1px solid #d4edda; color: #28a745; }
.pending-kpi { background-color: #fff8e6; border: 1px solid #ffeeba; color: #ffc107; }
.category-kpi { background-color: #f7e6ff; border: 1px solid #e7cfff; color: #9c27b0; }

.kpi-icon {
    margin-bottom: 10px;
}
.kpi-svg {
    width: 1.5rem;
    height: 1.5rem;
}
.kpi-content {
    display: flex;
    flex-direction: column;
}


/* --- Sección de Ventas por Categoría --- */
.data-placeholder {
    padding: 50px 20px;
    text-align: center;
    color: #999;
    border: 1px dashed #ccc;
    border-radius: 4px;
}


/* --- Media Queries --- */
@media (max-width: 768px) {
  .filter-form {
    flex-direction: column;
    align-items: stretch;
  }
  .form-group {
    width: 100%;
  }
  .btn-generate {
    width: 100%;
    margin-top: 10px;
  }
}
</style>