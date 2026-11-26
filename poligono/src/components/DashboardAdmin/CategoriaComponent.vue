<template>
  <div>
    <EncabezadoAdmin />

    <div class="context-bar">
      <div class="context-bar-content">
        <h2 class="context-bar-title">Gestión de Categorías</h2>
        <button class="btn-nueva-categoria" @click="crearNuevaCategoria">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="icon-plus">
            <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
          </svg>
          Nueva Categoría
        </button>
      </div>
    </div>

    <div class="content-container">
      <div class="panel-categorias">
        <div class="table-header">
          <div class="header-item">COLOR</div>
          <div class="header-item">NOMBRE</div>
          <div class="header-item">DESCRIPCIÓN</div>
          <div class="header-item">PRODUCTOS</div>
          <div class="header-item">ESTADO</div>
          <div class="header-item">ACCIONES</div>
        </div>

        <div class="empty-state">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="empty-icon">
            <path fill-rule="evenodd" d="M11.455 3.843a.75.75 0 01.17.8l-1.666 4.332A.75.75 0 019 9.957h-1.55a.75.75 0 01-.65-.407l-1.666-4.332a.75.75 0 01.17-.8c.24-.31.62-.31.86 0L7.5 5.5l1.39-1.817a.75.75 0 01.86 0l1.39 1.817 1.39-1.817a.75.75 0 01.86 0L15 5.5l1.39-1.817c.24-.31.62-.31.86 0a.75.75 0 01.17.8l-1.666 4.332a.75.75 0 01-.65.407H15a.75.75 0 01-.17-.8l-1.666-4.332a.75.75 0 01.17-.8c.24-.31.62-.31.86 0L15 5.5l1.39-1.817a.75.75 0 01.86 0l1.39 1.817 1.39-1.817a.75.75 0 01.86 0L21 5.5l1.39-1.817c.24-.31.62-.31.86 0a.75.75 0 01.17.8l-1.666 4.332A.75.75 0 0121 9.957h-1.55a.75.75 0 01-.65-.407l-1.666-4.332a.75.75 0 01.17-.8c.24-.31.62-.31.86 0L18 5.5l1.39-1.817a.75.75 0 01.86 0l1.39 1.817 1.39-1.817a.75.75 0 01.86 0L21 5.5l1.39-1.817c.24-.31.62-.31.86 0a.75.75 0 01.17.8L21.455 9.19c-.042.11-.065.23-.065.352v9c0 1.657-1.343 3-3 3h-12c-1.657 0-3-1.343-3-3v-9c0-.122-.023-.242-.065-.352L2.545 3.843c.24-.31.62-.31.86 0zM18 10.75a.75.75 0 01-.75.75H6.75a.75.75 0 01-.75-.75V11a.75.75 0 01.75-.75H17.25a.75.75 0 01.75.75v-.25z" clip-rule="evenodd" />
          </svg>
          <p class="empty-title">No hay categorías registradas</p>
          <p class="empty-message">Crea tu primera categoría para organizar las ventas</p>
          <button class="btn-crear-primera" @click="crearNuevaCategoria">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="icon-plus">
              <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
            </svg>
            Crear Primera Categoría
          </button>
        </div>
        
        </div>
    </div>
  </div>
</template>

<script>
import EncabezadoAdmin from './EncabezadoAdmin.vue';

export default {
  name: 'GestionCategorias',
  components: {
    EncabezadoAdmin,
  },
  data() {
    return {
      categorias: [], // Inicialmente vacío para mostrar el estado "sin categorías"
      // Ejemplo de cómo se verían las categorías si existieran:
      // categorias: [
      //   { id: 1, color: '#ff6347', nombre: 'Armas', descripcion: 'Todo tipo de armas de fuego.', productos: 12, estado: 'Activa' },
      //   { id: 2, color: '#3cb371', nombre: 'Municiones', descripcion: 'Balas, cartuchos y recargas.', productos: 35, estado: 'Activa' },
      //   { id: 3, color: '#4682b4', nombre: 'Accesorios', descripcion: 'Mirillas, fundas, kits de limpieza.', productos: 20, estado: 'Inactiva' },
      // ],
    };
  },
  methods: {
    crearNuevaCategoria() {
      this.$router.push('/crearCategoria');
    },
    editarCategoria() {
      // this.$router.push(`/categorias/editar/${id}`);
    },
    // Método para cargar categorías reales desde una API
    cargarCategorias() {
      // Simulación: en una aplicación real, harías una llamada a la API
      // fetch('/api/categorias')
      //   .then(response => response.json())
      //   .then(data => {
      //     this.categorias = data;
      //   })
      //   .catch(error => {
      //     console.error('Error al cargar categorías:', error);
      //   });

      // Para propósitos de este ejemplo, la dejamos vacía
      this.categorias = []; 
    }
  },
  mounted() {
    this.cargarCategorias();
  }
};
</script>

