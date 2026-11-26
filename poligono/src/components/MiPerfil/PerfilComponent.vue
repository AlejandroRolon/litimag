<template>
  <div class="app-layout">
    
    <div class="header-area">
      <EncabezadoComponent />
    </div>

    <div class="content-background">
      <div class="profile-container">
        
        <h2 class="page-title">Mi perfil</h2>

        <div class="card">
          <div class="card-header">
            <h3>Información de perfil</h3>
            <p class="card-description">Actualiza la información de tu perfil y dirección de correo electrónico.</p>
          </div>

          <form @submit.prevent="saveProfile">
            <div class="grid-row">
              <div class="form-group">
                <label>Primer Nombre</label>
                <input type="text" v-model="form.firstName" class="form-input" />
              </div>
              <div class="form-group">
                <label>Segundo Nombre</label>
                <input type="text" v-model="form.middleName" class="form-input" />
              </div>
            </div>

            <div class="grid-row">
              <div class="form-group">
                <label>Primer Apellido</label>
                <input type="text" v-model="form.lastName" class="form-input" />
              </div>
              <div class="form-group">
                <label>Segundo Apellido</label>
                <input type="text" v-model="form.secondLastName" class="form-input" />
              </div>
            </div>

            <div class="form-group">
              <label>Correo electrónico</label>
              <input type="email" v-model="form.email" class="form-input" />
            </div>

            <div v-if="emailVerified" class="verification-alert">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="check-icon"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Email verificado correctamente
            </div>

            <button type="submit" class="btn btn-primary">GUARDAR</button>
          </form>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>Actualizar contraseña</h3>
            <p class="card-description">Asegura que tu cuenta esté usando una contraseña larga y aleatoria para mantener segura tu cuenta.</p>
          </div>

          <form @submit.prevent="updatePassword">
            <div class="form-group">
              <label>Contraseña actual</label>
              <input type="password" v-model="passwordForm.current" class="form-input" />
            </div>

            <div class="form-group">
              <label>Nueva contraseña</label>
              <input type="password" v-model="passwordForm.new" class="form-input" />
            </div>

            <div class="form-group">
              <label>Confirmar contraseña</label>
              <input type="password" v-model="passwordForm.confirm" class="form-input" />
            </div>

            <button type="submit" class="btn btn-primary">GUARDAR</button>
          </form>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>Eliminar cuenta</h3>
            <p class="card-description">
              Una vez que se elimina tu cuenta, todos sus recursos y datos se eliminarán permanentemente. Antes de eliminar tu cuenta, por favor descarga cualquier dato o información que desees conservar.
            </p>
          </div>

          <button @click="deleteAccount" type="button" class="btn btn-danger">ELIMINAR CUENTA</button>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import EncabezadoComponent from '@/components/Dashboard/EncabezadoComponent.vue';

// --- Lógica del formulario (Sin cambios) ---
const form = reactive({
  firstName: 'DANIEL',
  middleName: 'ENRIQUE',
  lastName: 'ROLON',
  secondLastName: 'BEDOYA',
  email: 'rolondaniel777@gmail.com'
});
const emailVerified = ref(true);
const passwordForm = reactive({ current: '', new: '', confirm: '' });
const saveProfile = () => { console.log('Guardar perfil'); };
const updatePassword = () => { console.log('Guardar password'); };
const deleteAccount = () => { confirm('¿Eliminar cuenta?'); };
</script>

<style scoped>
/* ESTRUCTURA PRINCIPAL 
  Usamos flexbox vertical para asegurar que el contenido gris ocupe todo el espacio sobrante
*/

.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* Ocupa al menos el 100% de la altura de la ventana */
}

/* Área del Header: Fondo blanco, flujo normal (no fixed) */
.header-area {
  background-color: #ffffff;
  width: 100%;
  flex-shrink: 0; /* Evita que el header se encoja */
}

/* Fondo gris para el contenido */
.content-background {
  background-color: #f3f4f6; /* El gris suave */
  flex-grow: 1;              /* Hace que este div crezca para llenar todo el espacio restante abajo */
  width: 100%;
  display: flex;             /* Para poder centrar el contenedor hijo */
  justify-content: center;   /* Centrado horizontal */
}

/* Contenedor que limita el ancho de las tarjetas */
.profile-container {
  width: 100%;
  max-width: 1000px;
  padding: 40px 20px; /* Espacio arriba/abajo y a los lados */
  box-sizing: border-box;
}

/* --- ESTILOS VISUALES (Igual que antes) --- */
.page-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 2rem;
  color: #111827;
}

.card {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  padding: 2rem;
  margin-bottom: 2rem;
  border: 1px solid #e5e7eb;
}

.card-header { margin-bottom: 1.5rem; }
.card-header h3 { font-size: 1.125rem; font-weight: 500; margin: 0 0 0.5rem 0; color: #111827; }
.card-description { font-size: 0.875rem; color: #6b7280; margin: 0; line-height: 1.5; }

.grid-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
@media (max-width: 640px) { .grid-row { grid-template-columns: 1fr; gap: 0; } }

.form-group { margin-bottom: 1.5rem; }
.form-group label { display: block; font-size: 0.875rem; font-weight: 500; color: #374151; margin-bottom: 0.5rem; }
.form-input {
  width: 100%; padding: 0.625rem 0.75rem; border: 1px solid #d1d5db; border-radius: 6px;
  font-size: 0.9rem; color: #111827; background-color: #fff; box-sizing: border-box;
}
.form-input:focus { outline: none; border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }

.verification-alert {
  display: flex; align-items: center; background-color: #ecfdf5; color: #065f46;
  padding: 0.75rem 1rem; border-radius: 6px; font-size: 0.875rem; font-weight: 500; margin-bottom: 1.5rem;
}
.check-icon { margin-right: 0.5rem; color: white; background: #34d399; border-radius: 50%; padding: 1px; width: 14px; height: 14px; flex-shrink: 0; }

.btn {
  display: inline-flex; justify-content: center; padding: 0.5rem 1rem; border: none; border-radius: 6px;
  font-size: 0.75rem; font-weight: 700; letter-spacing: 0.05em; cursor: pointer; text-transform: uppercase;
}
.btn-primary { background-color: #1f2937; color: white; }
.btn-primary:hover { background-color: #111827; }
.btn-danger { background-color: #dc2626; color: white; }
.btn-danger:hover { background-color: #b91c1c; }
</style>