<template>
  <div class="verification-layout">
    
    <div class="page-header">
      <div class="big-check-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </div>
      <h1 class="page-title">Verificación de Carnet</h1>
      <p class="page-subtitle">Liga de Tiro Magdalena</p>
      
      <div class="verified-pill">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        Carnet Verificado
      </div>
    </div>

    <div class="verification-card">
      
      <div class="card-header">
        <div class="header-left">
          <h3>CARNET DE AFILIADO</h3>
          <span>Liga de Tiro Magdalena</span>
        </div>
        <div class="header-right">
          <span class="expiry-label">Vence:</span>
          <span class="expiry-date">31/12/2026</span>
        </div>
      </div>

      <div class="card-body">
        
        <div class="card-main-content">
          <div class="left-column">
            <div class="photo-container">
              <img src="@/assets/1750795981_Daniel_Rolon.jpg" alt="Foto Usuario" class="user-photo" />
            </div>
            
            <div class="badge-afiliado">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              AFILIADO
            </div>

            <div class="badge-subscription">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>
              SUSCRIPCIÓN ACTIVA
            </div>
          </div>

          <div class="right-column">
            <h3 class="section-title">Información de Identificación</h3>

            <div class="info-grid">
              <div class="info-item">
                <label>Nombre Completo</label>
                <div class="value-masked">D****L E*****E R***N B****A</div>
              </div>

              <div class="info-item">
                <label>CC</label>
                <div class="value-masked">10******40</div>
                <span class="privacy-note">Información protegida</span>
              </div>

              <div class="info-item">
                <label>Ciudad</label>
                <div class="value-text">Santa Marta</div>
              </div>

              <div class="info-item">
                <label>Club</label>
                <div class="value-text uppercase">CLUB SANTA MARTA</div>
              </div>

              <div class="info-item full-width">
                <label>Telefono</label>
                <div class="value-masked">*******89</div>
                <span class="privacy-note">Información protegida</span>
              </div>
            </div>
          </div>
        </div>

        <div class="alerts-section">
          <div class="alert-box success">
            <div class="alert-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <div class="alert-content">
              <strong>Sin Armas Registradas</strong>
              <p>Este usuario no tiene armas registradas en el sistema.</p>
            </div>
          </div>

          <div class="alert-box info">
            <div class="alert-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            </div>
            <div class="alert-content">
              <strong>Información de Privacidad</strong>
              <p>Esta es una vista pública con datos protegidos. Algunos campos han sido censurados por razones de privacidad. Para verificación oficial, contacte directamente con la Liga de Tiro Magdalena.</p>
            </div>
          </div>
        </div>

        <div class="card-footer-text">
          Verificado el 23/11/2025 20:41<br>
          Liga de Tiro Magdalena - Sistema de Verificación Digital
        </div>

      </div>
    </div>

    <div class="page-footer">
      <p>Este carnet ha sido verificado digitalmente mediante código QR</p>
      <div class="security-badges">
        <span class="sec-badge gray">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          Datos Protegidos
        </span>
        <span class="sec-badge green">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          Verificado
        </span>
        <span class="sec-badge blue">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>
          Suscripción Activa
        </span>
      </div>
    </div>

  </div>
</template>

<script setup>
// No se requiere lógica compleja para esta vista estática
// En un caso real, recibirías los datos por props o route params
</script>

<style scoped>
/* ================= LAYOUT GENERAL ================= */
.verification-layout {
  background-color: #eff6ff; /* Fondo azul muy claro */
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  color: #1e293b;
}

/* ================= 1. ENCABEZADO DE PÁGINA ================= */
.page-header {
  text-align: center;
  margin-bottom: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.big-check-icon {
  width: 50px;
  height: 50px;
  background-color: #2563eb;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 15px;
  box-shadow: 0 4px 6px rgba(37, 99, 235, 0.3);
}

.page-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin: 0;
  color: #0f172a;
}

.page-subtitle {
  color: #64748b;
  margin: 5px 0 15px 0;
}

