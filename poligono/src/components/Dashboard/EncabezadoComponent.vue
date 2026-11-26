<template>
  <header class="main-header">
    <div class="header-container">
      <div class="header-left">
        <div class="logo-placeholder">
          <img src="@/assets/LogoPoligono.webp" alt="Polígono Sierra Nevada" class="logo" />
        </div>

        <!-- Hamburger menu button for mobile -->
        <button class="hamburger-btn" @click="toggleMobileMenu" aria-label="Toggle navigation menu" :aria-expanded="isMobileMenuOpen.toString()">
          <span :class="{'hamburger-line': true, 'open': isMobileMenuOpen}"></span>
          <span :class="{'hamburger-line': true, 'open': isMobileMenuOpen}"></span>
          <span :class="{'hamburger-line': true, 'open': isMobileMenuOpen}"></span>
        </button>

        <!-- Navigation menu -->
        <nav class="main-nav" :class="{ 'mobile-open': isMobileMenuOpen }">
          <ul v-show="isMobileMenuOpen || isDesktop">
<li v-for="(item, index) in menuLinks" :key="index" :class="{ 'border-bottom': item.to === '/reservar' }">
  <router-link
    :to="item.to"
    active-class="active"
    :class="{ 'text-only': !item.svgPath }"
    class="main-nav-link"
    @click="isMobileMenuOpen = false"
  >
    <svg
      v-if="item.svgPath"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      class="icon-nav"
    >
      <template v-if="typeof item.svgPath === 'string'">
        <path fill-rule="evenodd" :d="item.svgPath" clip-rule="evenodd" />
      </template>
      <template v-else>
        <path v-for="(d, idx) in item.svgPath" :key="idx" :d="d" />
      </template>
    </svg>
    <span>{{ item.name }}</span>
  </router-link>
