<template>
  <div class="dashboard-wrapper">
    <EncabezadoAdmin />

    <main class="main-content">
      <div class="page-header">
        <div class="header-text">
          <h1>Detalle de Afiliación</h1>
        </div>
      </div>

      <section class="detail-section">
        <div class="request-main-header">
          <div class="user-info">
            <h2>{{ request.fullName }}</h2>
            <div class="meta-info">
              <span>{{ request.email }}</span>
              <span>• Solicitud: {{ request.solicitudDate }}</span>
              <span>• {{ request.club }}</span>
            </div>
          </div>
          <span :class="['status-badge', request.status.toLowerCase()]">
            {{ request.status }}
          </span>
        </div>
        
        <div class="content-grid">
          
          <div class="main-column">
            
            <div class="card info-card">
              <h3 class="card-title">
                <span class="icon icon-person"></span> Información Personal
              </h3>
              <div class="card-body">
                <div class="data-group">
                  <span class="label">Primer Nombre</span>
                  <span class="value">{{ request.personal.firstName }}</span>
                </div>
                <div class="data-group">
                  <span class="label">Segundo Nombre</span>
                  <span class="value">{{ request.personal.middleName }}</span>
                </div>
                <div class="data-group">
                  <span class="label">Primer Apellido</span>
                  <span class="value">{{ request.personal.lastName }}</span>
                </div>
                <div class="data-group">
                  <span class="label">Segundo Apellido</span>
                  <span class="value">{{ request.personal.secondLastName }}</span>
                </div>
                <div class="data-group">
                  <span class="label">Tipo de Documento</span>
                  <span class="value">{{ request.personal.docType }}</span>
                </div>
                <div class="data-group">
                  <span class="label">Número de Documento</span>
                  <span class="value">{{ request.personal.docNumber }}</span>
                </div>
                <div class="data-group">
                  <span class="label">Fecha de Nacimiento</span>
                  <span class="value">{{ request.personal.birthDate }} ({{ request.personal.age }} años)</span>
                </div>
                <div class="data-group">
                  <span class="label">Lugar de Nacimiento</span>
                  <span class="value">{{ request.personal.birthPlace }}</span>
                </div>
                <div class="data-group">
                  <span class="label">Profesión</span>
                  <span class="value">{{ request.personal.profession }}</span>
                </div>
                <div class="data-group">
                  <span class="label">Sexo</span>
                  <span class="value">{{ request.personal.sex }}</span>
                </div>
                <div class="data-group">
                  <span class="label">Tipo de Sangre</span>
                  <span class="value">{{ request.personal.bloodType }}</span>
                </div>
              </div>
            </div>

            <div class="card info-card">
              <h3 class="card-title">
                <span class="icon icon-location"></span> Contacto y Ubicación
              </h3>
              <div class="card-body">
                <div class="data-group">
                  <span class="label">Teléfono</span>
                  <span class="value">{{ request.contact.phone }}</span>
                </div>
                <div class="data-group">
                  <span class="label">EPS</span>
                  <span class="value">{{ request.contact.eps }}</span>
                </div>
                <div class="data-group">
                  <span class="label">País</span>
                  <span class="value">{{ request.contact.country }}</span>
                </div>
                <div class="data-group">
                  <span class="label">Departamento</span>
                  <span class="value">{{ request.contact.department }}</span>
                </div>
                <div class="data-group">
                  <span class="label">Ciudad</span>
                  <span class="value">{{ request.contact.city }}</span>
                </div>
                <div class="data-group">
                  <span class="label">Dirección</span>
                  <span class="value">{{ request.contact.address }}</span>
                </div>
                <div class="data-group">
                  <span class="label">El banco</span>
                  <span class="value">{{ request.contact.bank }}</span>
                </div>
              </div>
            </div>
            
          </div>
          
          <div class="sidebar-column">
            
            <div class="card summary-card success-bg">
              <h3 class="card-title">
                <span class="icon icon-check"></span> Resumen
              </h3>
              <div class="card-body">
                <div class="summary-group">
                  <span class="label">ID Afiliación</span>
                  <span class="value">#{{ request.summary.affiliationID }}</span>
                </div>
                <div class="summary-group">
                  <span class="label">Menor de edad</span>
                  <span class="value">{{ request.summary.minor ? 'Sí' : 'No' }}</span>
                </div>
                <div class="summary-group">
                  <span class="label">Club</span>
                  <span class="value">{{ request.summary.club }}</span>
                </div>
                <div class="summary-group">
                  <span class="label">Registro armas</span>
                  <span class="value">{{ request.summary.weaponRegister ? 'Sí' : 'No' }}</span>
                </div>
              </div>
            </div>
            
            <div class="card arms-card success-bg">
              <h3 class="card-title">
                <span class="icon icon-gun"></span> Armas a Registrar ({{ request.arms.length }})
              </h3>
              <div class="card-body">
                <div class="arm-item" v-for="(arm, index) in request.arms" :key="index">
                  <div class="arm-label">Arma #{{ index + 1 }}</div>
                  <div class="arm-details">
                    <div class="detail-line">
                      <span class="label">MARCA</span>
                      <span class="value">{{ arm.brand }}</span>
                    </div>
                    <div class="detail-line">
                      <span class="label">CALIBRE</span>
                      <span class="value">{{ arm.caliber }}</span>
                    </div>
                    <div class="detail-line">
                      <span class="label">CANTIDAD</span>
                      <span class="value">{{ arm.quantity }}</span>
                    </div>
                    <div class="detail-line">
                      <span class="label">TIPO</span>
                      <span class="value">{{ arm.type }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="card note-card approved-bg">
                <div class="note-content">
                    <span class="icon icon-approved"></span>
                    <p>Registradas: Inicialmente fueron registradas {{ request.note.registeredCount }} armas, pero al solicitar la afiliación se ajustó la afiliación.</p>
                </div>
            </div>

            <div class="card documents-card">
              <h3 class="card-title">
                <span class="icon icon-documents"></span> Documentos Adjuntos
              </h3>
              <div class="card-body">
                <div class="document-item" v-for="(doc, index) in request.documents" :key="index">
                  <div :class="['doc-details', doc.color + '-bg']">
                    <span class="doc-name">{{ doc.name }}</span>
                    <span class="doc-desc">{{ doc.description }}</span>
                    <button :class="['btn-document', doc.color]" @click="viewDocument(doc.name)">
                      <span class="icon icon-eye"></span> {{ doc.buttonText }}
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div class="request-footer">
         <router-link to="/afiliaciones" custom v-slot="{ navigate }">
  <button class="btn-back" @click="navigate">
    <span class="icon icon-arrow-left"></span> Volver al Listado
  </button>
</router-link>

          <p class="footer-note">
            <span class="icon icon-info-circle"></span> Esta afiliación ya ha sido procesada y no se puede modificar
          </p>
        </div>

      </section>
    </main>
  </div>
</template>

<script>
import EncabezadoAdmin from './EncabezadoAdmin.vue'; // Asegúrate de que la ruta sea correcta

export default {
  name: "DetalleAfiliacion",
  components: {
    EncabezadoAdmin,
  },
  data() {
    return {
      request: {
        // Datos principales
        id: 1,
        fullName: "Abraham Elias Sarquis Luna",
        email: "sarquisctos3@gmail.com",
        solicitudDate: "07/10/2025 09:04",
        club: "CLUB SANTA MARIA",
        status: "Aprobado", 

        // 1. Información Personal
        personal: {
          firstName: "Abraham",
          middleName: "Elias",
          lastName: "Sarquis",
          secondLastName: "Luna",
          docType: "CC",
          docNumber: "85'275'988",
          birthDate: "06/03/1983",
          age: 42,
          birthPlace: "El banco Magdalena",
          profession: "Arquitecto",
          sex: "Masculino",
          bloodType: "A+",
        },

        // 2. Contacto y Ubicación
        contact: {
          phone: "313 7484 549",
          eps: "Mutual ser eps",
          country: "Colombia",
          department: "Magdalena",
          city: "El banco",
          address: "Calle 34 #17-49",
          bank: "Bancolombia", 
        },

        // 3. Resumen
        summary: {
          affiliationID: "812",
          minor: false,
          club: "CLUB SANTA MARTA",
          weaponRegister: true, 
        },

        // 4. Armas
        arms: [
          { type: "PISTOLA", brand: "CZ 75 SP-01", caliber: "9MM", quantity: 1 }
        ],
        
        // 5. Nota
        note: {
            registeredCount: 1,
        },

        // 6. Documentos
        documents: [
          { name: "Documento de Identidad", description: "CC - 85'275'988", buttonText: "Ver Documento", color: "blue" },
          { name: "Fotografía Tipo Cédula", description: "para identificación personal", buttonText: "Ver Foto", color: "green" },
          { name: "Documento EPS", description: "Mutual ser eps", buttonText: "Ver Documento", color: "red" },
        ],
      },
    };
  },
  methods: {
    viewDocument(docName) {
      alert(`Abriendo documento: ${docName}`);
      // Aquí iría la lógica para abrir/descargar el documento
    },
    goBackToList() {
      console.log("Navegando de vuelta al listado de afiliaciones.");
      // Aquí iría la lógica de Vue Router: this.$router.push('/afiliaciones');
    },
  },
};
</script>

<style scoped>
/* Estilos globales y base */
@import url('https://fonts.bunny.net/css?family=figtree:400,500,600,700&display=swap');

* { 
    margin: 0; 
    padding: 0; 
    box-sizing: border-box; 
}
.dashboard-wrapper {
  background-color: #F3F4F6;
  font-family: 'Figtree', sans-serif;
  min-height: 100vh;
}

.main-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 30px;
}

