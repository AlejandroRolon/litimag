<template>
  <div class="app-layout">
    
    <div class="header-area">
      <EncabezadoComponent />
    </div>

    <div class="content-background">
      <div class="card-container">
        
        <div class="page-header">
          <h2 class="main-title">Mi Carnet Digital</h2>
          <p class="sub-title">Liga de Tiro Magdalena</p>
        </div>

        <div class="digital-card">
          
          <div class="card-top-bar">
            <div class="top-left">
              <h3>CARNET DE AFILIADO</h3>
              <span>Liga de Tiro Magdalena</span>
            </div>
            <div class="top-right">
              <span class="expiry-label">Vence:</span>
              <span class="expiry-date">{{ userData.expiryDate }}</span>
            </div>
          </div>

          <div class="card-body">
            
            <div class="col-photo">
              <div class="photo-frame">
                <img src="@/assets/1750795981_Daniel_Rolon.jpg" alt="Foto de Perfil" class="profile-img" />
              </div>
              <div class="status-badge">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="check-icon"><polyline points="20 6 9 17 4 12"></polyline></svg>
                AFILIADO
              </div>
            </div>

            <div class="col-info">
              <h4 class="section-title">Información Personal</h4>
              
              <div class="info-group">
                <label>Nombre Completo</label>
                <div class="info-value highlight-name">{{ userData.fullName }}</div>
              </div>

              <div class="info-group">
                <label>CC</label>
                <div class="info-value">{{ userData.cc }}</div>
              </div>

              <div class="info-group">
                <label>Ciudad</label>
                <div class="info-value">{{ userData.city }}</div>
              </div>

              <div class="info-group">
                <label>Club</label>
                <div class="info-value uppercase">{{ userData.club }}</div>
              </div>

              <div class="info-group">
                <label>Teléfono</label>
                <div class="info-value">{{ userData.phone }}</div>
              </div>
            </div>

            <div class="col-qr">
              <h4 class="section-title center">Código QR</h4>
              <div class="qr-frame">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Example" alt="QR Code" />
              </div>
              <p class="qr-help">Escanea para verificar identidad</p>
            </div>
          </div>

          <div class="card-footer-details">
            <div class="footer-row">
              <div class="footer-col">
                <p><strong>Email:</strong> {{ userData.email }}</p>
                <p><strong>Fecha de Nacimiento:</strong> {{ userData.dob }}</p>
              </div>
              <div class="footer-col right-align">
                <p><strong>Profesión:</strong> {{ userData.profession }}</p>
                <p><strong>Tipo de Sangre:</strong> {{ userData.bloodType }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="action-buttons">
          <router-link to="/profile" class="btn btn-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="btn-icon"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            Ver/Editar Perfil
          </router-link>

            <router-link to="/carnet-verificacion" class="btn btn-outline">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="btn-icon"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            Ver Versión Pública
          </router-link>

          <router-link to="/dashboard" class="btn btn-outline">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="btn-icon"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            Volver al Dashboard
          </router-link>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import EncabezadoComponent from '@/components/Dashboard/EncabezadoComponent.vue';

// Simulación de datos (tal cual la imagen)
const userData = reactive({
  fullName: 'DANIEL ENRIQUE ROLON BEDOYA',
  cc: '1004425240',
  city: 'Santa Marta',
  club: 'CLUB SANTA MARTA',
  phone: '3215568489',
  expiryDate: '31/12/2026',
  email: 'rolondaniel777@gmail.com',
  dob: '04/03/2003',
  profession: 'Estudiante',
  bloodType: 'O+'
});

</script>

<style scoped>
/* ================= ESTRUCTURA PRINCIPAL ================= */
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

.header-area {
  width: 100%;
  flex-shrink: 0;
  background: white;
}

.content-background {
  background-color: #eff6ff; /* Un azul muy muy pálido, casi blanco (Blue-50) */
  background: linear-gradient(to bottom, #eff6ff 0%, #e0f2fe 100%); /* Opcional: degradado sutil */
  flex-grow: 1;
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 40px 20px;
}

.card-container {
  width: 100%;
  max-width: 950px; /* Ancho para escritorio */
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* ================= TÍTULOS EXTERNOS ================= */
.page-header {
  text-align: center;
  margin-bottom: 30px;
}

.main-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
}

.sub-title {
  font-size: 1rem;
  color: #64748b;
  margin-top: 5px;
}

/* ================= LA TARJETA (DIGITAL CARD) ================= */
.digital-card {
  background: white;
  width: 100%;
  border-radius: 16px;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
  overflow: hidden; /* Para que el header azul respete el borde redondeado */
  margin-bottom: 30px;
}

/* Header Azul */
.card-top-bar {
  background-color: #3b82f6; /* Azul brillante (Tailwind Blue-500) */
  background: linear-gradient(90deg, #2563eb 0%, #4f46e5 100%); /* Degradado moderno */
  color: white;
  padding: 20px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.top-left h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.top-left span {
  font-size: 0.9rem;
  opacity: 0.9;
  display: block;
  margin-top: 2px;
}

.top-right {
  text-align: right;
}

.expiry-label {
  font-size: 0.8rem;
  display: block;
  opacity: 0.8;
}

.expiry-date {
  font-size: 1.1rem;
  font-weight: 700;
}

/* Cuerpo de la Tarjeta */
.card-body {
  padding: 30px;
  display: grid;
  grid-template-columns: 200px 1fr 200px; /* 3 Columnas: Foto | Info | QR */
  gap: 30px;
}

/* Columna Foto */
.col-photo {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.photo-frame {
  width: 140px;
  height: 160px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  margin-bottom: 15px;
}

.profile-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.status-badge {
  background-color: #dcfce7; /* Verde claro */
  color: #166534; /* Verde oscuro */
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* Columna Info */
.col-info {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.section-title {
  font-size: 1rem;
  color: #1e293b;
  margin: 0 0 10px 0;
  font-weight: 600;
}

.section-title.center {
  text-align: center;
}

.info-group label {
  display: block;
  font-size: 0.8rem;
  color: #94a3b8; /* Gris claro para etiquetas */
  margin-bottom: 2px;
}

.info-value {
  font-size: 0.95rem;
  color: #334155;
  font-weight: 500;
}

.info-value.highlight-name {
  font-size: 1.1rem;
  font-weight: 700;
  color: #0f172a;
  text-transform: uppercase;
}

.info-value.uppercase {
  text-transform: uppercase;
}

/* Columna QR */
.col-qr {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.qr-frame {
  padding: 10px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: white;
  margin-bottom: 10px;
}

.qr-frame img {
  width: 120px;
  height: 120px;
  display: block;
}

.qr-help {
  font-size: 0.75rem;
  color: #64748b;
  text-align: center;
  margin: 0;
}

/* Footer de la tarjeta */
.card-footer-details {
  border-top: 1px solid #e2e8f0;
  padding: 20px 30px;
  background-color: #f8fafc; /* Gris muy muy claro */
}

.footer-row {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.footer-col p {
  margin: 4px 0;
  font-size: 0.85rem;
  color: #475569;
}

.footer-col strong {
  color: #334155;
  font-weight: 600;
}

.right-align {
  text-align: right;
}

/* ================= BOTONES DE ACCIÓN ================= */
.action-buttons {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  justify-content: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 24px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
  gap: 8px;
}

.btn-icon {
  width: 18px;
  height: 18px;
}

/* Botón Primario (Azul) */
.btn-primary {
  background-color: #4f46e5;
  color: white;
  border: none;
  box-shadow: 0 4px 6px -1px rgba(79, 70, 229, 0.2);
}

.btn-primary:hover {
  background-color: #4338ca;
}

/* Botón Outline (Blanco con borde) */
.btn-outline {
  background-color: white;
  color: #334155;
  border: 1px solid #cbd5e1;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}

.btn-outline:hover {
  background-color: #f8fafc;
  border-color: #94a3b8;
}

/* ================= RESPONSIVE ================= */
@media (max-width: 850px) {
  .card-body {
    grid-template-columns: 1fr; /* Una sola columna en móviles */
    text-align: center;
    gap: 20px;
  }

  .col-photo, .col-info, .col-qr {
    align-items: center;
  }
  
  .col-info {
    text-align: center;
  }

  .footer-row {
    flex-direction: column;
    text-align: center;
    gap: 10px;
  }
  
  .right-align {
    text-align: center;
  }
}
</style>