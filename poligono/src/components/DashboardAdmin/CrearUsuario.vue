<template>
  <div class="page-container">
    <div class="toast-container">
      <transition name="toast-fade">
        <div v-if="toastVisible" :class="['toast-notification', toastType]">
          <span v-html="toastMessage"></span>
          <button class="toast-close" @click="hideToast">×</button>
        </div>
      </transition>
    </div>

    <EncabezadoAdmin />

    <div class="main-content">
      <div class="top-bar">
        <h2>Crear Nuevo Usuario</h2>
        <button class="btn-secondary small" @click="goBack">VOLVER</button>
      </div>

      <div class="form-card">
        <form @submit.prevent="submitForm">
          
          <div class="form-grid-layout">
            <div class="column-left">
              
              <div class="section">
                <h3>Información Básica</h3>
                
                <div class="profile-upload">
                  <div class="avatar-placeholder">
                    <span class="camera-icon">📷</span>
                  </div>
                  <div class="upload-controls">
                    <p class="upload-text">Selecciona una imagen para el perfil</p>
                    <div class="upload-actions">
                      <label class="btn-upload">
                        Seleccionar archivo
                        <input type="file" @change="handleFileUpload" accept="image/*" hidden>
                      </label>
                      <span class="no-file-text">Sin archivos seleccionados</span>
                    </div>
                    <p class="upload-hint">Formatos permitidos: JPG, PNG, GIF. Tamaño máximo: 2MB</p>
                  </div>
                </div>

                <h4 class="sub-label">Información de Nombres</h4>
                <div class="names-grid">
                  <div class="form-group">
                    <label>Primer Nombre *</label>
                    <input type="text" v-model="form.primerNombre" name="primerNombre" placeholder="Ej: Juan, María, Carlos" required />
                  </div>
                  <div class="form-group">
                    <label>Segundo Nombre</label>
                    <input type="text" v-model="form.segundoNombre" placeholder="Ej: Andres, José, Andrea" />
                    <small>Opcional</small>
                  </div>
                  <div class="form-group">
                    <label>Primer Apellido *</label>
                    <input type="text" v-model="form.primerApellido" name="primerApellido" placeholder="Ej: Pérez, González, R" required />
                  </div>
                  <div class="form-group">
                    <label>Segundo Apellido</label>
                    <input type="text" v-model="form.segundoApellido" placeholder="Ej: García, López, Mar" />
                    <small>Opcional</small>
                  </div>
                </div>

                <div class="form-group">
                  <label>Email</label>
                  <input type="email" v-model="form.email" name="email" placeholder="ejemplo@correo.com" />
                </div>

                <div class="form-group">
                  <label>Teléfono</label>
                  <input type="tel" v-model="form.telefono" placeholder="300 123 4567" />
                </div>

                <div class="form-group">
                  <label>Estado de Afiliación</label>
                  <select v-model="form.estadoAfiliacion">
                    <option value="Afiliado">Afiliado</option>
                    <option value="No-afiliado">No afiliado</option>
                  </select>
                </div>

                <div class="form-group">
                  <label>Fecha de Expiración</label>
                  <input type="date" v-model="form.fechaExpiracion" />
                  <small>Opcional: Define cuándo expira la suscripción</small>
                </div>
              </div>

              <div class="section mt-4">
                <h3>Información Adicional</h3>
                <div class="form-group">
                  <label>Profesión</label>
                  <input type="text" v-model="form.profesion" placeholder="Ej: Ingeniero, Doctor, Abogado" />
                </div>
                <div class="form-group">
                  <label>Tipo de Sangre (RH)</label>
                  <select v-model="form.tipoSangre">
                    <option value="" disabled selected>Seleccionar...</option>
                    <option>O+</option>
                    <option>O-</option>
                    <option>A+</option>
                    <option>A-</option>
                    <option>B-</option>
                    <option>B+</option>
                    <option>AB-</option>
                    <option>AB+</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Ciudad</label>
                  <input type="text" v-model="form.ciudad" placeholder="Ej: Santa Marta, Barranquilla, Cartagena" />
                </div>
                <div class="form-group">
                  <label>Dirección</label>
                  <textarea v-model="form.direccion" rows="3" placeholder="Ej: Calle 15 # 23-45, Apto 301"></textarea>
                </div>
              </div>

            </div> <div class="column-right">
              
              <div class="section">
                <h3>Información Personal</h3>
                <div class="form-group">
                  <label>Tipo de Documento</label>
                  <select v-model="form.tipoDocumento">
                    <option value="" disabled selected>Seleccionar...</option>
                    <option value="CC">Cédula de Ciudadanía</option>
                    <option value="TI">Tarjeta de Identidad</option>
                    <option value="CE">Cédula de Extranjería</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Número de Documento</label>
                  <input type="text" v-model="form.numeroDocumento" placeholder="Ej: 12345678, A1234567" />
                </div>
                <div class="form-group">
                  <label>Género</label>
                  <select v-model="form.genero">
                    <option value="" disabled selected>Seleccionar...</option>
                    <option value="M">Masculino</option>
                    <option value="F">Femenino</option>
                    <option value="O">Otro</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Fecha de Nacimiento</label>
                  <input type="date" v-model="form.fechaNacimiento" />
                </div>
                <div class="form-group">
                  <label>Lugar de Nacimiento</label>
                  <input type="text" v-model="form.lugarNacimiento" placeholder="Ej: Bogotá, Medellín, Cali" />
                </div>
              </div>

              <div class="section mt-4">
                <h3>Seguridad y Permisos</h3>
                <div class="form-group">
                  <label>Rol del Usuario</label>
                  <select v-model="form.rol">
                    <option value="Usuario">Usuario</option>
                    <option value="Admin">Administrador</option>
                    <option value="Gerente">Gerente</option>
                  </select>
                  <small>Por defecto se establecerá el rol "Usuario"</small>
                </div>
                
                <div class="form-group">
                  <label>Club</label>
                  <select v-model="form.club">
                    <option value="" disabled selected>Sin club asignado</option>
                    <option value="club1">ClUB DE TIRO A.N.L</option>
                    <option value="club2">CLUB TIRO SANTA MARTA</option>
                    <option value="club3">CLUB TAYRONA</option>
                  </select>
                  <small>Selecciona el club al que pertenecerá el usuario (opcional)</small>
                </div>

                <div class="form-group">
                  <label>Contraseña</label>
                  <input type="password" v-model="form.password" name="password" placeholder="Mínimo 8 caracteres" />
                </div>

                <div class="form-group">
                  <label>Confirmar Contraseña</label>
                  <input type="password" v-model="form.confirmPassword" name="confirmPassword" placeholder="Repite la contraseña anterior" />
                </div>

                <div class="system-info-box">
                  <h4>Información del Sistema</h4>
                  <p>Límite actual: 1000 usuarios máximo</p>
                  <p>Usuarios registrados: 672</p>
                  <p>Espacios disponibles: 328</p>
                </div>
              </div>
            </div> </div> <div class="action-buttons">
            <button type="button" class="btn-secondary" @click="goBack">CANCELAR</button>
            <button type="submit" class="btn-primary">CREAR USUARIO</button>
          </div>

        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