/* --- ENCABEZADO DE PÁGINA (Título) --- */
.page-header {
  margin-bottom: 25px;
}

.header-text h1 {
  font-size: 24px;
  font-weight: 700;
  color: #111827;
  margin: 0;
}

/* --- SECTION DETAIL --- */
.detail-section {
    padding-bottom: 50px; 
}

/* --- MAIN HEADER (Nombre y Estado) --- */
.request-main-header {
    background-color: #FFFFFF;
    border-radius: 8px 8px 0 0;
    padding: 20px 25px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #E5E7EB;
}

.user-info h2 {
    font-size: 20px;
    font-weight: 700;
    color: #111827;
    margin-bottom: 4px;
}

.meta-info span {
    font-size: 13px;
    color: #6B7280;
    margin-right: 15px;
}

/* Badge de Estado (Reutilizado) */
.status-badge {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 9999px;
    font-weight: 600;
    font-size: 12px;
    text-transform: uppercase;
    white-space: nowrap;
}
.status-badge.aprobado {
  background-color: #DCFCE7;
  color: #15803D;
}
.status-badge.pendiente {
  background-color: #FEF3C7;
  color: #B45309;
}
.status-badge.rechazado {
  background-color: #FEE2E2; 
  color: #DC2626; 
}

/* --- CONTENT GRID (Layout de dos columnas) --- */
.content-grid {
    display: grid;
    grid-template-columns: 2fr 1fr; 
    gap: 20px;
    padding-top: 20px;
}