</li>

            <!-- Perfil label -->
            <li v-show="isMobileMenuOpen" class="menu-label border-bottom" style="display: flex; align-items: center; gap: 50px;">
              Perfil
              <span class="user-info-group" style="display:flex; align-items:center; gap: 6px;">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 24 24" 
                  fill="currentColor" 
                  class="icon user-icon-mobile"
                  aria-hidden="true">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M18.685 19.097A9.723 9.723 0 0021.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 003.065 7.097A9.716 9.716 0 0012 21.75a9.716 9.716 0 006.685-2.653zm-12.54-1.285A7.486 7.486 0 0112 15a7.486 7.486 0 015.855 2.812A8.224 8.224 0 0112 20.25a8.224 8.224 0 01-5.855-2.438zM15.75 9a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
                <span class="user-name-mobile">{{ userName }}</span>
              </span>
            </li>
            <!-- User info under Perfil -->
            <li v-show="isMobileMenuOpen">
              <router-link to="/profile" class="main-nav-link" @click="isMobileMenuOpen = false">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="dropdown-icon">
                  <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd" />
                </svg>
                Mi perfil
              </router-link>
            </li>
            <li v-show="isMobileMenuOpen">
              <router-link to="/logout" class="main-nav-link" @click="isMobileMenuOpen = false">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="dropdown-icon">
                  <path fill-rule="evenodd" d="M7.5 3.75A1.5 1.5 0 006 5.25v13.5a1.5 1.5 0 001.5 1.5h6a1.5 1.5 0 001.5-1.5V15a.75.75 0 011.5 0v3.75a3 3 0 01-3 3h-6a3 3 0 01-3-3V5.25a3 3 0 013-3h6a3 3 0 013 3V9A.75.75 0 0115 9V5.25a1.5 1.5 0 00-1.5-1.5h-6zm10.72 4.72a.75.75 0 011.06 0l3 3a.75.75 0 010 1.06l-3 3a.75.75 0 11-1.06-1.06l1.72-1.72H9a.75.75 0 010-1.5h10.94l-1.72-1.72a.75.75 0 010-1.06z" clip-rule="evenodd" />
                </svg>
                Cerrar sesión
              </router-link>
            </li>
          </ul>
        </nav>
      </div>

      <div class="header-right user-profile" @click="toggleDropdown" v-show="isDesktop">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          class="icon user-icon"
        >
          <path
            fill-rule="evenodd"
            d="M18.685 19.097A9.723 9.723 0 0021.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 003.065 7.097A9.716 9.716 0 0012 21.75a9.716 9.716 0 006.685-2.653zm-12.54-1.285A7.486 7.486 0 0112 15a7.486 7.486 0 015.855 2.812A8.224 8.224 0 0112 20.25a8.224 8.224 0 01-5.855-2.438zM15.75 9a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
            clip-rule="evenodd"
          />
        </svg>
        <span class="user-name">{{ userName }}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          class="icon-xs"
        >
          <path
            fill-rule="evenodd"
            d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z"
            clip-rule="evenodd"
          />
        </svg>

        <transition name="fade">
          <div v-if="isDropdownOpen" class="user-dropdown">
            <ul>
              <li>
                <router-link to="/profile" class="main-nav-link" @click="isDropdownOpen = false">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    class="dropdown-icon"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Mi perfil
                </router-link>
              </li>
              <li>
                <a href="#">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="dropdown-icon"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M7.5 3.75A1.5 1.5 0 006 5.25v13.5a1.5 1.5 0 001.5 1.5h6a1.5 1.5 0 001.5-1.5V15a.75.75 0 011.5 0v3.75a3 3 0 01-3 3h-6a3 3 0 01-3-3V5.25a3 3 0 013-3h6a3 3 0 013 3V9A.75.75 0 0115 9V5.25a1.5 1.5 0 00-1.5-1.5h-6zm10.72 4.72a.75.75 0 011.06 0l3 3a.75.75 0 010 1.06l-3 3a.75.75 0 11-1.06-1.06l1.72-1.72H9a.75.75 0 010-1.5h10.94l-1.72-1.72a.75.75 0 010-1.06z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Cerrar sesión
                </a>
              </li>
            </ul>
          </div>
        </transition>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: "EncabezadoComponent",
  data() {
    return {
      userName: "DANIEL ENRIQUE ROLON BEDOYA",
      isDropdownOpen: false,
      isMobileMenuOpen: false,
      menuLinks: [
        {
          name: "Inicio",
          to: "/dashboard",
          svgPath:
            "M9.293 2.293a1 1 0 011.414 0l7 7A1 1 0 0117 11h-1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-3a1 1 0 00-1-1H9a1 1 0 00-1 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-6H3a1 1 0 01-.707-1.707l7-7z",
        },
        {
          name: "Torneos",
          to: "/torneos",
          svgPath:
            "M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 00-.584.859 6.753 6.753 0 006.138 5.6 6.73 6.73 0 002.743 1.346A6.707 6.707 0 019.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 00-2.25 2.25c0 .414.336.75.75.75h14.25c.414 0 .75-.336.75-.75a2.25 2.25 0 00-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 01-1.112-3.173 6.73 6.73 0 002.743-1.347 6.753 6.753 0 006.139-5.6.75.75 0 00-.585-.858 47.077 47.077 0 00-3.07-.543V2.62a.75.75 0 00-.658-.744 49.22 49.22 0 00-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 00-.657.744zm0 2.629c0 1.196.312 2.32.857 3.294A5.266 5.266 0 013.16 5.337a45.6 45.6 0 012.006-.343v.256zm13.5 0v-.256c.674.1 1.343.214 2.006.343a5.265 5.265 0 01-2.863 3.207 6.72 6.72 0 00.857-3.294z",
        },
        {
          name: "Ranking",
          to: "/ranking",
          svgPath:
            "M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z",
        },
        {
          name: "Mis Torneos",
          to: "/mis-torneos",
          svgPath: null,
        },
        {
          name: "Reservar",
          to: "/reservar",
          svgPath: [
            "M12.75 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM7.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM8.25 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM9.75 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM10.5 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM12.75 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM14.25 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 13.5a.75.75 0 100-1.5.75.75 0 000 1.5z",
            "M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 3v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V7.5a3 3 0 013-3H6V3a.75.75 0 01.75-.75zm13.5 9a1.5 1.5 0 00-1.5-1.5H5.25a1.5 1.5 0 00-1.5 1.5v7.5a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-7.5z",
          ],
        },
      ],
      isDesktop: window.innerWidth >= 769
    };
  },
  methods: {
    toggleDropdown() {
      this.isDropdownOpen = !this.isDropdownOpen;
    },
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen;
      if (!this.isMobileMenuOpen) {
        this.isDropdownOpen = false; // cerrar dropdown si se cierra el menu movil
      }
    },
    handleResize() {
      this.isDesktop = window.innerWidth >= 769;
      if (this.isDesktop) {
        this.isMobileMenuOpen = false;
        this.isDropdownOpen = false; // Cerrar dropdown al cambiar a escritorio
      }
    }
  },
  mounted() {
    window.addEventListener("resize", this.handleResize);
  },
  beforeUnmount() {
    window.removeEventListener("resize", this.handleResize);
  }
};
</script>

