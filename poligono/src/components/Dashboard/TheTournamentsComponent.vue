<template>
  <div>
    <EncabezadoComponent />
  </div>
  <div class="mis-torneos-dashboard">
    
    <header class="dashboard-header">
      <h2>Mis Torneos</h2>
      <router-link class="btn-buscar" to="/torneos">
        <svg class="icon-search-white" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0017 10.5 6.5 6.5 0 1010.5 17c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zM10.5 16a5.5 5.5 0 110-11 5.5 5.5 0 010 11z"/>
        </svg>
        Buscar Torneos
      </router-link>
    </header>

    <section class="stats-summary-grid">
      
      <div class="stat-card participaciones-card">
        <div class="stat-content">
          <svg class="stat-icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
          <span class="stat-value">{{ stats.participaciones }}</span>
        </div>
        <span class="stat-label">Participaciones</span>
      </div>

      <div class="stat-card victorias-card">
        <div class="stat-content">
          <svg class="stat-icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z"/></svg>
          <span class="stat-value">{{ stats.victorias }}</span>
        </div>
        <span class="stat-label">Victorias</span>
      </div>

      <div class="stat-card activos-card">
        <div class="stat-content">
          <svg class="stat-icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="8"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>
          <span class="stat-value">{{ stats.activos }}</span>
        </div>
        <span class="stat-label">Activos</span>
      </div>
    </section>

    <section class="main-content-grid">
      
      <div class="content-card activos-card">
        <h3 class="card-title">
          <span class="icon-indicator green"></span>
          Torneos Activos
        </h3>
        <div class="empty-state">
          <svg class="empty-icon-play" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M10 16.5l6-4.5-6-4.5v9zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>
          <p class="empty-message">No tienes torneos activos</p>
          <p class="empty-suggestion">Explora torneos disponibles para inscribirte</p>
          <router-link class="btn-explorar" to="/torneos">
            <svg class="icon-search-blue" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0017 10.5 6.5 6.5 0 1010.5 17c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zM10.5 16a5.5 5.5 0 110-11 5.5 5.5 0 010 11z"/></svg>
            Explorar Torneos
          </router-link>
        </div>
      </div>
      
      <div class="content-card historial-card">
        <h3 class="card-title">
          <svg class="icon-history purple" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.31 2.69-6 6-6s6 2.69 6 6-2.69 6-6 6c-1.01 0-1.97-.25-2.8-.7l-1.4 1.41c1.37.87 3.06 1.35 4.2 1.35 4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 2v7l4.74 2.85.7-.47L13 12V5h-1z"/></svg>
          Historial
        </h3>
        <div class="empty-state">
          <svg class="empty-icon-clock" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.5 13H11V7h1.5v8z"/></svg>
          <p class="empty-message">No has participado en torneos</p>
          <p class="empty-suggestion">Cuando completes torneos aparecerán aquí</p>
        </div>
      </div>
      
    </section>

  </div>
</template>

<script>
import EncabezadoComponent from './EncabezadoComponent.vue';

export default {
  name: 'MisTorneos',
  components: {
    EncabezadoComponent
  },
  data() {
    return {
      stats: {
        participaciones: 0,
        victorias: 0,
        activos: 0,
      }
      // Aquí se añadirían arrays para torneos activos y completados si existieran datos
    };
  },
  methods: {
    // Si hubiera lógica para buscar o explorar, iría aquí
    buscarTorneos() {
      console.log('Navegando a la página de búsqueda de torneos...');
      // Implementar lógica de navegación aquí (e.g., this.$router.push('/torneos/explorar'))
    }
  }
};
</script>

<style scoped>
.mis-torneos-dashboard {
  font-family: 'Arial', sans-serif;
  background-color: #f4f7f6;
  min-height: 100vh;
  padding: 20px 40px;
  color: #333;
}

/* --- Header y Botón de Búsqueda --- */
.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.dashboard-header h2 {
  font-size: 2em;
  font-weight: bold;
  color: #333;
  margin: 0;
}

.btn-buscar {
  background-color: #007bff; /* Azul */
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1em;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background-color 0.2s;
   text-decoration: none;
}

.btn-buscar:hover {
  background-color: #0056b3;
}

.icon-search-white {
  width: 20px;
  height: 20px;
  fill: white;
}