<style scoped>
/* --- Layout General y Barra de Contexto --- */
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
  justify-content: space-between;
  align-items: center;
}

.context-bar-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0;
  color: #343a40;
}

.btn-nueva-categoria {
  background-color: #007bff; /* Azul primario */
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: background-color 0.2s;
}

.btn-nueva-categoria:hover {
  background-color: #0056b3;
}

.icon-plus {
  width: 20px;
  height: 20px;
}

.content-container {
  padding: 20px;
  background-color: #ffffff;
  min-height: calc(100vh - 70px - 50px);
  max-width: 1200px;
  margin: 0 auto;
}

/* --- Panel de Categorías (Contenedor principal) --- */
.panel-categorias {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  padding: 0px;
}

/* --- Encabezado de la Tabla (cuando no hay datos) --- */
.table-header {
  /* Usamos un ancho fijo para forzar el scroll en móvil si es necesario */
  min-width: 650px; /* Ancho mínimo para mostrar todas las 6 columnas */
  display: grid;
  grid-template-columns: 0.8fr 1.5fr 2fr 1fr 1fr 1fr; /* 6 columnas */
  padding: 10px 15px;
  background-color: #f8f9fa;
  border-bottom: 1px solid #dee2e6;
  border-radius: 4px 4px 0 0;
  font-weight: 700;
  color: #495057;
  font-size: 0.8rem;
  text-transform: uppercase;
}

.header-item {
    text-align: left;
}

/* Las columnas de Productos (4) y Estado (5) están visibles en el diseño grid */
.table-header .header-item:nth-child(4), 
.table-header .header-item:nth-child(5) { 
    display: block; 
}


/* --- Estado Vacío (Empty State) --- */
.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: #6c757d;
}

.empty-icon {
  width: 60px;
  height: 60px;
  color: #adb5bd;
  margin-bottom: 20px;
}

.empty-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 10px;
  color: #343a40;
}

.empty-message {
  font-size: 1rem;
  margin-bottom: 30px;
}

.btn-crear-primera {
  background-color: #007bff; /* Azul primario */
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: background-color 0.2s;
}

.btn-crear-primera:hover {
  background-color: #0056b3;
}

/* --- Estilos para la tabla (si tuviera datos) --- */

/* CLAVE: Aplicar scroll horizontal al contenedor de la tabla */
.table-responsive {
    overflow-x: auto; /* Esto habilita la barra de desplazamiento horizontal */
}

/* Aseguramos que la tabla dentro del contenedor responsive también use el ancho mínimo */
table {
  width: 100%;
  min-width: 650px; /* Coincide con el min-width del table-header */
  border-collapse: collapse;
}

td {
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid #dee2e6;
  font-size: 0.9rem;
}

.color-box {
    width: 20px;
    height: 20px;
    border-radius: 4px;
    border: 1px solid #e0e0e0;
}

.badge {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 700;
  color: white;
  display: inline-block;
}

.badge.active { background-color: #28a745; } /* Verde para activa */
.badge.inactive { background-color: #6c757d; } /* Gris para inactiva */

.btn-icon-sm {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  margin-right: 5px;
  padding: 4px;
  transition: opacity 0.2s;
}
.btn-icon-sm:hover {
    opacity: 0.7;
}
.btn-delete {
    color: #dc3545; /* Color para el botón de eliminar */
}


/* --- Media Queries: Adaptación de la Barra de Contexto (ya corregida) --- */
@media (max-width: 768px) {
  /* 1. Corrección de la Barra de Contexto (manteniendo el buen diseño móvil) */
  .context-bar-content {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .context-bar-title {
    width: 100%; 
    margin-bottom: 10px; 
  }
  
  .btn-nueva-categoria {
    width: 100%;
    justify-content: center;
  }

  /* 2. Adaptación del Encabezado de la Tabla (Table Header) */
  /* Revertimos el grid para que use el min-width y permita el scroll */
  .table-header {
      grid-template-columns: 0.8fr 1.5fr 2fr 1fr 1fr 1fr; /* Vuelve a las 6 columnas */
  }
  
  /* Aseguramos que todas las columnas se muestren (revirtiendo el display: none) */
  .table-header .header-item:nth-child(4), 
  .table-header .header-item:nth-child(5) { 
      display: block; 
  }
}
</style>