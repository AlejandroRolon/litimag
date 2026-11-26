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
        <h2 class="context-bar-title">Editar Usuario: {{ form.primerNombre }} {{ form.segundoNombre }} {{ form.primerApellido }} {{ form.segundoApellido }}</h2>

         <router-link to="/detalleUsuario" class="btn-volver-context" @click="cancelarEdicion">VOLVER</router-link>
      </div>
    </div>

    <div class="content-container">
    
        
      <form @submit.prevent="guardarUsuario" class="form-grid">
            
        <div class="form-section">
          <h3>Información Básica</h3>
          <div class="form-group">
            <label>Foto de Perfil</label>
            <div class="profile-photo-area">
              <img :src="form.profilePhoto || 'https://via.placeholder.com/60x60.png?text=IMG'" alt="Perfil" class="profile-img" />
              <div class="photo-details">
                <p>Imagen actual</p>
                <p class="current-photo-name">ADRIAN SOLANO Httpsgmg</p>
                <label class="checkbox-container">
                  <input type="checkbox" v-model="form.mantenerFotoActual" />
                  Mantener foto actual
                </label>
              </div>
            </div>
            <label for="file-input" class="file-input-label">Seleccionar Archivo</label>
            <input type="file" id="file-input" @change="handleFileUpload" class="file-input" />
            <p class="file-info">Formatos permitidos: JPG, PNG, GIF. Tamaño máximo: 2MB</p>
          </div>
                
          <div class="form-group">
            <label for="primerNombre">Primer Nombre *</label>
            <input type="text" id="primerNombre" v-model="form.primerNombre" required />
          </div>
          <div class="form-group">
            <label for="segundoNombre">Segundo Nombre</label>
            <input type="text" id="segundoNombre" v-model="form.segundoNombre" />
          </div>
                
          <div class="form-group">
            <label for="primerApellido">Primer Apellido *</label>
            <input type="text" id="primerApellido" v-model="form.primerApellido" required />
          </div>
          <div class="form-group">
            <label for="segundoApellido">Segundo Apellido</label>
            <input type="text" id="segundoApellido" v-model="form.segundoApellido" />
          </div>
                
          <div class="form-group full-width">
            <label for="email">Email</label>
            <input type="email" id="email" v-model="form.email" />
          </div>
                
          <div class="form-group full-width">
            <label for="telefono">Teléfono</label>
            <input type="tel" id="telefono" v-model="form.telefono" />
          </div>
                
          <div class="form-group full-width">
            <label for="estadoAfiliacion">Estado de Afiliación</label>
            <select id="estadoAfiliacion" v-model="form.estadoAfiliacion">
              <option value="Afiliado">Afiliado</option>
              <option value="Pendiente">Pendiente</option>
              <option value="Inactivo">Inactivo</option>
            </select>
          </div>
          <div class="form-group full-width">
            <label for="fechaExpiracion">Fecha de Expiración</label>
            <input type="date" id="fechaExpiracion" v-model="form.fechaExpiracion" />
            <small>Deja vacío si no hay fecha de expiración</small>
          </div>
        </div>

        <div class="form-section">
          <h3>Información Personal</h3>
          <div class="form-group full-width">
            <label for="tipoDocumento">Tipo de Documento</label>
            <select id="tipoDocumento" v-model="form.tipoDocumento">
              <option value="Cedula de Ciudadania">Cédula de Ciudadanía</option>
              <option value="Pasaporte">Pasaporte</option>
              <option value="Cedula Extranjeria">Cédula Extranjería</option>
            </select>
          </div>
          <div class="form-group full-width">
            <label for="numeroDocumento">Número de Documento</label>
            <input type="text" id="numeroDocumento" v-model="form.numeroDocumento" />
          </div>

          <div class="form-group full-width">
            <label for="genero">Género</label>
            <select id="genero" v-model="form.genero">
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
              <option value="Otro">Otro</option>
            </select>
          </div>
          <div class="form-group full-width">
            <label for="fechaNacimiento">Fecha de Nacimiento</label>
            <input type="date" id="fechaNacimiento" v-model="form.fechaNacimiento" />
          </div>

          <div class="form-group full-width">
            <label for="lugarNacimiento">Lugar de Nacimiento</label>
            <input type="text" id="lugarNacimiento" v-model="form.lugarNacimiento" />
          </div>
        </div>

        <div class="form-section">
          <h3>Información Adicional</h3>
          <div class="form-group">
            <label for="profesion">Profesión</label>
            <input type="text" id="profesion" v-model="form.profesion" />
          </div>
          <div class="form-group">
            <label for="tipoSangre">Tipo de Sangre (RH)</label>
            <select id="tipoSangre" v-model="form.tipoSangre">
              <option value="A+">A+</option>
              <option value="O+">O+</option>
              <option value="B+">B+</option>
              <option value="AB+">AB+</option>
              <option value="A-">A-</option>
              <option value="O-">O-</option>
              <option value="B-">B-</option>
              <option value="AB-">AB-</option>
            </select>
          </div>

          <div class="form-group">
            <label for="ciudad">Ciudad</label>
            <input type="text" id="ciudad" v-model="form.ciudad" />
          </div>
          <div class="form-group full-width">
            <label for="direccion">Dirección</label>
            <textarea id="direccion" v-model="form.direccion"></textarea>
          </div>
        </div>

        <div class="form-section">
          <h3>Seguridad y Permisos</h3>
          <div class="form-group">
            <label for="rolPrincipal">Rol Principal</label>
            <select id="rolPrincipal" v-model="form.rolPrincipal">
              <option value="User">User</option>
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
            </select>
          </div>
          <div class="form-group">
            <label for="club">Club</label>
            <select id="club" v-model="form.club">
              <option value="Club de Tiro A.N.L.">CLUB DE TIRO A.N.L.</option>
              <option value="Otro Club">Otro Club</option>
            </select>
            <small>Selecciona el club al que pertenece el usuario</small>
          </div>

          <div class="form-group">
            <label for="nuevaContrasena">Nueva Contraseña</label>
            <input type="password" id="nuevaContrasena" v-model="form.nuevaContrasena" />
            <small>Deja vacío si no quieres CAMBIAR la contraseña</small>
          </div>
          <div class="form-group">
            <label for="confirmarContrasena">Confirmar Nueva Contraseña</label>
            <input type="password" id="confirmarContrasena" v-model="form.confirmarContrasena" />
          </div>
        </div>

        <div class="form-section system-info">
          <h3>Información del Sistema</h3>
          <p>ID: {{ form.systemInfo.id }}</p>
          <p>Registrado: {{ form.systemInfo.registered }}</p>
          <p>Última actualización: {{ form.systemInfo.lastUpdate }}</p>
          <p>Días restantes: {{ form.systemInfo.daysRemaining }}</p>
        </div>

        <div class="form-actions">
       <router-link to="/detalleUsuario">
  <button 
    type="button" 
    class="btn-cancelar" 
    @click="cancelarEdicion"
  >
    CANCELAR
  </button>