// Importamos el componente de encabezado solicitado
import EncabezadoAdmin from './EncabezadoAdmin.vue';

const router = useRouter();

// Estado reactivo para el formulario
const form = reactive({
  primerNombre: '',
  segundoNombre: '',
  primerApellido: '',
  segundoApellido: '',
  email: '',
  telefono: '',
  estadoAfiliacion: 'Afiliado',
  fechaExpiracion: '',
  profesion: '',
  tipoSangre: '',
  ciudad: '',
  direccion: '',
  tipoDocumento: '',
  numeroDocumento: '',
  genero: '',
  fechaNacimiento: '',
  lugarNacimiento: '',
  rol: 'Usuario',
  club: '',
  password: '',
  confirmPassword: ''
});

// Toast notification
const toastVisible = ref(false);
const toastMessage = ref('');
const toastType = ref('success');

// Validation errors
const errors = ref({});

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

// Validation method with shaking effect
const validateForm = () => {
  errors.value = {};
  let isValid = true;

  // Required fields validation
  if (!form.primerNombre.trim()) {
    errors.value.primerNombre = 'Este campo es obligatorio';
    shakeField('primerNombre');
    isValid = false;
  }

  if (!form.primerApellido.trim()) {
    errors.value.primerApellido = 'Este campo es obligatorio';
    shakeField('primerApellido');
    isValid = false;
  }

  // Email validation
  if (form.email && !/\S+@\S+\.\S+/.test(form.email)) {
    errors.value.email = 'Email inválido';
    shakeField('email');
    isValid = false;
  }

  // Password validation
  if (form.password && form.password.length < 8) {
    errors.value.password = 'La contraseña debe tener al menos 8 caracteres';
    shakeField('password');
    isValid = false;
  }

  // Confirm password validation
  if (form.password && form.confirmPassword && form.password !== form.confirmPassword) {
    errors.value.confirmPassword = 'Las contraseñas no coinciden';
    shakeField('confirmPassword');
    isValid = false;
  }

  return isValid;
};

// Shake effect for invalid fields
const shakeField = (fieldName) => {
  const field = document.querySelector(`input[name="${fieldName}"], select[name="${fieldName}"], textarea[name="${fieldName}"]`);
  if (field) {
    field.classList.add('shake');
    setTimeout(() => {
      field.classList.remove('shake');
    }, 500);
  }
};

