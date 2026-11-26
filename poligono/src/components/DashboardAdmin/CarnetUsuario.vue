<template>
  <div>
    <div class="toast-container">
      <transition name="toast-fade">
        <div v-if="toastVisible" :class="['toast-notification', toastType]">
          <span v-html="toastMessage"></span>
          <button class="toast-close" @click="hideToast">×</button>
        </div>
      </transition>
    </div>

    <EncabezadoAdmin />

    <div class="context-bar">
      <div class="context-bar-content">
        <h2 class="context-bar-title">Carnet de {{ usuario.nombreCompleto }}</h2>
        
        <button class="btn-volver-context" @click="volverAlListado">
          VOLVER
        </button>
      </div>
    </div>

    <div class="content-container">
      
      <h1 class="page-title-band">Detalles del Usuario</h1>
        
      <div class="main-grid-panel">
        
        <div class="carnet-card-section">
            
          <div class="carnet-header-adjusted">
            <div class="header-left">
                <div class="main-title">CARNET DE AFILIADO</div>
                <div class="sub-title">Liga de Tiro Magdalena</div>
            </div>
            <div class="header-right">
                <span class="validez-label">Vence:</span>
                <span class="validez-date">{{ usuario.fechaExpiracion }}</span>
            </div>
          </div>
          
          <div class="carnet-body-adjusted">
            
            <div class="carnet-left">
              <div class="photo-placeholder">
                  <img src=@/assets/1750795981_Daniel_Rolon.jpg alt="Foto de Perfil" class="carnet-photo" />
              </div>
              <div class="carnet-status">{{ usuario.estadoAfiliacion }}</div>
            </div>
            
            <div class="carnet-info-adjusted">
              <div class="info-title-adjusted">INFORMACIÓN PERSONAL</div>
              <p>Nombre Completo</p>
              <p class="name-full">{{ usuario.nombreCompleto }}</p>
              <p>CC:</p>
              <p>{{ usuario.documento }}</p>
              <p>Club:</p>
              <p>{{ usuario.club }}</p>
            </div>
            
            <div class="carnet-qr-adjusted">
              <div class="info-title-adjusted">CÓDIGO QR</div>
              <p class="qr-id">ID del Carnet</p>
              <p class="qr-value">{{ usuario.idCarnet }}</p>
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Example" alt="Código QR" class="qr-image" />
              
              <small class="scan-message">Escanea para verificar identidad</small>
            </div>
          </div>
        </div>
        
        <div class="side-panel">
          
          <div class="panel-section control-afiliacion">
            <h3>Control de Afiliación</h3>
            <div class="form-group">
              <label for="estadoAfiliacion">Estado de Afiliación</label>
              <select id="estadoAfiliacion" v-model="control.estadoAfiliacion">
                <option value="Afiliado">Afiliado</option>
                <option value="No afiliadao">No afiliado</option>
              </select>
            </div>
            <div class="form-group">
              <label for="fechaExpiracion">Fecha de Expiración</label>
              <input type="date" id="fechaExpiracion" v-model="control.fechaExpiracion" />
            </div>
            <button class="btn-primary" @click="actualizarEstado">Actualizar Estado</button>
          </div>
          
          <div class="panel-section acciones">
            <h3>Acciones</h3>
            <button class="btn-action btn-liga" @click="generarCarnet('Liga')">
              <svg class="icon-action" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M12 2C13.1 2 14 2.9 14 4V5H16V7H8V5H10V4C10 2.9 10.9 2 12 2ZM8 8H16V18C16 19.1 15.1 20 14 20H10C8.9 20 8 19.1 8 18V8ZM6 10V20H4V10H6ZM20 10V20H18V10H20Z"/>
</svg> Generar Carnet Liga
            </button>
            <button class="btn-action btn-club" @click="generarCarnet('Club')">
              <svg class="icon-action" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M12 2C13.1 2 14 2.9 14 4V5H16V7H8V5H10V4C10 2.9 10.9 2 12 2ZM8 8H16V18C16 19.1 15.1 20 14 20H10C8.9 20 8 19.1 8 18V8ZM6 10V20H4V10H6ZM20 10V20H18V10H20Z"/>
</svg> Generar Carnet Club
            </button>
           <router-link to="/detalleUsuario" style="text-decoration: none;">
  <button class="btn-action btn-perfil" @click="verPerfilCompleto">
    <svg class="icon-action" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2ZM16 18H8V16H16V18ZM16 14H8V12H16V14ZM12 10V3.5L18.5 10H12Z"/>
    </svg> 
    Ver Perfil Completo
  </button>
</router-link>

           <router-link to="/carnet-verificacion" style="text-decoration: none;">
  <button class="btn-action btn-vista" @click="verVistaPublica">
    <svg class="icon-action" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM8 12C8 9.79 9.79 8 12 8C14.21 8 16 9.79 16 12C16 14.21 14.21 16 12 16C9.79 16 8 14.21 8 12Z"/>
    </svg>
    Ver Vista Pública
  </button>