<style scoped>
@import url('https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap');

.logo {
  width: 24px;
  height: 24px;
}

/* --- Header --- */
.main-header {
  background-color: #ffffff;
  padding: 0 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
  max-width: 1200px;
  margin: 0 auto;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 30px;
}

.logo-placeholder {
  display: flex;
  align-items: center;
  color: #666666;
}

.main-nav ul {
  display: flex;
  list-style: none;
  gap: 25px;
  padding: 0;
  margin: 0;
  height: 70px; /* Forzamos la altura igual al header */
}

.main-nav li {
  height: 100%;
  display: flex;
  align-items: center;
}

/* CORRECCIÓN DE ALINEACIÓN:
   Usamos display: flex y align-items: center para que el icono y texto
   estén perfectamente alineados. Quitamos padding vertical grande y usamos height: 100% 
*/
.main-nav-link {
  text-decoration: none;
  color: #666666;
  font-weight: 500;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 100%; /* Ocupa todo el alto del header */
  padding: 0 5px; /* Espacio lateral, pero vertical es automático */
  border-bottom: 3px solid transparent;
  transition: all 0.3s ease;
  box-sizing: border-box; /* Para que el borde no sume altura extra */
}

.main-nav-link:hover {
  color: #2f66f6;
}

.main-nav-link.active {
  color: #2f66f6;
  border-bottom-color: #2f66f6;
}

/* Clase para enlace solo texto */
.text-only {
  padding-left: 5px;
  padding-right: 5px;
}

.text-only span {
  display: inline-block;
  line-height: 1;
  padding-top: 2px;
}

/* Aseguramos que los spans (texto) estén centrados */
.main-nav-link span {
  display: inline-block;
  line-height: 1; /* Evita que la altura de fuente desplace el texto */
  padding-top: 2px; /* Micro-ajuste visual si la fuente tiene mucha altura base */
}

/* Icono de navegación unificado */
.icon-nav {
  width: 18px;
  height: 18px;
  display: block; /* Evita espacios extra de inline */
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #666666;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  position: relative;
  user-select: none;
}

/* --- Dropdown --- */
.user-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 10px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  width: 200px;
  overflow: hidden;
  z-index: 1000;
  border: 1px solid rgba(0,0,0,0.05);
}

.user-dropdown ul {
  list-style: none;
  padding: 5px 0;
  margin: 0;
}

.user-dropdown li a {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  text-decoration: none;
  color: #333333;
  font-size: 14px;
  font-weight: 500;
  transition: background-color 0.2s;
}

.user-dropdown li a:hover {
  background-color: #f5f6fa;
  color: #2f66f6;
}

.dropdown-icon {
  width: 18px;
  height: 18px;
  color: inherit;
}

.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(-5px); }

/* Clases SVG Generales */
.icon { width: 24px; height: 24px; }
.icon-xs { width: 14px; height: 14px; }

@media (max-width: 768px) {
  .header-container {
    padding: 0 10px;
  }
  .logo {
    width: 30px;
    height: 30px;
  }
  .main-nav ul {
    gap: 15px;
  }
  .main-nav-link {
    font-size: 13px;
    gap: 6px;
    padding: 0 3px;
  }
  .user-profile {
    font-size: 13px;
  }

   .header-left {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
   }
}

.hamburger-btn {
    margin-left: auto; /* Alineación correcta a la derecha */
}

