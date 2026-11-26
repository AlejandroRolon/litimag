<template>
  <section id="requisitos" class="requirements">
    <div class="container requirements-container">
      <div class="requirements-content">
        <h2>Requisitos para Afiliación</h2>
        <p class="requirements-subtitle">Documentación necesaria para unirse a nuestros clubes</p>

        <ul class="requirements-list">
          <li>
            <span class="req-icon">📷</span>
            <span>Foto tamaño cédula</span>
          </li>
          <li>
            <span class="req-icon">📄</span>
            <span>Copia de documento de identidad</span>
          </li>
          <li>
            <span class="req-icon">📋</span>
            <span>Copia de afiliación a EPS</span>
          </li>
          <li>
            <span class="req-icon">👨‍👩‍👧‍👦</span>
            <span>Para menores: autorización de padres y acompañamiento de adulto</span>
          </li>
          <li>
            <span class="req-icon">📝</span>
            <span>Diligenciar formularios correspondientes</span>
          </li>
        </ul>

        <button class="btn btn-primary btn-lg">Solicitar Afiliación</button>
        <p class="requirements-note">Al hacer clic serás redirigido al inicio de sesión para continuar con tu afiliación</p>
      </div>

      <div class="requirements-image">
        <img src="@/assets/Instalaciones.webp" alt="Instalaciones Profesionales">
        <div class="image-overlay">
          <h3>Instalaciones Profesionales</h3>
          <p>Equipamiento de última generación y áreas seguras para la práctica responsable.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
/* eslint-disable vue/multi-word-component-names */
export default {
  name: 'Requirements'
}
</script>

<style scoped>
/* Scoped styles if needed */
</style>