</router-link>

            <button class="btn-action btn-token" @click="regenerarToken">
              <svg class="icon-action" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M17.65 6.35C16.2 4.9 14.21 4 12 4C7.58 4 4.01 7.58 4.01 12C4.01 16.42 7.58 20 12 20C15.73 20 18.84 17.45 19.73 14H17.65C16.83 16.33 14.61 18 12 18C8.69 18 6 15.31 6 12C6 8.69 8.69 6 12 6C13.66 6 15.14 6.69 16.22 7.78L13 11H20V4L17.65 6.35Z"/>
</svg> Regenerar Token QR
            </button>
          </div>
          
          <div class="panel-section info-adicional">
            <h3>Información Adicional</h3>
            <p>Email: <span>{{ usuario.email }}</span></p>
            <p>Teléfono: <span>{{ usuario.telefono }}</span></p>
            <p>F. Nacimiento: <span>{{ usuario.fechaNacimiento }}</span></p>
            <p>Registrado: <span>{{ usuario.fechaRegistro }}</span></p>
          </div>
        </div>
        
      </div>
    </div>
  </div>
</template>

<script>
import EncabezadoAdmin from './EncabezadoAdmin.vue';

export default {
  name: 'DetalleCarnet',
  components: {
    EncabezadoAdmin,
  },
  data() {
    return {
      toastVisible: false,
      toastMessage: '',
      toastType: 'success', // 'success', 'error', 'warning'
      usuario: {
        nombreCompleto: 'ADRIAN ARTURO SOLANO DECASTRO',
        estadoAfiliacion: 'AFILIADO',
        fechaExpiracion: '22/04/2022',
        fotoUrl: 'https://via.placeholder.com/150x150.png?text=IMG', // Placeholder
        documento: '1.122.810.480',
        club: 'CLUB DE TIRO A.N.L.',
        idCarnet: '888E26F85907',
        email: 'adriansolano.do@gmail.com',
        telefono: '3128055879',
        fechaNacimiento: '01/10/1987',
        fechaRegistro: '05/06/2025 12:10',
      },
      control: {
        estadoAfiliacion: 'Afiliado',
        fechaExpiracion: '2022-04-22',
      },
    };
  },
  methods: {
    volverAlListado() {
      this.$router.push('/usuarios/carnets');
    },

    
    actualizarEstado() {
      console.log('Actualizando estado:', this.control);
      this.showToast('Estado actualizado correctamente', 'success');
    },
    showToast(message, type = 'success') {
      this.toastMessage = message;
      this.toastType = type;
      this.toastVisible = true;
      setTimeout(() => {
        this.hideToast();
      }, 3000);
    },
    hideToast() {
      this.toastVisible = false;
    },
    generarCarnet(tipo) {
      console.log(`Generando carnet tipo: ${tipo}`);
      alert(`Generando Carnet ${tipo} para ${this.usuario.nombreCompleto}`);
    },
    verPerfilCompleto() {
      console.log('Navegando a vista de perfil completo...');
    },
    verVistaPublica() {
      console.log('Abriendo vista pública del carnet...');
    },
    regenerarToken() {
      console.log('Regenerando Token QR...');
      alert('Token QR regenerado (simulado)');
    },
  },
  mounted() {
    this.control.estadoAfiliacion = this.usuario.estadoAfiliacion;
    const [day, month, year] = this.usuario.fechaExpiracion.split('/');
    this.control.fechaExpiracion = `${year}-${month}-${day}`;
  }
};
</script>

<style scoped>
/* --- Estilos Generales (No Cambiados) --- */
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

.btn-volver-context {
  background-color: #495057;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  text-transform: uppercase;
}

.content-container {
  padding: 0 20px 40px;
  background-color: #f0f2f5;
  min-height: calc(100vh - 70px - 50px);
}

.page-title-band {
  font-size: 1.5rem;
  font-weight: 700;
  color: #333;
  margin: 0 auto;
  max-width: 1200px;
  padding: 15px 0;
}

