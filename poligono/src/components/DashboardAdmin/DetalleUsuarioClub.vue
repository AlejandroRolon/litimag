<template>
  <div class="user-details-page">
    <EncabezadoAdmin />

    <div class="user-details-container">
      <div class="action-header-bar">
        <h1 class="page-title">Detalles del Usuario</h1>
        <div class="action-buttons">
          <router-link to="/carnetUsuario" style="text-decoration: none;">
  <button class="btn-action btn-carnet" @click="viewCarnet">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      style="margin-right: 5px"
    >
      <rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect>
      <path d="M16 3H8"></path>
      <line x1="8" y1="3" x2="8" y2="7"></line>
      <line x1="16" y1="3" x2="16" y2="7"></line>
    </svg>
    VER CARNET
  </button>
</router-link>

          <router-link to="/editarUsuario" class="btn-action btn-edit" @click="editUser">EDITAR USUARIO</router-link>
          <button class="btn-action btn-volver" @click="goBack">
            VOLVER
          </button>
        </div>
      </div>
      <div class="content-grid">
        <div class="sidebar-info">
          <img
            :src="userData.avatar"
            alt="Foto del Usuario"
            class="user-avatar"
          />
          <h2 class="user-name">
            {{ userData.nombreCompleto.toUpperCase() }}
          </h2>
          <p class="user-email">{{ userData.email }}</p>

          <div
            :class="[
              'subscription-status',
              userData.estadoSuscripcion.toLowerCase(),
            ]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              style="margin-right: 5px; min-width: 20px"
            >
              <path
                d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
              ></path>
              <line x1="12" y1="9" x2="12" y2="13"></line>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
            <p>
              Estado de Suscripción
              <span class="status-detail">{{
                userData.estadoSuscripcion
              }}</span>
              <span class="status-date">{{ userData.fechaVencimiento }}</span>
            </p>
          </div>
        </div>

        <div class="main-sections single-card-container">
          <section class="info-section personal-info">
            <h3 class="card-title personal-title">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0f59c9"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="margin-right: 8px"
              >
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              Información Personal
            </h3>
            <div class="info-grid">
              <div class="detail-item full-row">
                <span class="label">Nombre Completo</span>
                <span class="value">{{ userData.nombreCompleto }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Email</span>
                <span class="value">{{ userData.email }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Tipo de Documento</span>
                <span class="value">{{ userData.tipoDocumento }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Número de Documento</span>
                <span class="value">{{ userData.numeroDocumento }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Teléfono</span>
                <span class="value">{{ userData.telefono }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Género</span>
                <span class="value">{{ userData.genero }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Fecha de Nacimiento</span>
                <span class="value"
                  >{{ userData.fechaNacimiento }} ({{ userData.edad }} años)</span
                >
              </div>
              <div class="detail-item">
                <span class="label">Lugar de Nacimiento</span>
                <span class="value">{{ userData.lugarNacimiento }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Ocupación</span>
                <span class="value">{{ userData.ocupacion }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Tipo de Sangre (RH)</span>
                <span class="value">{{ userData.tipoSangre }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Ciudad</span>
                <span class="value">{{ userData.ciudad }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Estado de Afiliación</span>
                <span class="value"
                  ><span class="status-badge affiliated">{{
                    userData.estadoAfiliacion
                  }}</span></span
                >
              </div>
              <div class="detail-item full-row">
                <span class="label">Dirección</span>
                <span class="value">{{ userData.direccion }}</span>
              </div>
            </div>
          </section>

          <section class="info-section system-info">
            <h3 class="card-title">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#6c757d"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="margin-right: 8px"
              >
                <circle cx="12" cy="12" r="3"></circle>
                <path
                  d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33 1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82 1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
                ></path>
              </svg>
              Información del Sistema
            </h3>
            <div class="info-grid system-grid">
              <div class="detail-item">
                <span class="label">ID de Usuario</span>
                <span class="value">{{ userData.systemInfo.id }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Fecha de Registro</span>
                <span class="value">{{ userData.systemInfo.fechaRegistro }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Última Actualización</span>
                <span class="value">{{
                  userData.systemInfo.ultimaActualizacion
                }}</span>
              </div>
            </div>
          </section>

          <section class="info-section clubs-info">
            <h3 class="card-title clubs-title">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#4caf50"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="margin-right: 8px"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              Clubes Asociados
            </h3>

            <div
              v-for="club in userData.clubesAsociados"
              :key="club.id"
              class="club-item"
            >
              <span class="club-name-value">{{ club.nombre }}</span>
              <span class="club-detail-value">{{ club.detalle }}</span>
              <span class="club-date"
                >Asociado desde {{ club.fechaAsociacion }}</span
              >
            </div>

            <div v-if="userData.clubesAsociados.length === 0" class="no-clubs">
              Este usuario no pertenece a ningún club.
            </div>
          </section>

          <section class="info-section weapons-info">
            <div class="weapons-header">
              <h3 class="card-title weapons-title">
                <svg
                  v-if="userData.registroArmas.length > 0"
                  xmlns="http://www.w3.org/2000/svg"
                  class="weapon-icon-alert"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#dc3545"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  style="margin-right: 8px"
                >
                  <path
                    d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
                  ></path>
                  <line x1="12" y1="9" x2="12" y2="13"></line>
                  <line x1="12" y1="17" x2="12.01" y2="17"></line>
                </svg>
                <svg
                  v-else
                  xmlns="http://www.w3.org/2000/svg"
                  class="weapon-icon-gun"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#dc3545"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  style="margin-right: 8px"
                >
                  <path
                    d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
                  ></path>
                </svg>
                Registro de Armas ({{ userData.registroArmas.length }})
              </h3>
              <button
                v-if="userData.registroArmas.length > 0"
                class="btn-action btn-register-weapon-top btn-primary-weapon"
                @click="registerWeapon(false)"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  style="margin-right: 5px"
                >
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                Registrar Arma
              </button>
            </div>
            
            <div v-if="userData.registroArmas.length === 0" class="no-weapons">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="weapon-icon-placeholder"
                width="80"
                height="80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M19 12H5"></path>
                <path d="M5 12l2-4"></path>
                <path d="M5 12l2 4"></path>
                <path d="M7 8h10l-1 4-1 4H7"></path>
                <path d="M17 12h-2"></path>
                <path d="M15 12h-2"></path>
              </svg>
              <p>Este usuario no tiene armas registradas</p>

              <router-link to="/registroArmas" style="text-decoration: none;">
              <button
                class="btn-action btn-register-weapon btn-primary-weapon btn-register-weapon-top-right"
                @click="registerWeapon(true)"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  style="margin-right: 5px"
                >
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                Registrar Arma
              </button>
            </router-link>


              <router-link to="/registroArmas" style="text-decoration: none;">
                <button
                  class="btn-action btn-register-weapon btn-primary-weapon"
                  @click="registerWeapon(true)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    style="margin-right: 5px"
                  >
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                  Registrar Primera Arma
                </button>
              </router-link>

            </div>

            <div v-else class="weapons-list">
              <p class="placeholder-text-list">
                (Lista de armas registradas iría aquí, una por una)
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import EncabezadoAdmin from './EncabezadoAdmin.vue'; // Asegúrate de que la ruta sea correcta
import { useRouter } from 'vue-router';

const router = useRouter();
// --- Datos Simulados del Usuario ---
const userData = reactive({
  // Sidebar Info
  nombreCompleto: 'ADRIAN ARTURO SOLANO DECASTRO',
  email: 'adriansolanodc@gmail.com',
  // He cambiado la URL de la imagen de prueba para que coincida con la imagen de tu captura
  avatar: '/path/to/image_2e1ab5.png',
  estadoSuscripcion: 'EXPIRADO',
  fechaVencimiento: 'Expiró hace 1315 días el 22/10/2022',

  // Personal Info
  tipoDocumento: 'CC',
  numeroDocumento: '1.123.810.480',
  telefono: '3128055879',
  genero: 'Masculino',
  fechaNacimiento: '01/10/1987',
  edad: 38,
  lugarNacimiento: 'BARRANCAS GUAJIRA',
  ocupacion: 'COMERCIANTE',
  tipoSangre: 'A+',
  ciudad: 'No especificado',
  estadoAfiliacion: 'Afiliado',
  direccion: 'B # 9 - 95',

  // System Info
  systemInfo: {
    id: 75,
    fechaRegistro: '05/06/2025 12:10',
    ultimaActualizacion: '19/06/2025 19:06',
  },

  // Clubes Asociados
  clubesAsociados: [
    {
      id: 1,
      nombre: 'CLUB DE TIRO A.N.L',
      detalle: 'Club importado desde CSV',
      fechaAsociacion: '05/06/2025',
    },
  ],

  // Registro de Armas:
  // *** CAMBIA ESTO PARA PROBAR ***
  // Array vacío (0 armas) = Muestra el placeholder grande.
  // Array con datos (1+ armas) = Muestra el botón superior y el título de alerta.
  registroArmas: [],
  // registroArmas: [ { id: 1, modelo: 'Glock 17', serial: 'ABC1234' } ], 
});

// --- Métodos de Acción ---

const goBack = () => {
  router.push('/usuarios/gestion');
};

const viewCarnet = () => {

};

const editUser = () => {
  // En Vue Router: router.push(`/usuarios/${userData.systemInfo.id}/editar`)
};

const registerWeapon = () => {

  // Lógica de navegación o modal para el registro de armas
};
</script>

<style scoped>
/* --- GENERAL PAGE STYLES --- */
.user-details-page {
  background-color: #f7f9fc;
  min-height: 100vh;
}



.user-details-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* --- HEADER Y BOTONES DE ACCIÓN --- */
.action-header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.page-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.action-buttons {
  display: flex;
  gap: 10px;
}

.btn-action {
  padding: 8px 16px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.7rem;
  font-weight: 600;
  transition: background-color 0.2s;
  display: flex;
  align-items: center;
  text-transform: uppercase;
}

.btn-carnet {
  background-color: #0f59c9; /* Azul */
  color: white;
}
.btn-carnet:hover {
  background-color: #0056b3;
}

.btn-edit {
  background-color: #183a66; /* Azul Oscuro/Gris Oscuro */
  color: white;
  text-decoration: none;
}
.btn-edit:hover {
  background-color: #13277e;
}

.btn-volver {
  background-color: #6c757d; /* Gris oscuro */
  color: white;
}
.btn-volver:hover {
  background-color: #5a6268;
}

/* --- CONTENT GRID LAYOUT --- */
.content-grid {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 20px;
}

/* --- SIDEBAR INFO (Columna Izquierda) --- */
.sidebar-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: transparent;
  border-radius: 8px;
  box-shadow: none;
}

.user-avatar {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 15px;
  border: 3px solid #eee;
}

.user-name {
  font-size: 1.1rem;
  font-weight: 700;
  color: #333;
  text-align: center;
  margin: 0;
  line-height: 1.3;
}

.user-email {
  font-size: 0.85rem;
  color: #6c757d;
  margin-bottom: 20px;
  text-align: center;
}

/* Estado de Suscripción */
.subscription-status {
  width: 100%;
  padding: 15px;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: 500;
  display: flex;
  align-items: flex-start;
  margin-top: 10px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.subscription-status p {
  margin: 0;
  line-height: 1.4;
}

.subscription-status.expirado {
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

.subscription-status.expirado svg {
  stroke: #721c24;
}

.status-detail {
  display: block;
  font-weight: 700;
  text-transform: uppercase;
  margin-top: 3px;
}

.status-date {
  display: block;
  font-size: 0.8rem;
  font-weight: 400;
}

/* --- MAIN SECTIONS (Columna Derecha) --- */
.main-sections.single-card-container {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.info-section {
  padding-top: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee; /* EL DIVISOR */
}

.info-section:first-child {
  padding-top: 0;
}

.info-section:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.card-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin-top: 0;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
}

/* Iconos de las secciones */
.personal-title svg {
  stroke: #0f59c9;
}
.weapons-title svg {
  stroke: #dc3545; /* Rojo de error/alerta */
}
.clubs-title svg {
  stroke: #4caf50;
}
.system-info .card-title svg {
  stroke: #6c757d;
}

/* Información Personal y Sistema Grid */
.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px 20px;
}

.label {
  display: block;
  font-size: 0.8rem;
  color: #888;
  font-weight: 500;
  text-transform: uppercase;
  margin-bottom: 2px;
}

.value {
  font-size: 0.95rem;
  color: #333;
  font-weight: 500;
}

.full-row {
  grid-column: 1 / -1;
}

.status-badge {
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 600;
}

.affiliated {
  background-color: #e6fff0;
  color: #28a745;
}

.system-grid {
  grid-template-columns: repeat(3, 1fr);
}

/* Clubes Asociados */
.clubs-title {
  margin-bottom: 10px;
}

.club-item {
  padding: 10px 0;
  border-bottom: 1px dashed #eee;
  display: flex;
  flex-direction: column;
}

.club-item:last-child {
  border-bottom: none;
}

.club-name-value {
  font-weight: 600;
  color: #333;
  font-size: 0.95rem;
}

.club-detail-value,
.club-date {
  font-size: 0.85rem;
  color: #6c757d;
}

.no-clubs {
  padding: 10px 0;
  color: #888;
  font-style: italic;
  font-size: 0.9rem;
}

/* --- Registro de Armas con el nuevo botón --- */
.weapons-info {
  padding-top: 20px;
  padding-bottom: 0;
  border-bottom: none;
  position: relative;
}

/* Contenedor para alinear el título y el botón superior */
.weapons-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.weapons-title {
  margin-bottom: 0;
}

/* Estilo para el ícono de la pistola en el título */
.weapon-icon-alert, .weapon-icon-gun {
  stroke: #dc3545; /* Rojo */
}

.no-weapons {
  text-align: center;
  padding: 30px 0;
}

.weapon-icon-placeholder {
  /* Icono de pistola grande y gris en estado 0 armas */
  width: 80px; 
  height: 80px;
  opacity: 0.3;
  margin-bottom: 10px;
  stroke: #888;
}

.no-weapons p {
  color: #888;
  font-size: 0.95rem;
  margin-bottom: 15px;
}

/* Botón grande para registrar la primera arma */
.btn-register-weapon {
  padding: 10px 15px;
  border: none;
  border-radius: 5px;
  font-weight: 600;
  cursor: pointer;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
}

/* Estilo para el botón de registrar arma en la parte superior (más pequeño) */
.btn-register-weapon-top {
  padding: 8px 12px;
  font-size: 0.85rem;
  font-weight: 600;
}

.btn-primary-weapon {
  background-color: #28a745; /* Verde para acción principal */
  color: white;
}

.btn-primary-weapon:hover {
  background-color: #1e7e34;
}

.btn-register-weapon-top-right {
  position: absolute;
  top: 20px;
  right: 20px;
}

.placeholder-text-list {
  text-align: center;
  color: #666;
  padding: 10px 0;
}

/* --- RESPONSIVE ADJUSTMENTS --- */
@media (max-width: 992px) {
  .page-title {
    font-size: 1.5rem;
  }
  .content-grid {
    grid-template-columns: 1fr;
  }

  .sidebar-info {
    flex-direction: row;
    text-align: left;
    padding: 20px;
    align-items: flex-start;
    gap: 20px;
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  .user-avatar {
    width: 80px;
    height: 80px;
    margin-bottom: 0;
  }

  .user-name,
  .user-email {
    text-align: left;
  }

  .user-name {
    margin-top: 5px;
  }

  .name-email-container {
    display: flex;
    flex-direction: column;
  }

  .subscription-status {
    width: auto;
    margin-top: 0;
    margin-left: auto;
  }

  .action-header-bar {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .action-buttons {
    width: 100%;
    flex-wrap: wrap;
    justify-content: flex-start;
  }
  
  /* Ajuste para el botón superior de registro de arma en móvil */
  .weapons-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
  }
  .btn-register-weapon-top {
      width: 100%;
  }
}

@media (max-width: 600px) {
  .user-details-container {
    padding: 10px;
  }
  
  .btn-action {
    flex-grow: 1;
    padding: 8px 10px;
    font-size: 0.8rem;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .system-grid {
    grid-template-columns: 1fr;
  }
}
</style>
