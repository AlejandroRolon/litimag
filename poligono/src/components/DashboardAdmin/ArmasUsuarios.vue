<template>
  <div class="page-container">
    <EncabezadoAdmin />

    <div class="main-content">
      
      <div class="main-card">
        
        <div class="owner-header">
          
          <div class="owner-details-info">
            <img :src="owner.avatar" alt="Avatar del Propietario" class="owner-avatar">
            
            <div class="info-text">
              <h3 class="owner-name">Armas de {{ owner.name }}</h3>
              <p class="owner-email">{{ owner.email }}</p>
              
              <div class="owner-metadata">
                <span class="badge badge-success">{{ owner.status }}</span>
                <span class="document-info">{{ owner.documentType }} {{ owner.documentNumber }}</span>
              </div>
            </div>
          </div>
          
          <div class="owner-actions">
            <button class="btn-profile" @click="viewProfile">
              <svg class="icon" viewBox="0 0 24 24" style="width: 1em; height: 1em;"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg> Ver Perfil
            </button>
            <button class="btn-all-weapons" @click="viewAllWeapons">
              <svg class="icon" viewBox="0 0 24 24" style="width: 1em; height: 1em;"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg> Todas las Armas
            </button>
          </div>
        </div>

        <div class="weapon-list-section">
          
          <div class="list-header">
            <h4 class="list-title">Lista de Armas Registradas ({{ weapons.length }})</h4>
            <button class="btn-register-new" @click="registerNewWeapon">
              <svg class="icon" viewBox="0 0 24 24" style="width: 1em; height: 1em;"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg> Registrar Nueva Arma
            </button>
          </div>

          <div class="table-container">
            <div class="table-row header">
              <div class="col-type">TIPO</div>
              <div class="col-brand">MARCA</div>
              <div class="col-serial">NÚMERO DE SERIE</div>
              <div class="col-caliber">CALIBRE</div>
              <div class="col-date">REGISTRADO</div>
              <div class="col-actions">ACCIONES</div>
            </div>

            <div v-for="(weapon, index) in weapons" :key="index" class="table-row item">
              
              <div class="col-type">
                <span class="type-badge badge-pistola">{{ weapon.type }}</span>
              </div>

              <div class="col-brand">{{ weapon.brand }}</div>

              <div class="col-serial">{{ weapon.serial }}</div>

              <div class="col-caliber">{{ weapon.caliber }}</div>
              
              <div class="col-date">{{ weapon.registeredDate }}</div>

              <div class="col-actions actions-group">
                <button class="btn-action btn-edit" title="Editar"><svg viewBox="0 0 24 24" style="width: 1em; height: 1em;"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>

                <button class="btn-action btn-detail" title="Detalle" @click="$router.push('/detalleArma')">
                  <svg viewBox="0 0 24 24" style="width: 1em; height: 1em;">
                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                  </svg>
                </button>

                <button class="btn-action btn-delete" title="Eliminar" @click="deleteWeapon(index)"><svg viewBox="0 0 24 24" style="width: 1em; height: 1em;"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
              </div>
            </div>
            
            <div v-if="weapons.length === 0" class="no-results">
              Este usuario no tiene armas registradas.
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



// Datos simulados (mock data) para el propietario
const owner = reactive({
  avatar: 'URL_DE_IMAGEN_DE_PERFIL_AQUI', 
  name: 'ABRAHAM ELIAS SARQUIS LUNA',
  email: 'sarquitecto6383@gmail.com',
  documentType: 'CC',
  documentNumber: '85271400',
  status: 'Afiliado',
});

// Datos simulados (mock data) para la lista de armas del usuario
const weapons = reactive([
  { 
    id: 1,
    type: 'PISTOLA', 
    brand: 'Córdoba', 
    serial: '23C03559', 
    caliber: '9mm', 
    registeredDate: '07/10/2025' 
  },
  // Si deseas simular más armas para la lista:
  /*
  { 
    id: 2,
    type: 'REVOLVER', 
    brand: 'INDUMIL', 
    serial: 'JK78493A', 
    caliber: '38', 
    registeredDate: '15/12/2025' 
  },
  */
]);