</router-link>

          
          <button type="submit" class="btn-actualizar">ACTUALIZAR USUARIO</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import EncabezadoAdmin from './EncabezadoAdmin.vue';

export default {
  name: 'EditarUsuario',
  components: {
    EncabezadoAdmin,
  },
  data() {
    return {
      toastVisible: false,
      toastMessage: '',
      toastType: 'success', // 'success', 'error', 'warning'
      form: {
        // ... (Tus datos se mantienen igual)
        // Información Básica
        profilePhoto: '', 
        mantenerFotoActual: true,
        primerNombre: 'ADRIAN',
        segundoNombre: 'ARTURO',
        primerApellido: 'SOLANO',
        segundoApellido: 'DECASTRO',
        email: 'adriansolano.do@gmail.com',
        telefono: '3128055879',
        estadoAfiliacion: 'Afiliado',
        fechaExpiracion: '2024-04-22', 

        // Información Personal
        tipoDocumento: 'Cedula de Ciudadania',
        numeroDocumento: '1.122.810.480',
        genero: 'Masculino',
        fechaNacimiento: '1987-10-01',
        lugarNacimiento: 'BARRANCAS GUAJIRA',

        // Información Adicional
        profesion: 'COMERCIANTE',
        tipoSangre: 'A+',
        ciudad: 'Ciudad de Ejemplo', 
        direccion: 'B 8 #-95',

        // Seguridad y Permisos
        rolPrincipal: 'User',
        club: 'Club de Tiro A.N.L.',
        nuevaContrasena: '',
        confirmarContrasena: '',

        // Información del Sistema (solo lectura)
        systemInfo: {
          id: '12.74',
          registered: '01/06/2021 12:10',
          lastUpdate: '24/02/2023 16:06',
          daysRemaining: '-1214 días',
        },
      },
    };
  },
  methods: {
    handleFileUpload(event) {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          this.form.profilePhoto = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    },
    guardarUsuario() {
      console.log('Datos del usuario a guardar:', this.form);
      // Simular actualización exitosa
      this.showToast('Usuario actualizado con éxito', 'success');
    },
    cancelarEdicion() {

    },
    showToast(message, type = 'success') {
      this.toastMessage = message;
      this.toastType = type;
      this.toastVisible = true;
      setTimeout(() => {
        this.hideToast();
      }, 3000); // Ocultar después de 3 segundos
    },
    hideToast() {
      this.toastVisible = false;
    },
  },
};
</script>