.menu-label {
  padding: 12px 20px;
  font-weight: 600;
  color: #666666;
  text-transform: uppercase;
  font-size: 12px;
  letter-spacing: 0.05em;
  cursor: default;
}

@media (max-width: 768px) {
  /* Add background and full width for Perfil label in mobile menu */
  .main-nav.mobile-open ul li.menu-label {
    background-color: #ffffff;
    width: 100%;
    padding-left: 20px;
  }
}

.user-info-mobile {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 20px 12px 20px;
  color: #666666;
  font-weight: 600;
  font-size: 14px;
}

.user-icon-mobile {
  width: 24px;
  height: 24px;
}
.user-name-mobile {
  line-height: 1.2;
}

.spaced-user-name-mobile {
  margin-left: 8px;
}

/* Responsive adjustments for smaller screens */
@media (max-width: 480px) {
  .header-container {
    flex-direction: column;
    height: auto;
    padding: 10px 10px;
    gap: 10px;
  }
  .header-left {
    gap: 15px;
  }
  .main-nav ul {
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
  }
  .main-nav-link {
    font-size: 12px;
    gap: 4px;
    padding: 5px 8px;
  }
  .user-profile {
    font-size: 12px;
    gap: 6px;
  }
}


/* Hamburger button styles */
.hamburger-btn {
  display: none;
  flex-direction: column;
  justify-content: space-around;
  width: 24px;
  height: 24px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  box-sizing: border-box;
  z-index: 1050;
}

.hamburger-line {
  width: 24px;
  height: 2px;
  background-color: #666666;
  border-radius: 2px;
  transition: all 0.3s linear;
  position: relative;
  transform-origin: 1px;
}

.hamburger-line.open:nth-child(1) {
  transform: rotate(45deg);
}

.hamburger-line.open:nth-child(2) {
  opacity: 0;
  transform: translateX(20px);
}

.hamburger-line.open:nth-child(3) {
  transform: rotate(-45deg);
}

/* Mobile menu styles */
.main-nav.mobile-open {
  position: absolute;
  top: 70px;
  left: 0;
  right: 0;
  background-color: #ffffff;
  border-top: 1px solid #ddd;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding-bottom: 20px;
  z-index: 1040;
  height: auto; 
}

.main-nav.mobile-open ul {
  display: flex !important;
  flex-direction: column;
  gap: 0;
  padding: 10px 0;
  position: relative;
  overflow: visible !important;
  max-height: none !important;
  background: transparent;
}


.user-profile-mobile {
  align-self: flex-end;
  padding-right: 20px;
}

.main-nav.mobile-open ul li {
  width: 100%;
  border-bottom: none;
  margin-bottom: 0;
}

.main-nav.mobile-open ul li.border-bottom {
  border-bottom: 1px solid #eee;
}

.main-nav.mobile-open ul li:last-child {
  border-bottom: none;
}

.main-nav.mobile-open ul li .main-nav-link {
  width: 100%;
  padding: 12px 20px;
  height: auto;
  border-bottom: none;
  display: flex;
  align-items: center;
}


@media (max-width: 768px) {
  .hamburger-btn {
    display: flex;
  }
  .main-nav ul {
    display: none;
  }
  .main-nav.mobile-open ul {
    display: flex !important;
  }
  .main-nav.mobile-open ul li .main-nav-link {
    background-color: #ffffff;
  }

  /* Apply background and full width to user-profile-mobile in mobile menu */
  .user-profile-mobile {
    background-color: #ffffff;
    width: 100%;
    padding-left: 20px;
    cursor: pointer;
  }

  /* Show profile options inline without dropdown */
  .user-dropdown-mobile {
    position: static !important;
    margin-top: 0;
    box-shadow: none;
    border: none;
    background-color: transparent;
    padding: 0;
  }

  .user-dropdown-mobile ul {
    padding-left: 0;
  }

  .user-dropdown-mobile li a {
    padding: 8px 20px;
  }
}

@media (min-width: 769px) {
  .main-nav.mobile-open ul {
    position: static;
    flex-direction: row;
    box-shadow: none;
    max-height: none;
    overflow: visible;
  }
  .hamburger-btn {
    display: none;
  }
}
</style>