.verified-pill {
  background-color: #dcfce7;
  color: #166534;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* ================= 2. TARJETA PRINCIPAL ================= */
.verification-card {
  background: white;
  width: 100%;
  max-width: 800px;
  border-radius: 16px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  overflow: hidden;
  margin-bottom: 40px;
}

/* Header de Tarjeta */
.card-header {
  background: linear-gradient(90deg, #2563eb 0%, #4f46e5 100%);
  color: white;
  padding: 20px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-left h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
}
.header-left span { font-size: 0.9rem; opacity: 0.9; }

.header-right { text-align: right; }
.expiry-label { display: block; font-size: 0.75rem; opacity: 0.8; }
.expiry-date { font-weight: 700; font-size: 1rem; }

/* Cuerpo de Tarjeta */
.card-body {
  padding: 30px;
}

.card-main-content {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 40px;
  margin-bottom: 30px;
}

/* Columna Izquierda (Foto) */
.left-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.photo-container {
  width: 140px;
  height: 160px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
  padding: 3px;
  background: white;
}
.user-photo { width: 100%; height: 100%; object-fit: cover; border-radius: 6px; }

.badge-afiliado {
  background-color: #dcfce7; color: #15803d;
  padding: 4px 12px; border-radius: 20px;
  font-size: 0.75rem; font-weight: 700;
  display: flex; align-items: center; gap: 4px;
}

.badge-subscription {
  background-color: #eff6ff; color: #1d4ed8;
  border: 1px solid #bfdbfe;
  padding: 4px 10px; border-radius: 20px;
  font-size: 0.7rem; font-weight: 700;
  display: flex; align-items: center; gap: 4px;
  white-space: nowrap;
}

/* Columna Derecha (Info) */
.section-title {
  margin: 0 0 20px 0;
  font-size: 1.1rem;
  color: #0f172a;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.info-item label {
  display: block;
  font-size: 0.8rem;
  color: #64748b;
  margin-bottom: 4px;
}

.value-masked {
  font-family: monospace; /* Para que los asteriscos se vean bien */
  font-weight: 600;
  color: #334155;
  font-size: 1rem;
}

.value-text {
  font-weight: 600;
  color: #0f172a;
  font-size: 0.95rem;
}

.uppercase { text-transform: uppercase; }

.privacy-note {
  display: block;
  font-size: 0.7rem;
  color: #94a3b8;
  margin-top: 2px;
}

.full-width { grid-column: 1 / -1; }

/* Sección de Alertas */
.alerts-section {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.alert-box {
  border-radius: 8px;
  padding: 15px;
  display: flex;
  gap: 15px;
  align-items: flex-start;
}

/* Estilo Alerta Verde */
.alert-box.success {
  background-color: #f0fdf4;
  border: 1px solid #dcfce7;
}
.alert-box.success .alert-icon { color: #16a34a; }
.alert-box.success strong { color: #14532d; display: block; margin-bottom: 2px; font-size: 0.9rem;}
.alert-box.success p { color: #15803d; margin: 0; font-size: 0.85rem; }

/* Estilo Alerta Azul */
.alert-box.info {
  background-color: #eff6ff;
  border: 1px solid #dbeafe;
}
.alert-box.info .alert-icon { color: #3b82f6; }
.alert-box.info strong { color: #1e3a8a; display: block; margin-bottom: 2px; font-size: 0.9rem;}
.alert-box.info p { color: #1e40af; margin: 0; font-size: 0.85rem; line-height: 1.4; }

/* Footer Interno */
.card-footer-text {
  margin-top: 30px;
  text-align: center;
  font-size: 0.75rem;
  color: #94a3b8;
  line-height: 1.5;
}

/* ================= 3. PIE DE PÁGINA FINAL ================= */
.page-footer {
  text-align: center;
}

.page-footer p {
  color: #64748b;
  font-size: 0.85rem;
  margin-bottom: 15px;
}

.security-badges {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
}

.sec-badge {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
}

.sec-badge.gray { background-color: #f1f5f9; color: #475569; }
.sec-badge.green { background-color: #dcfce7; color: #166534; }
.sec-badge.blue { background-color: #dbeafe; color: #1e40af; }

/* ================= RESPONSIVE ================= */
@media (max-width: 640px) {
  .card-main-content {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .left-column {
    margin-bottom: 20px;
  }

  .info-grid {
    grid-template-columns: 1fr; /* Una sola columna en datos */
    text-align: left;
  }
}
</style>