<style scoped>
/* --- ESTILOS PARA LA BARRA DE CONTEXTO (Integrada) --- */
.context-bar {
  background-color: #f8f9fa; /* Fondo gris claro */
  border-bottom: 1px solid #dee2e6;
  padding: 15px 20px;
  width: 100%;
}

.context-bar-content {
  max-width: 1200px; 
  margin: 0 auto;
  padding: 0;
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
  background-color: #495057; /* Color oscuro */
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  text-transform: uppercase;
  transition: background-color 0.2s;
  text-decoration: none;
}

.btn-volver-context:hover {
  background-color: #343a40;
}
/* ------------------------------------------------------ */


.content-container {
  padding: 0 20px 20px; /* Quitamos el padding top para que el título pegue arriba */
  background-color: #f0f2f5;
  min-height: calc(100vh - 70px - 50px); /* Ajusta según la altura del encabezado (70px aprox) y la barra de contexto (50px aprox) */
}

/* El título principal de la página, estilizado como una banda */
.page-title {
  font-size: 1.5rem; /* Más grande que el contexto pero no tanto */
  font-weight: 700;
  color: white;
  margin: 0 auto; /* Centrado */
  max-width: 1200px;
  padding: 15px 30px; /* Aumentar el padding para que se vea como una banda */
  background-color: #007bff; /* Color azul para la banda */
  /* NO HAY BORDER-RADIUS ARRIBA para que pegue al contenedor principal */
}

.form-grid {
  display: grid;
  /* Mantenemos el grid base, pero el form estará debajo del título */
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); 
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
  background-color: white;
  padding: 30px;
  border-radius: 0 0 8px 8px; /* Solo esquinas redondeadas ABAJO */
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1); /* Sombra más fuerte abajo */
}

.form-section {
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  padding: 20px;
  background-color: #fff;
}

.form-section h3 {
  margin-top: 0;
  margin-bottom: 20px;
  color: #333;
  font-size: 1.1rem;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.form-group {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-weight: bold;
  margin-bottom: 5px;
  color: #000000;
  font-size: 0.9rem;
}

.form-group input[type="text"],
.form-group input[type="email"],
.form-group input[type="tel"],
.form-group input[type="date"],
.form-group input[type="password"],
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 0.9rem;
  box-sizing: border-box;
}

