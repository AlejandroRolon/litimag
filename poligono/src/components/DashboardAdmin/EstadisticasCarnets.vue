<template>
  <div class="page-container">
    <EncabezadoAdmin />

    <div class="main-content">
      
      <div class="top-header">
        <h2>Estadísticas de Carnets</h2>
        <button class="btn-back" @click="goToCarnets">Volver a Carnets</button>
      </div>
      
      <div class="stats-grid-4">
        
        <div class="stat-card total-card">
          <div class="stat-icon blue"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>
          <div class="stat-details">
            <p class="stat-title">Total Usuarios</p>
            <p class="stat-value">{{ stats.totalUsers }}</p>
          </div>
        </div>

        <div class="stat-card affiliate-card">
          <div class="stat-icon green"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></div>
          <div class="stat-details">
            <p class="stat-title">Afiliados</p>
            <p class="stat-value">{{ stats.affiliated }}</p>
            <p class="stat-percent">{{ stats.affiliatedPercent }}%</p>
          </div>
        </div>

        <div class="stat-card non-affiliate-card">
          <div class="stat-icon yellow"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg></div>
          <div class="stat-details">
            <p class="stat-title">No Afiliados</p>
            <p class="stat-value">{{ stats.nonAffiliated }}</p>
            <p class="stat-percent">{{ stats.nonAffiliatedPercent }}%</p>
          </div>
        </div>

        <div class="stat-card expired-card">
          <div class="stat-icon red"><svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24" fill="currentColor" class="icon-lg" data-v-e2c4fe56=""><path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.72 6.97a.75.75 0 10-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 101.06 1.06L12 13.06l1.72 1.72a.75.75 0 101.06-1.06L13.06 12l1.72-1.72a.75.75 0 10-1.06-1.06L12 10.94l-1.72-1.72z" clip-rule="evenodd" data-v-e2c4fe56=""></path></svg></div>
          <div class="stat-details">
            <p class="stat-title">Expirados</p>
            <p class="stat-value">{{ stats.expired }}</p>
          </div>
        </div>
      </div>

      <div class="detail-grid-2">
        
        <div class="detail-card expire-soon-card">
          <h3 class="card-subtitle">Carnets por Expirar</h3>
          <p class="card-hint">Próximos 30 días</p>
          
          <div class="expire-count">
            <div class="count-icon orange">
              <svg data-v-e2c4fe56="" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="26" height="26" aria-label="Warning icon" role="img" style="color: rgb(180, 83, 9); vertical-align: middle; margin-right: 1px;"><path data-v-e2c4fe56="" fill-rule="evenodd" d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm.75 5a.75.75 0 10-1.5 0v5.25l4.5 2.7a.75.75 0 10.75-1.3l-3.75-2.25z" clip-rule="evenodd"></path></svg></div>
            <div class="count-details">
              <p class="count-value">{{ stats.expiringSoon }}</p>
              <p class="count-text">carnets expiran pronto</p>
            </div>
          </div>
          
          <a href="#" class="view-link" @click.prevent="viewExpiring">Ver carnets por expirar →</a>
        </div>

        <div class="detail-card summary-card">
          <h3 class="card-subtitle">Resumen por Estado</h3>

          <div class="progress-item">
            <p class="progress-label">Usuarios Afiliados</p>
            <div class="progress-bar-container">
              <div 
                class="progress-bar green-bar" 
                :style="{ width: stats.affiliatedPercent + '%' }"
              ></div>
            </div>
            <p class="progress-percent">{{ stats.affiliatedPercent }}%</p>
          </div>

          <div class="progress-item">
            <p class="progress-label">Usuarios No Afiliados</p>
            <div class="progress-bar-container">
              <div 
                class="progress-bar yellow-bar" 
                :style="{ width: stats.nonAffiliatedPercent + '%' }"
              ></div>
            </div>
            <p class="progress-percent">{{ stats.nonAffiliatedPercent }}%</p>
          </div>
        </div>
      </div>

      <div class="quick-actions-section">
        <h3 class="card-subtitle">Acciones Rápidas</h3>
        <div class="actions-grid-3">
          
          <div class="action-card action-green" @click="goToCarnets">
            <div class="action-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></div>
            <div class="action-text">
              <p class="action-title">Ver Afiliados</p>
              <p class="action-detail">{{ stats.affiliated }} usuarios</p>
            </div>
          </div>

          <div class="action-card action-yellow" @click="goToCarnets">
            <div class="action-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg></div>
            <div class="action-text">
              <p class="action-title">Ver No Afiliados</p>
              <p class="action-detail">{{ stats.nonAffiliated }} usuarios</p>
            </div>
          </div>

          <div class="action-card action-blue">
            <div class="action-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10,9 9,9 8,9"/></svg></div>
            <div class="action-text">
              <p class="action-title">Exportar Todo</p>
              <p class="action-detail">Descargar CSV</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
import EncabezadoAdmin from './EncabezadoAdmin.vue';

const router = useRouter();