.main-column {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.sidebar-column {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

/* --- ESTILOS DE TARJETAS (CARDS) --- */
.card {
    background-color: #FFFFFF;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    overflow: hidden;
}

.card-title {
    font-size: 16px;
    font-weight: 600;
    color: #111827;
    padding: 15px 25px;
    display: flex;
    align-items: center;
    border-bottom: 1px solid #E5E7EB;
}

/* Estilos de los íconos */
.icon {
    display: inline-block;
    width: 18px;
    height: 18px;
    margin-right: 10px;
    background-repeat: no-repeat;
    background-size: contain;
    background-position: center;
}

/* Íconos para títulos de cards */
.info-card .card-title .icon { color: #3B82F6; } /* Azul para info/contacto */
.summary-card .card-title .icon,
.arms-card .card-title .icon,
.note-content .icon { color: #15803D; } /* Verde para resumen/armas/aprobado */
.documents-card .card-title .icon { color: #374151; } /* Gris para documentos */


/* --- DEFINICIÓN DE ÍCONOS SVG (Usando Base64 para simulación) --- */

/* Nota: En producción, usar una librería de íconos o archivos SVG dedicados es mejor. */
/* Icono Persona (👤) */
.icon-person { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%233B82F6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'%3E%3C/path%3E%3Ccircle cx='12' cy='7' r='4'%3E%3C/circle%3E%3C/svg%3E"); }
/* Icono Ubicación (📍) */
.icon-location { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%233B82F6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z'%3E%3C/path%3E%3Ccircle cx='12' cy='10' r='3'%3E%3C/circle%3E%3C/svg%3E"); }
/* Icono Check (✅) */
.icon-check { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2315803D' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='20 6 9 17 4 12'%3E%3C/polyline%3E%3C/svg%3E"); }
/* Icono Gun (🔫) - Arma */
.icon-gun { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2315803D' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 17L19 3'/%3E%3Cpath d='M12 2L15 5'/%3E%3Cpath d='M7 15L10 18'/%3E%3Cpath d='M10 9L9 10'/%3E%3Cpath d='M13 12L12 13'/%3E%3Cpath d='M15 15L14 16'/%3E%3Cpath d='M18 18L17 19'/%3E%3Cpath d='M4 22L20 22'/%3E%3C/svg%3E"); }
/* Icono Approved (✔️) */
.icon-approved { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2315803D' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='M8 11.857l3 3 5-5'/%3E%3C/svg%3E"); }
/* Icono Documentos (📄) */
.icon-documents { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23374151' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/%3E%3Cpolyline points='14 2 14 8 20 8'/%3E%3Cline x1='16' y1='13' x2='8' y2='13'/%3E%3Cline x1='16' y1='17' x2='8' y2='17'/%3E%3C/svg%3E"); }
/* Icono Ojo (👁️) - Ver */
.icon-eye { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z'/%3E%3Ccircle cx='12' cy='12' r='3'/%3E%3C/svg%3E"); }
/* Icono Flecha Izquierda (⬅️) - Volver */
.icon-arrow-left { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23374151' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='19' y1='12' x2='5' y2='12'/%3E%3Cpolyline points='12 19 5 12 12 5'/%3E%3C/svg%3E"); }
/* Icono Info Circle (ℹ️) */
.icon-info-circle { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23F59E0B' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cline x1='12' y1='16' x2='12' y2='12'/%3E%3Cline x1='12' y1='8' x2='12.01' y2='8'/%3E%3C/svg%3E"); }

/* (Resto de estilos de cards, grupos de datos, resumen, armas, etc., se mantienen igual) */

/* Card: Info Personal y Contacto (Layout de 2 columnas internas) */
.info-card .card-body {
    padding: 20px 25px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px 30px;
}

.data-group {
    display: flex;
    flex-direction: column;
}

.data-group .label {
    font-size: 12px;
    font-weight: 500;
    color: #6B7280;
    margin-bottom: 2px;
}

.data-group .value {
    font-size: 14px;
    font-weight: 600;
    color: #1F2937;
}

/* Card: Resumen y Armas (Fondo de color) */
.summary-card, .arms-card {
    border: 1px solid #DCFCE7; 
}

.summary-card.success-bg .card-title,
.arms-card.success-bg .card-title {
    background-color: #DCFCE7; 
    color: #15803D; 
    border-bottom: 1px solid #A7F3D0;
}

.summary-card .card-body {
    padding: 15px 25px;
}

.summary-group {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid #F3F4F6;
}

.summary-group:last-child {
    border-bottom: none;
}

.summary-group .label {
    font-size: 13px;
    color: #4B5563;
}

.summary-group .value {
    font-size: 13px;
    font-weight: 600;
    color: #1F2937;
}

/* Armas a Registrar */
.arms-card .card-body {
    padding: 10px 25px 20px;
}

.arm-item {
    margin-top: 15px;
    padding-top: 10px;
    border-top: 1px dashed #A7F3D0;
}

.arm-item:first-child {
    margin-top: 0;
    padding-top: 0;
    border-top: none;
}

.arm-label {
    font-weight: 700;
    font-size: 12px;
    color: #15803D;
    margin-bottom: 5px;
}

.arm-details {
    display: grid;
    grid-template-columns: 1fr 1fr; 
    gap: 8px 15px;
    font-size: 12px;
}

.detail-line .label {
    font-weight: 500;
    color: #6B7280;
    margin-right: 5px;
}

.detail-line .value {
    font-weight: 600;
    color: #1F2937;
}


/* Card: Nota */
.note-card {
    background-color: #F0FDF4; 
    padding: 15px;
    border: 1px solid #BBF7D0;
}
.note-content {
    display: flex;
    align-items: center;
}
.note-content .icon {
    font-size: 20px;
    margin-right: 10px;
    flex-shrink: 0;
}
.note-content p {
    font-size: 13px;
    color: #15803D;
    line-height: 1.4;
}

/* Card: Documentos Adjuntos */
.documents-card .card-body {
    padding: 10px 25px 25px;
}

.document-item {
    margin-top: 15px;
}

.doc-details {
    padding: 15px;
    border-radius: 6px;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden; 
    min-height: 70px;
}

/* Fondos de color para documentos */
.blue-bg {
    background-color: #EFF6FF; 
    border: 1px solid #BFDBFE;
}
.green-bg {
    background-color: #F0FDF4; 
    border: 1px solid #BBF7D0;
}
.red-bg {
    background-color: #FEF2F2; 
    border: 1px solid #FECACA;
}

.doc-name {
    font-size: 14px;
    font-weight: 700;
    color: #1F2937;
    margin-bottom: 2px;
}

.doc-desc {
    font-size: 12px;
    color: #4B5563;
}

.btn-document {
    position: absolute;
    right: 15px;
    top: 50%;
    transform: translateY(-50%);
    padding: 8px 15px;
    border: none;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
}

.btn-document .icon {
    width: 14px;
    height: 14px;
    margin-right: 5px;
    /* Ajusta el color de relleno (stroke) del SVG del ojo para que sea blanco en este caso */
    /* Para el ojo, forzamos el stroke a blanco en el SVG, ya que el color del botón es sólido */
}


/* Estilos de botones de documento */
.btn-document.blue {
    background-color: #3B82F6;
    color: #FFFFFF;
}
.btn-document.blue:hover {
    background-color: #2563EB;
}

.btn-document.green {
    background-color: #10B981;
    color: #FFFFFF;
}
.btn-document.green:hover {
    background-color: #059669;
}

.btn-document.red {
    background-color: #EF4444;
    color: #FFFFFF;
}
.btn-document.red:hover {
    background-color: #DC2626;
}

/* --- FOOTER DE ACCIONES --- */
.request-footer {
    padding: 20px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #E5E7EB;
    margin-top: 20px;
}

.btn-back {
    background-color: #E5E7EB;
    color: #374151;
    padding: 10px 18px;
    border: none;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s;
    display: flex;
    align-items: center;
}

.btn-back .icon {
    width: 16px;
    height: 16px;
    margin-right: 8px;
    /* Para la flecha, forzamos el stroke a gris para que coincida con el texto */
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23374151' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='19' y1='12' x2='5' y2='12'/%3E%3Cpolyline points='12 19 5 12 12 5'/%3E%3C/svg%3E");
}

.btn-back:hover {
    background-color: #D1D5DB;
}

.footer-note {
    font-size: 12px;
    color: #6B7280;
    display: flex;
    align-items: center;
}

.footer-note .icon {
    width: 14px;
    height: 14px;
    margin-right: 5px;
    /* Para el info-circle, forzamos el stroke a amarillo para que coincida con el diseño */
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23F59E0B' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cline x1='12' y1='16' x2='12' y2='12'/%3E%3Cline x1='12' y1='8' x2='12.01' y2='8'/%3E%3C/svg%3E");
}


/* --- MEDIA QUERIES (Móvil y Tablet) --- */
@media (max-width: 992px) {
    .main-content {
        padding: 20px 15px;
    }

    /* La cuadrícula de contenido pasa a ser una sola columna */
    .content-grid {
        grid-template-columns: 1fr;
    }

    .request-main-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
    }

    .user-info {
        width: 100%;
    }

    .info-card .card-body {
        grid-template-columns: 1fr; 
        gap: 15px;
    }
    
    .arm-details {
        grid-template-columns: 1fr; 
    }

    .btn-document {
        position: static;
        transform: none;
        margin-top: 10px;
        width: 100%; 
        justify-content: center;
    }
    
    .doc-details {
        min-height: auto;
    }
    
    .request-footer {
        flex-direction: column;
        gap: 15px;
        align-items: flex-start;
    }
    
    .btn-back {
        width: 100%;
        justify-content: center;
    }
}
</style>