// Métodos de acción
const viewProfile = () => {
 router.push('/detalleUsuario');
};

const viewAllWeapons = () => {

   router.push('/usuarios/armas');
};

const registerNewWeapon = () => {
  router.push('/registroArmas')
};

const deleteWeapon = (index) => {
  weapons.splice(index, 1);
};



// En una aplicación real, los botones de editar/eliminar
// llamarían a funciones con el ID del arma:
// const editWeapon = (weaponId) => { ... }
// const deleteWeapon = (weaponId) => { ... }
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
  max-width: 1200px;
  margin: 0 auto;
}

.main-card {
  background: white;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

/* --- BLOQUE SUPERIOR: DATOS DEL PROPIETARIO --- */
.owner-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 25px 25px 20px 25px;
  border-bottom: 1px solid #eee;
  gap: 20px;
}

.owner-details-info {
  display: flex;
  align-items: center;
  gap: 15px;
  flex-grow: 1;
}

.owner-avatar {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #fff;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
}

.owner-name {
  font-size: 1.1rem;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.owner-email {
  font-size: 0.85rem;
  color: #666;
  margin: 0;
}

.owner-metadata {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 5px;
  font-size: 0.8rem;
}

.document-info {
  color: #777;
  font-weight: 500;
}

/* Badges */
.badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.badge-success {
  background-color: #f0f9eb; 
  color: #52c41a;
}

/* Botones del Header */
.owner-actions {
  display: flex;
  gap: 10px;
}

.btn-profile, .btn-all-weapons {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
}

.btn-profile {
  background-color: #007bff; /* Azul */
  color: white;
}

.btn-all-weapons {
  background-color: #f8f9fa; /* Gris claro */
  color: #6c757d;
  border: 1px solid #dee2e6;
}

/* --- BLOQUE INFERIOR: LISTA DE ARMAS --- */
.weapon-list-section {
  padding: 0 25px 25px 25px;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.list-title {
  font-size: 1rem;
  font-weight: 600;
  color: #555;
}

.btn-register-new {
  background-color: #2ecc71; /* Verde */
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
}

/* Tabla (CSS Grid) */
.table-container {
  overflow-x: auto;
}

.table-row {
  display: grid;
  /* Proporciones de las columnas de la tabla (ajustadas al diseño) */
  grid-template-columns: 1.5fr 1.5fr 1.8fr 1fr 1.5fr 1fr; 
  padding: 10px 0;
  align-items: center;
}

.table-row.header {
  font-size: 0.7rem;
  font-weight: 700;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 0 0 10px 0;
  border-bottom: 2px solid #f0f0f0;
}

.table-row.item {
  font-size: 0.85rem;
  color: #555;
  border-bottom: 1px solid #f0f0f0;
}

.table-row.item:hover {
  background-color: #fafafa;
}

/* Badge Tipo de Arma */
.type-badge {
  display: inline-block;
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.badge-pistola { 
  background-color: #e6f7ff; 
  color: #108ee9; 
}

/* Acciones */
.actions-group {
  display: flex;
  gap: 5px;
  justify-content: center;
}

.btn-action {
  background: transparent;
  border: none;
  font-size: 1rem;
  cursor: pointer;
  padding: 5px;
  line-height: 1;
}

.btn-action:hover {
  opacity: 0.7;
}

.no-results {
  text-align: center;
  padding: 30px;
  color: #999;
  font-size: 1rem;
}

/* Responsive */
@media (max-width: 900px) {
  .owner-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .owner-details-info {
    flex-direction: column;
  }

  .info-text, .owner-metadata {
    text-align: center;
  }

  .owner-actions {
    width: 100%;
    justify-content: center;
  }
  
  .table-row.header {
    display: none;
  }
  
  .table-row {
    grid-template-columns: 1fr;
    gap: 5px;
    border-bottom: 2px solid #ddd;
    padding: 15px;
  }

  .actions-group {
    justify-content: flex-start;
  }
}


</style>
