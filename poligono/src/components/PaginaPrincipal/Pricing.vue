<template>
  <section id="tarifas" class="pricing">
    <div class="container">
      <h2 class="section-title">Nuestras Tarifas</h2>
      <p class="section-subtitle">Precios accesibles para todos</p>

      <div class="pricing-grid">
        <div class="price-card">
          <div class="price-icon">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="8" r="4" stroke="white" stroke-width="2"/>
              <path d="M6 21C6 17.134 8.686 14 12 14C15.314 14 18 17.134 18 21" stroke="white" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>Entrada Individual</h3>
          <div class="price">$50.000</div>
          <ul class="price-features">
            <li>✓ Acceso completo</li>
            <li>✓ Equipamiento básico</li>
          </ul>
        </div>

        <div class="price-card">
          <div class="price-icon">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="9" cy="7" r="3" stroke="white" stroke-width="2"/>
              <circle cx="15" cy="10" r="3" stroke="white" stroke-width="2"/>
              <path d="M4 20C4 17 6 15 9 15C10 15 10.5 15.2 11 15.5" stroke="white" stroke-width="2" stroke-linecap="round"/>
              <path d="M13 20C13 17.2 14.8 15 17 15C19.2 15 21 17.2 21 20" stroke="white" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>Grupos Pequeños</h3>
          <div class="price">$25.000</div>
          <ul class="price-features">
            <li>✓ Por persona (1-19)</li>
            <li>✓ Descuento grupal</li>
          </ul>
        </div>

        <div class="price-card">
          <div class="price-icon">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="7" cy="7" r="2.5" stroke="white" stroke-width="2"/>
              <circle cx="17" cy="7" r="2.5" stroke="white" stroke-width="2"/>
              <circle cx="12" cy="13" r="2.5" stroke="white" stroke-width="2"/>
              <path d="M3 19C3 17 4.5 15.5 6.5 15.5C7 15.5 7.5 15.6 8 15.8" stroke="white" stroke-width="2" stroke-linecap="round"/>
              <path d="M21 19C21 17 19.5 15.5 17.5 15.5C17 15.5 16.5 15.6 16 15.8" stroke="white" stroke-width="2" stroke-linecap="round"/>
              <path d="M9 22C9 20 10.3 18.5 12 18.5C13.7 18.5 15 20 15 22" stroke="white" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>Grupos Grandes</h3>
          <div class="price">$20.000</div>
          <ul class="price-features">
            <li>✓ Por persona (20+)</li>
            <li>✓ Máximo descuento</li>
          </ul>
        </div>

        <div class="price-card">
          <div class="price-icon">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="white" stroke-width="2"/>
              <path d="M12 8L14 11H10L12 8Z" fill="white"/>
              <rect x="10" y="11" width="4" height="5" fill="white"/>
            </svg>
          </div>
          <h3>Certificación</h3>
          <div class="price">$350.000</div>
          <ul class="price-features">
            <li>✓ Manejo completo</li>
            <li>✓ Certificado oficial</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
/* eslint-disable vue/multi-word-component-names */
export default {
  name: 'Pricing'
}
</script>

<style scoped>
/* Scoped styles if needed */
</style>