// Métodos
const handleFileUpload = (event) => {
  const file = event.target.files[0];
  console.log('Archivo seleccionado:', file);
  // Aquí iría la lógica para previsualizar o subir la imagen
};

const goBack = () => {
   router.push('/usuarios/gestion');
};

const submitForm = () => {
  if (!validateForm()) {
    showToast('Por favor, corrige los errores en el formulario', 'error');
    return;
  }

  console.log('Enviando formulario:', form);
  // Aquí iría la llamada a tu API

  // Simular creación exitosa
  showToast('Usuario creado exitosamente', 'success');

  // Reset form after successful submission
  Object.keys(form).forEach(key => {
    form[key] = '';
  });
  form.estadoAfiliacion = 'Afiliado';
  form.rol = 'Usuario';
};
</script>

<style scoped>
/* Variables y Reset Básico */
* {
  box-sizing: border-box;
}

.page-container {
  background-color: #f4f6f9; /* Fondo gris claro general */
  min-height: 100vh;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.main-content {
  padding: 20px 40px;
  max-width: 1400px;
  margin: 0 auto;
}

/* Barra Superior */
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.top-bar h2 {
  color: #333;
  font-size: 1.2rem;
  font-weight: 600;
}

/* Card del Formulario */
.form-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  padding: 30px;
}

/* Layout de Columnas */
.form-grid-layout {
  display: grid;
  grid-template-columns: 1fr 1fr; /* Dos columnas iguales */
  gap: 40px;
}

/* Títulos de Sección */
h3 {
  color: #2c3e50;
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 20px;
  border-bottom: 2px solid transparent;
}

h4.sub-label {
  font-size: 0.9rem;
  color: #2c3e50;
  margin-top: 15px;
  margin-bottom: 10px;
  font-weight: 600;
}

/* Estilos de Foto de Perfil */
.profile-upload {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.avatar-placeholder {
  width: 70px;
  height: 70px;
  background-color: #e2e6ea;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.5rem;
  color: #6c757d;
}

.upload-text {
  font-size: 0.85rem;
  color: #666;
  margin-bottom: 5px;
}

.btn-upload {
  background-color: #e8f0fe;
  color: #1a73e8;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 0.8rem;
  cursor: pointer;
  font-weight: 600;
  display: inline-block;
}

.no-file-text {
  font-size: 0.75rem;
  color: #888;
  margin-left: 10px;
}

.upload-hint {
  font-size: 0.7rem;
  color: #999;
  margin-top: 5px;
}

/* Inputs y Labels */
.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  font-size: 0.85rem;
  color: #495057;
  margin-bottom: 5px;
  font-weight: 500;
}

input[type="text"],
input[type="email"],
input[type="tel"],
input[type="date"],
input[type="password"],
select,
textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 0.9rem;
  background-color: #fff;
  transition: border-color 0.2s;
}

input:focus, select:focus, textarea:focus {
  outline: none;
  border-color: #1a73e8;
}

textarea {
  resize: vertical;
}

small {
  display: block;
  font-size: 0.75rem;
  color: #868e96;
  margin-top: 4px;
}

/* Grid interna para nombres */
.names-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

/* Información del Sistema Box */
.system-info-box {
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 6px;
  margin-top: 20px;
}

.system-info-box h4 {
  font-size: 0.85rem;
  margin-bottom: 8px;
  color: #343a40;
}

.system-info-box p {
  font-size: 0.75rem;
  color: #6c757d;
  margin: 3px 0;
}

/* Botones */
.action-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 15px;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.btn-primary {
  background-color: #2c3e50; /* Color oscuro similar a la imagen */
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
}

.btn-secondary.small {
  padding: 6px 15px;
  font-size: 0.8rem;
}

.mt-4 {
  margin-top: 40px;
}

/* Responsive */
@media (max-width: 900px) {
  .form-grid-layout {
    grid-template-columns: 1fr; /* Una columna en pantallas chicas */
    gap: 20px;
  }
}

/* Toast Notifications */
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
  border-radius: 6px;
  color: white;
  font-size: 14px;
  font-weight: 500;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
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

.toast-notification.info {
  background-color: #3b82f6;
}

.toast-close {
  background: none;
  border: none;
  color: white;
  font-size: 18px;
  cursor: pointer;
  padding: 0;
  margin-left: 10px;
}

.toast-close:hover {
  opacity: 0.8;
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: all 0.3s ease;
}

.toast-fade-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-fade-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

/* Shake Animation for Validation */
.shake {
  animation: shake 0.5s ease-in-out;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
}

/* Error Styles */
.form-group.error input,
.form-group.error select,
.form-group.error textarea {
  border-color: #ef4444;
  box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.1);
}

.error-message {
  color: #ef4444;
  font-size: 0.75rem;
  margin-top: 4px;
  display: block;
}
</style>
