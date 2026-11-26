<template>
  <div class="gestion-productos-container">
    <!-- Toast notification -->
    <div class="toast-container">
      <transition name="toast-fade">
        <div v-if="toastVisible" :class="['toast-notification', toastType]">
          <span v-html="toastMessage"></span>
          <button class="toast-close" @click="hideToast">×</button>
        </div>
      </transition>
    </div>

    <EncabezadoAdmin />

    <div class="productos-content">
      <header class="productos-header">
        <h1>Productos</h1>
        <button class="btn-nuevo-producto" @click="nuevoProducto">NUEVO PRODUCTO</button>
      </header>

      <div class="productos-list-card">
        
        <div class="search-bar">
          <input type="text" 
                 v-model="busqueda" 
                 placeholder="Buscar por nombre..." 
                 @input="filtrarProductos">
        </div>

        <table class="productos-table">
          <thead>
            <tr>
              <th>NOMBRE</th>
              <th>TIPO</th>
              <th>PRECIO</th>
              <th>STOCK</th>
              <th>ESTADO</th>
              <th>ACCIONES</th>
              <th class="sort-indicators">
                <div class="sort-arrows">
                  <span class="arrow up">▲</span>
                  <span class="arrow down">▼</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="producto in productosFiltrados" :key="producto.id">
              <td>
                <strong>{{ producto.nombre }}</strong>
                <br>
                <small class="nombre-secundario">{{ producto.nombre_secundario }}</small>
              </td>
              <td>
                <span :class="['tag', 'tag-tipo-' + producto.tipo.toLowerCase().replace(/ /g, '-')]">
                  {{ producto.tipo }}
                </span>
              </td>
              <td>${{ producto.precio.toFixed(2) }}</td>
              <td>{{ producto.stock }}</td>
              <td>
                <span :class="['tag', 'tag-estado-' + producto.estado.toLowerCase()]">
                  {{ producto.estado }}
                </span>
              </td>
              <td>
                <a href="#" class="action-link link-edit" @click.prevent="editar(producto.id)">Editar</a>
                <a href="#" class="action-link link-delete" @click.prevent="eliminar(producto.id)">Eliminar</a>
              </td>
              <td></td>
            </tr>
            <tr v-if="productosFiltrados.length === 0">
              <td colspan="7" style="text-align: center; padding: 20px; color: #666;">
                No se encontraron productos que coincidan con la búsqueda.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
// IMPORTACIÓN DEL HEADER (Asegúrate que la ruta sea correcta)
import EncabezadoAdmin from './EncabezadoAdmin.vue';

const router = useRouter();

// --- DATA REACTIVA ---
const busqueda = ref('');
const productos = ref([
  // Datos de ejemplo actualizados
  { id: 1, nombre: 'prueba', nombre_secundario: 'prueba', tipo: 'Otros', precio: 2000.00, stock: 1, estado: 'Activo' },
  { id: 2, nombre: 'Televisor QLED', nombre_secundario: '4K Smart TV', tipo: 'Electrónica', precio: 899.99, stock: 10, estado: 'Inactivo' },
  { id: 3, nombre: 'Pantalón Cargo', nombre_secundario: 'Talla M', tipo: 'Ropa', precio: 45.00, stock: 5, estado: 'Activo' },
  { id: 4, nombre: 'Juego de Tazas', nombre_secundario: 'Porcelana', tipo: 'Hogar', precio: 25.50, stock: 0, estado: 'Inactivo' },
]);

// Toast notification
const toastVisible = ref(false);
const toastMessage = ref('');
const toastType = ref('success');

// --- PROPIEDAD COMPUTADA ---
const productosFiltrados = computed(() => {
  if (!busqueda.value) {
    return productos.value;
  }
  const busquedaLower = busqueda.value.toLowerCase();
  return productos.value.filter(producto =>
    producto.nombre.toLowerCase().includes(busquedaLower)
  );
});

// --- MÉTODOS ---
const filtrarProductos = () => { /* ... */ };
const nuevoProducto = () => { router.push('/nuevoProducto'); };
const editar = (id) => { router.push({ path: '/editarProducto', query: { id } }); };
const eliminar = (id) => {
  console.log(`Acción: Eliminar producto con ID: ${id}`);
  showToast(`Producto con ID ${id} eliminado exitosamente!`, 'success');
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
</script>

<style scoped>
/* ---------------------------------- */
/* CSS (ESTILOS GLOBALES)             */
/* ---------------------------------- */

.gestion-productos-container {
  min-height: 100vh;
  background-color: #f5f7fa; /* Fondo gris claro */
}

/* --- Encabezado General del Contenido --- */
.productos-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e0e0e0;
  padding: 15px 25px;
  background-color: #fff;
}