.main-grid-panel {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

/* --- ESTILOS DEL CARNET AJUSTADOS --- */

.carnet-card-section {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  align-self: start;
}

/* Encabezado Único con Vencimiento */
.carnet-header-adjusted {
    background-color: #1a6ac5; /* Azul oscuro */
    color: white;
    padding: 10px 20px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start; /* Alineado arriba para dar espacio al subtítulo */
}

.header-left {
    display: flex;
    flex-direction: column;
}

.main-title {
    font-size: 1.2rem;
    font-weight: bold;
    margin-bottom: 3px;
}

.sub-title {
    font-size: 0.9rem;
    font-weight: 400;
}

.header-right {
    text-align: right;
    font-size: 0.9rem;
    line-height: 1.3;
}

.validez-label {
    font-weight: 400;
    font-size: 0.8rem;
    display: block;
}

.validez-date {
    font-weight: 700;
    font-size: 1.1rem;
    display: block;
}

/* Cuerpo del Carnet (Grid ajustado al diseño compacto) */
.carnet-body-adjusted {
  display: grid;
  /* Columna 1: Foto (auto), Columna 2: Info (1.5fr), Columna 3: QR (1fr) */
  grid-template-columns: 1fr 1fr 1fr;
  gap: 15px;
  padding: 10px;
}

/* Columna de Foto */
.carnet-left {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 160px; /* Ancho fijo para la foto/estado */
}

.carnet-photo {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 5px;
}

.carnet-status {
  background-color: #4cd137; /* Verde para Afiliado */
  color: white;
  font-weight: bold;
  font-size: 0.75rem;
  text-align: center;
  padding: 3px 10px;
  border-radius: 15px; /* Más redondeado */
  margin-top: 5px;
}

/* Columna de Información Personal */
.carnet-info-adjusted {
    font-size: 0.9rem;
    color: #333;
    /* Ajuste de Grid para la información: Título, Nombre Completo, y luego pares de etiqueta/valor */
    display: grid;
    grid-template-columns: 1fr 1fr; 
    align-items: flex-start;
}

.info-title-adjusted {
    grid-column: 1 / -1; /* Ocupa las dos columnas */
    font-size: 0.8rem;
    font-weight: 600;
    color: #999;
    text-transform: uppercase;
    margin-bottom: 5px;
}

.carnet-info-adjusted p {
    margin: 0;
    line-height: 1.4;
    font-size: 0.9rem;
}

/* Solo los valores (Nombre, CC, Club) son negrita/grandes en el diseño original */
.carnet-info-adjusted p:nth-child(even) { /* Valores */
    font-weight: bold;
    font-size: 1rem;
    grid-column: 1 / -1; /* Ocupa las dos columnas */
}

.name-full {
    font-weight: bold;
    font-size: 1rem;
    grid-column: 1 / -1; /* Ocupa las dos columnas */
    margin-bottom: 10px !important;
}

/* Columna de QR */
.carnet-qr-adjusted {
    font-size: 0.9rem;
    color: #333;
    display: flex;
    flex-direction: column;
    align-items: flex-end; /* Alineación a la derecha */
    text-align: right;
}

.qr-id {
    margin: 3px 0 0;
    font-size: 0.8rem;
}
.qr-value {
    margin: 0 0 5px;
    font-size: 0.9rem;
    font-weight: bold;
}

.qr-image {
  width: 120px;
  height: 120px;
  display: block;
  margin-top: 5px;
  border: 2px solid #ccc;
  border-radius: 4px;
  padding: 10px;
}

.scan-message {
    font-size: 0.75rem;
    color: #666;
    margin-top: 5px;
    display: block;
    font-style: italic;
}

/* Eliminación del carnet-footer y sus estilos asociados */
/* .carnet-footer, .carnet-validez se gestionan en el nuevo .carnet-header-adjusted */


/* --- Estilos del Panel Lateral (Side Panel) (No Cambiados) --- */
.side-panel {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.panel-section {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.panel-section h3 {
  margin-top: 0;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
  font-size: 1.1rem;
  color: #333;
}

/* Control de Afiliación */
.form-group {
    margin-bottom: 15px;
}
.form-group label {
    display: block;
    font-weight: 600;
    margin-bottom: 5px;
    font-size: 0.9rem;
}

input[type="date"],
select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 0.9rem;
  box-sizing: border-box;
}

.btn-primary {
  width: 100%;
  padding: 10px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 10px;
  transition: background-color 0.2s;
}

.btn-primary:hover {
    background-color: #0056b3;
}

/* Acciones */
.btn-action {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 15px;
  margin-bottom: 10px;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  text-align: left;
  transition: opacity 0.2s;
}

.btn-action:hover {
    opacity: 0.9;
}

.icon-action {
    font-size: 1.2rem;
}

.btn-liga, .btn-club { background-color: #4cd137; color: white; }
.btn-perfil, .btn-vista { background-color: #2ecc71; color: white; }
.btn-token { background-color: #3498db; color: white; }


/* Información Adicional */
.info-adicional p {
    margin: 5px 0;
    font-size: 0.9rem;
    color: #666;
}
.info-adicional p span {
    color: #333;
    font-weight: 600;
}

/* --- Toast Notifications --- */
.toast-container {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
}

.toast-notification {
  min-width: 300px;
  padding: 12px 16px;
  border-radius: 4px;
  color: white;
  font-size: 0.9rem;
  font-weight: 500;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.toast-notification.success {
  background-color: #10b981;
}

.toast-notification.error {
  background-color: #ef4444;
}

.toast-notification.warning {
  background-color: #f59e0b;
}

.toast-close {
  background: none;
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0;
  margin-left: 10px;
  opacity: 0.8;
}

.toast-close:hover {
  opacity: 1;
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: opacity 0.3s ease;
}

.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
}

/* --- Media Queries (Ajustadas para la nueva estructura) --- */
@media (max-width: 992px) {
  .main-grid-panel {
    grid-template-columns: 1fr;
  }

}

@media (max-width: 600px) {
  .carnet-header-adjusted {
    flex-direction: column;
    align-items: flex-start;
  }
  .header-right {
    text-align: left;
    margin-top: 5px;
  }
  .validez-label, .validez-date {
      display: inline;
      margin-right: 5px;
  }
  .toast-container {
    bottom: 20px;
    left: 20px;
    right: 20px;
    transform: none;
  }
  .toast-notification {
    min-width: auto;
  }
}
</style>