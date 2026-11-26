<template>
  <nav class="navbar" ref="navbar">
    <div class="container nav-container">
      <div class="nav-logo">
        <img src="@/assets/LogoPoligono.webp" alt="Polígono Sierra Nevada" class="logo">
        <span class="logo-text">Polígono<br>Sierra<br>Nevada</span>
      </div>

      <button class="mobile-menu-toggle" @click="toggleMenu" aria-label="Toggle menu">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul class="nav-menu" :class="{ active: menuOpen }">
        <li><a href="#inicio" @click="scrollToSection('inicio'); closeMenu()" @click.prevent>Inicio</a></li>
        <li><a href="#servicios" @click="scrollToSection('servicios'); closeMenu()" @click.prevent>Servicios</a></li>
        <li><a href="#torneos" @click="scrollToSection('torneos'); closeMenu()" @click.prevent>Torneos</a></li>
        <li><a href="#rankings" @click="scrollToSection('rankings'); closeMenu()" @click.prevent>Rankings</a></li>
        <li><a href="#tarifas" @click="scrollToSection('tarifas'); closeMenu()" @click.prevent>Tarifas</a></li>
        <li><a href="#requisitos" @click="scrollToSection('requisitos'); closeMenu()" @click.prevent>Afiliarme</a></li>
        <li><a href="#como-llegar" @click="scrollToSection('como-llegar'); closeMenu()" @click.prevent>Cómo Llegar</a></li>
        <li><a href="#contacto" @click="scrollToSection('contacto'); closeMenu()" @click.prevent>Contacto</a></li>
      </ul>

      <div class="nav-actions">
        <button id="theme-toggle" class="theme-toggle" @click="toggleTheme" aria-label="Toggle dark mode">
          <svg class="sun-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="2"/>
            <line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <svg class="moon-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <RouterLink to="/login" class="btn btn-outline">
          Iniciar Sesión
        </RouterLink>

        <RouterLink to="/register" class="btn btn-primary">
          Registrarse
        </RouterLink>
      </div>
    </div>
  </nav>
</template>

<script>
/* eslint-disable vue/multi-word-component-names */
import { ref, onMounted, onUnmounted } from 'vue'

export default {
  name: 'Navbar',
  setup() {
    const menuOpen = ref(false)
    const htmlElement = ref(null)
    const navbar = ref(null)
    let lastScrollY = 0

    const toggleMenu = () => {
      menuOpen.value = !menuOpen.value
    }

    const closeMenu = () => {
      menuOpen.value = false
    }

    const scrollToSection = (sectionId) => {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }

    const toggleTheme = () => {
      const theme = htmlElement.value.getAttribute('data-theme')
      const newTheme = theme === 'light' ? 'dark' : 'light'
      htmlElement.value.setAttribute('data-theme', newTheme)
      localStorage.setItem('theme', newTheme)
    }

    const handleScroll = () => {
      if (!navbar.value) return

      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past 100px - hide navbar
        navbar.value.style.transform = 'translateY(-100%)'
      } else {
        // Scrolling up or at top - show navbar
        navbar.value.style.transform = 'translateY(0)'
      }

      lastScrollY = currentScrollY
    }

    onMounted(() => {
      htmlElement.value = document.documentElement
      const currentTheme = localStorage.getItem('theme') || 'light'
      htmlElement.value.setAttribute('data-theme', currentTheme)

      window.addEventListener('scroll', handleScroll)
    })

    onUnmounted(() => {
      window.removeEventListener('scroll', handleScroll)
    })

    return {
      menuOpen,
      toggleMenu,
      closeMenu,
      scrollToSection,
      toggleTheme,
      navbar
    }
  }
}
</script>

<style scoped>
/* Scoped styles if needed */

@media (max-width: 768px) {
  [data-theme="dark"] .nav-menu a {
    color: white;
  }
}

@media (min-width: 769px) {
  [data-theme="dark"] .nav-menu a {
    color: white;
  }
}
</style>