.form-group textarea {
  min-height: 80px;
  resize: vertical;
}

.form-group small {
  font-size: 0.8rem;
  color: #777;
  margin-top: 5px;
}

/* Estilos específicos para la foto de perfil */
.profile-photo-area {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 15px;
}

.profile-img {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid #eee;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.photo-details {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.photo-details p {
  margin: 0;
  font-size: 0.85rem;
  color: #666;
}

.current-photo-name {
  font-weight: bold;
  color: #333;
}

.checkbox-container {
  display: flex;
  align-items: center;
  margin-top: 5px;
  font-size: 0.85rem;
  color: #555;
  cursor: pointer;
}

.checkbox-container input[type="checkbox"] {
  margin-right: 8px;
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.file-input-label {
  display: inline-block;
  padding: 10px 20px;
  background-color: #73a3bb;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: bold;
  text-transform: uppercase;
  transition: background-color 0.2s;
  margin-top: 10px;
}

.file-input-label:hover {
  background-color: #badcff;
}

.file-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.file-info {
  font-size: 0.75rem;
  color: #303030;
  margin-top: 5px;
}

/* Ancho completo para ciertos campos */
/* Usamos full-width en lugar de full-row para consistencia, aunque ambos funcionan */
.form-group.full-width {
  grid-column: span 2; 
}


/* Información del Sistema (solo lectura) */
.system-info {
  background-color: #f8f9fa;
  border: 1px dashed #d6d8db;
  color: #495057;
  grid-column: span 2; 
}

.system-info h3 {
  border-bottom: 1px solid #e9ecef;
  color: #495057;
}

.system-info p {
  margin-bottom: 8px;
  font-size: 0.9rem;
}

/* Botones de acción */
.form-actions {
  grid-column: 1 / -1; 
  display: flex;
  justify-content: flex-end;
  gap: 15px;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.btn-cancelar,
.btn-actualizar {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  font-size: 0.9rem;
  text-transform: uppercase;
  transition: background-color 0.2s;
}

.btn-cancelar {
  background-color: #6c757d;
  color: white;
}

.btn-cancelar:hover {
  background-color: #5a6268;
}

.btn-actualizar {
  background-color: #28a745; /* Verde para Actualizar */
  color: white;
}

.btn-actualizar:hover {
  background-color: #1e7e34;
}

/* Media Queries para responsividad */
@media (max-width: 900px) {
  .form-grid {
    grid-template-columns: 1fr; 
  }

  .form-group.full-width,
  .system-info,
  .form-actions {
    grid-column: 1; 
  }
}

@media (max-width: 600px) {
  .content-container {
    padding: 10px;
  }
  .form-grid {
    padding: 20px;
    border-radius: 0 0 4px 4px;
  }
  .page-title {
    padding: 15px 20px;
  }
  .form-section {
    padding: 15px;
  }
  .form-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .btn-cancelar,
  .btn-actualizar {
    width: 100%;
    margin-bottom: 10px;
  }
}

/* Toast Notification Styles */
.toast-container {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
}

.toast-notification {
  min-width: 300px;
  padding: 15px 20px;
  border-radius: 5px;
  color: white;
  font-weight: bold;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 10px;
}

.toast-notification.success {
  background-color: #28a745;
}

.toast-notification.error {
  background-color: #dc3545;
}

.toast-notification.warning {
  background-color: #ffc107;
  color: #212529;
}

.toast-close {
  background: none;
  border: none;
  color: inherit;
  font-size: 20px;
  cursor: pointer;
  padding: 0;
  margin-left: 10px;
}

.toast-close:hover {
  opacity: 0.7;
}

/* Toast Fade Transition */
.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: opacity 0.5s, transform 0.5s;
}

.toast-fade-enter,
.toast-fade-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

.toast-fade-enter-to,
.toast-fade-leave {
  opacity: 1;
  transform: translateX(0);
}
</style>