.productos-header h1 {
  font-size: 1.5rem;
  font-weight: 500;
  color: #333;
  margin: 0;
}

/* --- Botón Nuevo Producto --- */
.btn-nuevo-producto {
  background-color: #333d47; /* Color oscuro */
  color: #fff;
  border: none;
  padding: 10px 15px;
  text-transform: uppercase;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.btn-nuevo-producto:hover {
  background-color: #1e242a;
}

/* --- Contenido Principal --- */
.productos-content {
  padding: 0;
}

.productos-list-card {
  background-color: #fff;
  margin: 20px 25px;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

/* --- Barra de Búsqueda --- */
.search-bar {
  padding-bottom: 20px;
}

.search-bar input[type="text"] {
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
  box-sizing: border-box;
}

/* ---------------------------------- */
/* CSS (ESTILOS DE TABLA Y FILAS)     */
/* ---------------------------------- */

.productos-table {
  width: 100%;
  border-collapse: collapse;
}

.productos-table th {
  text-align: left;
  padding: 10px 15px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #555;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 1px solid #e0e0e0;
}

.productos-table td {
  padding: 12px 15px;
  border-bottom: 1px solid #f0f0f0;
  font-size: 0.9rem;
  color: #333;
}

/* Estilos para el nombre secundario (pequeño y gris) */
.nombre-secundario {
  font-size: 0.75rem;
  color: #888;
}

/* --- ESTILOS DE ETIQUETAS (TAGS) --- */
.tag {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  text-align: center;
}

/* --- ESTILOS DE ESTADO --- */
.tag-estado-activo {
  background-color: #e6ffe6; /* Verde claro */
  color: #008000;          /* Verde oscuro */
}

.tag-estado-inactivo {
  background-color: #ffe6e6; /* Rojo claro */
  color: #cc0000;          /* Rojo oscuro */
}

/* --- ESTILOS DE TIPO --- */
/* Estilo 'Otros' (Púrpura claro, como en la imagen) */
.tag-tipo-otros {
  background-color: #f3e6ff; /* Púrpura muy claro */
  color: #8000ff;          /* Púrpura oscuro */
}

/* Estilos adicionales de ejemplo */
.tag-tipo-electrónica {
  background-color: #e6f7ff; 
  color: #0077b3;          
}
.tag-tipo-ropa {
  background-color: #fff0e6; 
  color: #cc5200;          
}


/* --- ESTILOS DE ACCIONES (ENLACES) --- */

/* Contenedor de las acciones para flexbox */
.productos-table td:nth-child(6) {
    gap: 10px; /* Espacio entre los enlaces */
}

.action-link {
    background: none;
    border: none;
    padding: 8px;
    cursor: pointer;
    font-size: 0.9rem;
    text-decoration: none; 
}

.link-edit {
    color: #007bff; /* Azul para Editar */
}

.link-delete {
    color: #dc3545; /* Rojo para Eliminar */
}

.link-edit:hover, .link-delete:hover {
    text-decoration: underline;
}

/* --- Estilos de Ordenación (Flechas) --- */
.productos-table th:last-child,
.productos-table td:last-child {
  width: 30px; 
  text-align: center;
}

.sort-indicators {
  padding: 0;
  position: relative;
}

.sort-arrows {
  display: flex;
  flex-direction: column;
  position: absolute;
  right: 5px; 
  top: 50%;
  transform: translateY(-50%);
  color: #aaa;
}

.arrow {
  line-height: 0.6;
  font-size: 0.6rem;
  cursor: pointer;
}

.arrow.up {
  margin-bottom: 8px;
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

/* Media Queries para versión móvil */
@media (max-width: 767px) {
  .productos-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    padding: 10px 15px;
  }

  .productos-header h1 {
    font-size: 1.2rem;
  }

  .btn-nuevo-producto {
    width: 100%;
    padding: 12px;
  }

  .productos-list-card {
    margin: 10px 15px;
    padding: 15px;
  }

  .productos-table {
    font-size: 0.8rem;
    overflow-x: auto;
  }

  .productos-table th,
  .productos-table td {
    padding: 8px 10px;
  }

  .search-bar input[type="text"] {
    font-size: 0.9rem;
  }
}
</style>
