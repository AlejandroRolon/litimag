<template>
  <section id="como-llegar" class="location">
    <div class="container">
      <h2 class="section-title">¿Cómo Llegar?</h2>
      <p class="section-subtitle">Encuentra fácilmente nuestras instalaciones</p>

      <div class="location-grid">
        <div class="location-info">
          <div class="location-header">
            <div class="location-icon">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="#2563eb"/>
              </svg>
            </div>
            <h3>Nuestra Ubicación</h3>
            <p>Te esperamos en el corazón de Santa Marta</p>
          </div>

          <div class="location-details">
            <div class="detail-item">
              <span class="detail-icon">📍</span>
              <div>
                <h4>Dirección</h4>
                <p>Km 7 vía Santa Marta - Gaira, Santa Marta, Colombia</p>
              </div>
            </div>

            <div class="detail-item">
              <span class="detail-icon">🚗</span>
              <div>
                <h4>En Vehículo</h4>
                <p>Aprox. 15 minutos desde el centro de Santa Marta</p>
              </div>
            </div>

            <div class="detail-item">
              <span class="detail-icon">🚌</span>
              <div>
                <h4>Transporte Público</h4>
                <p>Buses hacia Gaira - Parada Km 7</p>
              </div>
            </div>

            <div class="detail-item">
              <span class="detail-icon">🅿️</span>
              <div>
                <h4>Estacionamiento</h4>
                <p>Amplio parqueadero gratuito disponible</p>
              </div>
            </div>
          </div>
        </div>

        <div class="location-map">
          <div class="map-container">
            <img src="@/assets/MapaPoligono.png" alt="Mapa Polígono Sierra Nevada">
            <div class="map-overlay">
              <h4>Polígono Sierra Nevada</h4>
              <p>Km 7 vía Santa Marta - Gaira</p>
            </div>
          </div>
        <a href="https://maps.app.goo.gl/PwM28bXqQ1fteCgE9"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary btn-maps">
            <span>🗺️</span> Abrir en Google Maps
        </a>

          <p class="map-note">Haz clic para obtener direcciones paso a paso</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
/* eslint-disable vue/multi-word-component-names */
export default {
  name: 'Location'
}
</script>

<style scoped>
/* Scoped styles if needed */
</style>
