<template>
  <section id="torneos" class="tournaments">
    <div class="container">
      <h2 class="section-title">
        <span class="trophy-icon">🏆</span> Torneos Activos
      </h2>
      <p class="section-subtitle">¡Únete a la competencia y demuestra tu habilidad!</p>

      <div class="tournament-box">
        <div class="no-tournaments">
          <div class="calendar-icon">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 2V5M16 2V5M3.5 9.09H20.5M21 8.5V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V8.5C3 5.5 4.5 3.5 8 3.5H16C19.5 3.5 21 5.5 21 8.5Z" stroke="#94a3b8" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M15.6947 13.7H15.7037M15.6947 16.7H15.7037M11.9955 13.7H12.0045M11.9955 16.7H12.0045M8.29431 13.7H8.30329M8.29431 16.7H8.30329" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="6" y1="6" x2="18" y2="18" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>No hay torneos activos en este momento</h3>
          <p>Estamos preparando emocionantes competencias para ti. ¡No te pierdas ningún torneo!</p>
        </div>

        <div class="register-notification">
          <div class="notification-icon">🔔</div>
          <h4>¡Regístrate para ser notificado!</h4>
          <p>Crea tu cuenta y recibe notificaciones automáticas cuando abramos nuevos torneos.</p>
          <button class="btn btn-primary">Registrarse Gratis</button>
        </div>

        <div class="expectations">
          <h4><span class="info-icon">ℹ️</span> ¿Qué puedes esperar?</h4>
          <div class="expectations-grid">
            <div class="expectation-item">
              <span class="icon">🏆</span> Torneos regulares de tiro
            </div>
            <div class="expectation-item">
              <span class="icon">🎁</span> Premios atractivos
            </div>
            <div class="expectation-item">
              <span class="icon">🤝</span> Competencia amigable
            </div>
            <div class="expectation-item">
              <span class="icon">🏅</span> Ranking de campeones
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
/* eslint-disable vue/multi-word-component-names */
export default {
  name: 'Tournaments'
}
</script>

<style scoped>
/* Scoped styles if needed */
</style>