// Datos simulados (mock data) para las estadísticas
const stats = reactive({
  totalUsers: 672,
  affiliated: 294,
  affiliatedPercent: 43.8,
  nonAffiliated: 378,
  nonAffiliatedPercent: 56.3,
  expired: 236,
  expiringSoon: 3,
});

// Métodos de navegación y acción
const goToCarnets = () => {
  router.push('/usuarios/carnets');
};

const viewExpiring = () => {
  // Lógica para filtrar o navegar a la lista de carnets próximos a expirar
  console.log('Mostrando carnets próximos a expirar...');
};

// En una aplicación real, las acciones rápidas (Ver Afiliados, etc.)
// también tendrían sus propias funciones para navegación o filtrado.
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

/* --- SECCIÓN TOP HEADER --- */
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

.btn-back {
  background-color: #6c757d; /* Gris para el botón de volver */
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
}

/* --- GRID DE TARJETAS DE RESUMEN (4 COLUMNAS) --- */
.stats-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 25px;
}

.stat-card {
  background: white;
  border-radius: 6px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  display: flex;
  align-items: center;
  gap: 15px;
}

.stat-icon {
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-details {
  line-height: 1.2;
}

.stat-title {
  font-size: 0.9rem;
  color: #777;
  margin-bottom: 5px;
}

.stat-value {
  font-size: 1.6rem;
  font-weight: 700;
  color: #333;
}

.stat-percent {
  font-size: 0.9rem;
  font-weight: 600;
  margin-top: 5px;
}

/* Colores específicos de las tarjetas */
.blue { color: #007bff; }
.green { color: #28a745; }
.yellow { color: #ffc107; }
.red { color: #dc3545; }

.affiliate-card .stat-percent { color: #28a745; }
.non-affiliate-card .stat-percent { color: #ffc107; }

/* --- GRID DE DETALLE (2 COLUMNAS) --- */
.detail-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 25px;
}

.detail-card {
  background: white;
  border-radius: 6px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.card-subtitle {
  font-size: 1.1rem;
  color: #333;
  font-weight: 600;
  margin-bottom: 5px;
}

.card-hint {
  font-size: 0.8rem;
  color: #999;
  margin-bottom: 15px;
}

/* Estilo Carnets por Expirar */
.expire-soon-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.expire-count {
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 15px 0 20px 0;
}

.count-icon {
  font-size: 2rem;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: #ffe8d4; /* Fondo naranja pálido */
  display: flex;
  align-items: center;
  justify-content: center;
}

.count-value {
  font-size: 2rem;
  font-weight: 700;
  color: #ff9800; /* Naranja */
}

.count-text {
  font-size: 0.9rem;
  color: #666;
}

.view-link {
  color: #ff9800; /* Naranja */
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 600;
  border-bottom: 1px solid transparent;
  width: fit-content;
  padding-bottom: 2px;
}

.view-link:hover {
  border-bottom-color: #ff9800;
}

/* Estilo Barras de Progreso */
.progress-item {
  margin-bottom: 15px;
}

.progress-item:last-child {
  margin-bottom: 0;
}

.progress-label {
  display: inline-block;
  font-size: 0.9rem;
  color: #333;
  width: 70%;
}

.progress-percent {
  float: right;
  font-size: 0.9rem;
  font-weight: 600;
  color: #666;
}

.progress-bar-container {
  height: 8px;
  background-color: #e9ecef;
  border-radius: 4px;
  margin-top: 5px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  border-radius: 4px;
}

.green-bar { background-color: #28a745; }
.yellow-bar { background-color: #ffc107; }

/* --- ACCIONES RÁPIDAS --- */
.quick-actions-section {
  padding-top: 5px;
}

.actions-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 15px;
}

.action-card {
  background: white;
  border-radius: 6px;
  padding: 15px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  display: flex;
  align-items: center;
  gap: 15px;
  border-left: 5px solid; /* Para el color de énfasis */
  cursor: pointer;
}

.action-green { border-left-color: #28a745; }
.action-green .action-icon { color: #28a745; }
.action-yellow { border-left-color: #ffc107; }
.action-yellow .action-icon { color: #ffc107; }
.action-blue { border-left-color: #007bff; }
.action-blue .action-icon { color: #007bff; }

.action-icon {
  font-size: 1.5rem;
  color: #6c757d;
}

.action-title {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
}

.action-detail {
  font-size: 0.85rem;
  color: #666;
}

/* Responsive */
@media (max-width: 1024px) {
  .stats-grid-4 {
    grid-template-columns: repeat(2, 1fr); /* 2 columnas en tablets */
  }
  .detail-grid-2 {
    grid-template-columns: 1fr; /* 1 columna en tablets */
  }
  .actions-grid-3 {
    grid-template-columns: 1fr; /* 1 columna en móviles */
  }
}

@media (max-width: 600px) {
  .stats-grid-4 {
    grid-template-columns: 1fr; /* 1 columna en móviles */
  }
  .main-content {
    padding: 20px;
  }
}
</style>