/* --- Tarjetas de Resumen (Stats Summary) --- */
.stats-summary-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 columnas iguales */
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
    display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  height: 100px;
  position: relative;
  top: -80px; /* Mueve las cartas hacia arriba sin afectar el flujo */
}

.stat-content {
  display: flex;
  align-items: center;
  gap: 15px;
}

.stat-icon {
  width: 32px;
  height: 32px;
}

.stat-value {
  font-size: 2.2em;
  font-weight: bold;
  line-height: 1; /* Asegura que el número no tenga padding extra */
}

.stat-label {
  font-size: 1em;
  color: #666;
  font-weight: 500;
  margin-top: 5px; /* Separación del valor, reduced to move cards up */
}

.stat-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  height: 100px; /* Altura fija para uniformidad */
}

/* Estilos específicos de color para cada tarjeta de stat */
.participaciones-card {
  background: linear-gradient(to right, #f0f7ff, #e6f0ff); /* Azul claro */
}
.participaciones-card .stat-icon {
  color: #007bff;
}
.participaciones-card .stat-value {
  color: #007bff;
}

.victorias-card {
  background: linear-gradient(to right, #fffdf2, #fffbe0); /* Amarillo pálido */
}
.victorias-card .stat-icon {
  color: #ffc107;
}
.victorias-card .stat-value {
  color: #ffc107;
}

.activos-card {
  background: linear-gradient(to right, #f0fff2, #e0ffe6); /* Verde pálido */
}
.activos-card .stat-icon {
  color: #28a745;
}
.activos-card .stat-value {
  color: #28a745;
}


/* --- Secciones Principales (Torneos Activos / Historial) --- */
.main-content-grid {
   display: grid;
  grid-template-columns: 1fr 1fr; /* 2 columnas iguales */
  gap: 20px;
  position: relative; /* Para mover el contenedor sin dejar espacio vacío */
  margin-top: -240px; /* Ajusta el margen superior para mover todo el contenido hacia arriba */
  overflow: hidden; /* Elimina cualquier desbordamiento visual no deseado */
}

.content-card {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 20px;
  min-height: 350px; /* Altura mínima para el aspecto visual */
  display: flex;
  flex-direction: column;
}

.card-title {
  display: flex;
  align-items: center;
  font-size: 1.5em;
  font-weight: bold;
  margin-top: 0;
  margin-bottom: 20px;
  color: #444;
}

.icon-indicator {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 8px;
}

/* Estilos de título específicos */
.activos-card .card-title {
  color: #28a745; /* Verde para Activos */
}
.icon-indicator.green {
  background-color: #28a745;
}

.historial-card .card-title {
  color: #6f42c1; /* Púrpura para Historial */
}
.icon-history.purple {
  width: 28px;
  height: 28px;
  fill: #6f42c1;
  margin-right: 5px;
}


/* Estilos de Estado Vacío (Empty State) */
.empty-state {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  flex-grow: 1; /* Ocupa todo el espacio restante */
}

.empty-icon-play,
.empty-icon-clock {
  width: 60px;
  height: 60px;
  color: #ccc;
  margin-bottom: 20px;
}

/* Ajuste específico para el icono del reloj (Historial) para que se vea más como la imagen */
.empty-icon-clock {
    transform: scaleX(-1); /* Reflejo horizontal para que parezca una flecha circular hacia atrás/adelante */
}

.empty-message {
  font-size: 1.1em;
  font-weight: bold;
  color: #666;
  margin: 5px 0;
}

.empty-suggestion {
  font-size: 0.9em;
  color: #888;
  margin: 0 0 20px 0;
}

.btn-explorar {
  background-color: #007bff; /* Azul */
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1em;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background-color 0.2s;
   text-decoration: none;
}

.btn-explorar:hover {
  background-color: #0056b3;
}

.icon-search-blue {
  width: 20px;
  height: 20px;
  fill: white;
}

/* --- Media Queries (Responsividad) --- */
@media (max-width: 992px) {
  .stats-summary-grid {
    grid-template-columns: 1fr; /* Apilar en pantallas medianas/pequeñas */
  }
  
  .main-content-grid {
    grid-template-columns: 1fr; /* Apilar las secciones de contenido */
  }
}

@media (max-width: 768px) {
  .mis-torneos-dashboard {
    padding: 20px;
  }
  
  .dashboard-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
}
</style>