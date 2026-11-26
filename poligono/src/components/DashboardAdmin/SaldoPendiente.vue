<template>
  <div>
    <EncabezadoAdmin />

    <div class="context-bar">
      <div class="context-bar-content">
        <h2 class="context-bar-title">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-title">
            <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75H18a.75.75 0 000-1.5h-5.25V6z" clip-rule="evenodd" />
          </svg>
          Saldos Pendientes
        </h2>
      </div>
    </div>

    <div class="content-container">
      
      <div class="status-panel">
        
        <div v-if="estado === 'excelente'" class="status-content">
          
          <div class="check-icon-container">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="check-icon">
              <path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.882l-3.484 4.095L9.353 12.23a.75.75 0 00-1.008.874l1.83 2.502a.75.75 0 001.066.075l3.96-4.646z" clip-rule="evenodd" />
            </svg>
          </div>
          
          <h2 class="status-title">¡Excelente!</h2>
          <p class="status-message">No hay saldos pendientes por cobrar.</p>
          
        </div>
        
        <div v-else-if="estado === 'pendientes'" class="status-content">
            <h2 class="status-title error-title">¡Atención!</h2>
            <p class="status-message">Hay **{{ totalSaldos }}** saldos pendientes que requieren gestión.</p>
            <button class="btn-action-view" @click="verDetalles">Ver detalles de saldos</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import EncabezadoAdmin from './EncabezadoAdmin.vue';

export default {
  name: 'SaldosPendientes',
  components: {
    EncabezadoAdmin,
  },
  data() {
    return {
      // Puede ser 'excelente' (como en la imagen), 'pendientes', o 'cargando'
      estado: 'excelente', 
      totalSaldos: 3, 
    };
  },
  methods: {
    verDetalles() {
      console.log('Navegando a la tabla o listado de saldos pendientes...');
      // Implementar this.$router.push('/saldos/listado');
    },
    cargarEstadoDeSaldos() {
        // Simulación de carga de datos
        // Aquí se haría una llamada a la API para verificar si hay saldos pendientes.
        
        // Si la API retorna 0 saldos:
        this.estado = 'excelente';
        this.totalSaldos = 0;
        
        // Si la API retorna N saldos:
        // this.estado = 'pendientes';
        // this.totalSaldos = N;
    }
  },
  mounted() {
    this.cargarEstadoDeSaldos();
  }
};
</script>

<style scoped>
/* --- Estilos Generales y Barra de Contexto (Patrón de diseño) --- */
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
  padding: 20px 20px 40px;
  background-color: #f0f2f5;
  min-height: calc(100vh - 70px - 50px);
  display: flex;
  justify-content: center; /* Centrar el panel principal */
  align-items: flex-start; /* Alineación arriba para que no se pegue al fondo */
}

/* --- Panel de Estado (El elemento principal) --- */
.status-panel {
  max-width: 700px;
  width: 100%;
  background-color: white;
  padding: 50px 30px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  text-align: center;
  margin-top: 30px; /* Separación del título */
}

.status-content {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.check-icon-container {
    width: 80px;
    height: 80px;
    background-color: #4cd137; /* Verde vibrante */
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 20px;
}

.check-icon {
    width: 40px;
    height: 40px;
    color: white;
}

.status-title {
    font-size: 1.8rem;
    font-weight: 700;
    color: #4cd137; /* Verde para el título de éxito */
    margin: 0 0 10px;
}

.error-title {
    color: #dc3545; /* Rojo para estados de error/atención */
}

.status-message {
    font-size: 1.1rem;
    color: #6c757d;
    margin: 0 0 20px;
}

.btn-action-view {
    background-color: #007bff;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 600;
    transition: background-color 0.2s;
}

.btn-action-view:hover {
    background-color: #0056b3;
}
</style>