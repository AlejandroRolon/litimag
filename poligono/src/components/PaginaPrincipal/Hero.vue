<template>
  <section id="inicio" class="hero">
    <video autoplay muted loop playsinline class="hero-video">
      <source src="@/assets/Video2.mp4" type="video/mp4">
    </video>
    <div class="hero-overlay"></div>
    <div class="container hero-content">
      <h1 class="hero-title">Polígono<br>Sierra Nevada<br>Campo de<br>Tiro y<br>Paintball</h1>
      <p class="hero-subtitle">Tu destino para la práctica responsable de tiro y actividades recreativas de paintball en Santa Marta.</p>
      <div class="hero-buttons">
        <button class="btn btn-white">Reserva Ahora</button>
        <button class="btn btn-outline-white">Conoce Más</button>
      </div>
    </div>
  </section>
</template>

<script>
/* eslint-disable vue/multi-word-component-names */
export default {
  name: 'Hero'
}
</script>

<style scoped>
/* Scoped styles if needed */
</style>
