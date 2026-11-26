<template>
  <header class="main-header">
    <div class="header-container">
      <div class="header-left">
        <div class="logo-placeholder">
          <img src="@/assets/LogoPoligono.webp" alt="Polígono Sierra Nevada" class="logo" />
        </div>
      </div>

      <button class="hamburger-btn" @click="toggleMobileMenu" aria-label="Toggle navigation menu" :aria-expanded="isMobileMenuOpen.toString()">
        <span :class="{'hamburger-line': true, 'open': isMobileMenuOpen}"></span>
        <span :class="{'hamburger-line': true, 'open': isMobileMenuOpen}"></span>
        <span :class="{'hamburger-line': true, 'open': isMobileMenuOpen}"></span>
      </button>

      <nav class="main-nav" :class="{ 'mobile-open': isMobileMenuOpen }">
        <ul v-show="isMobileMenuOpen || isDesktop">

          <li v-show="isMobileMenuOpen" class="nav-item-container notifications-mobile-item">
            <div 
              class="main-nav-link pointer" 
              :class="{ 'active': showNotificationsMobile }"
              @click="toggleNotificationsMobile"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                class="icon-nav"
              >
                <path fill-rule="evenodd" d="M10.5 4.875A6 6 0 005.25 9v.75c0 2.213-.75 4.331-2.051 6.096A.75.75 0 003.5 17.25h17a.75.75 0 00.301-1.304c-1.302-1.765-2.051-3.883-2.051-6.096V9a6 6 0 00-5.25-4.125A2.25 2.25 0 0012 2.25a2.25 2.25 0 00-1.5.625zM15.75 18H8.25a.75.75 0 000 1.5h7.5a.75.75 0 000-1.5z" clip-rule="evenodd" />
              </svg>
              <span>Notificaciones</span>
              <span v-if="unreadCount > 0" class="notification-badge">{{ unreadCount }}</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-chevron" :class="{ 'rotate-180': showNotificationsMobile }">
                <path fill-rule="evenodd" d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z" clip-rule="evenodd" />
              </svg>
            </div>

            <transition name="fade">
              <div v-if="showNotificationsMobile" class="notifications-dropdown mobile-variant">
                <div class="dropdown-header">
                  <h3>Notificaciones</h3>
                  <span class="mark-read" @click="handleNotificationAction">
                    {{ notifications.length > 0 && unreadCount === 0 ? 'Limpiar leídas' : 'Marcar leídas' }}
                  </span>
                </div>
                
                <ul class="notification-list">
                  <li v-if="notifications.length === 0" class="empty-state">
                    No tienes notificaciones
                  </li>

                  <li 
                    v-for="notif in notifications" 
                    :key="notif.id" 
                    class="notification-item" 
                    :class="{ 'unread': !notif.read }"
                  >
                    <div class="notif-icon-box" :class="notif.type">
                      <svg v-if="notif.type === 'blue'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-xs">
                          <path d="M12.75 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM7.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM8.25 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM9.75 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM10.5 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM12.75 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM14.25 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 13.5a.75.75 0 100-1.5.75.75 0 000 1.5z" />
                          <path fill-rule="evenodd" d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 3v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V7.5a3 3 0 013-3H6V3a.75.75 0 01.75-.75zm13.5 9a1.5 1.5 0 00-1.5-1.5H5.25a1.5 1.5 0 00-1.5 1.5v7.5a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-7.5z" clip-rule="evenodd" />
                      </svg>
                      <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-xs">
                        <path d="M5.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM2.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM18.75 7.5a.75.75 0 00-1.5 0v2.25H15a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H21a.75.75 0 000-1.5h-2.25V7.5z" />
                      </svg>
                    </div>
                    <div class="notif-content">
                      <p class="notif-title">{{ notif.title }}</p>
                      <p class="notif-desc">{{ notif.desc }}</p>
                      <div class="notif-footer">
                          <span class="notif-time">{{ notif.time }}</span>
                          <button class="btn-details">Ver detalles</button>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </transition>
          </li>
          <li v-for="(item, index) in menuLinks" :key="index" class="nav-item-container" v-click-outside="() => closeMenu(index)">
            <router-link
              v-if="!item.children"
              :to="item.to"
              active-class="active"
              class="main-nav-link"
              @click="handleLinkClick"
            >
              <svg v-if="item.svgPath" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-nav">
                <path :d="item.svgPath" />
              </svg>
              <span>{{ item.name }}</span>
            </router-link>

            <div v-else class="dropdown-wrapper">
              <div
                class="main-nav-link pointer"
                :class="{ 'active': activeMenuIndex === index }"
                @click="toggleMenu(index)"
              >
                <svg v-if="item.svgPath" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-nav">
                  <path :d="item.svgPath" />
                </svg>
                <span>{{ item.name }}</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-chevron" :class="{ 'rotate-180': activeMenuIndex === index }">
                  <path fill-rule="evenodd" d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z" clip-rule="evenodd" />
                </svg>
              </div>

              <transition name="fade">
                <div v-if="activeMenuIndex === index" class="nav-dropdown-content">
                  <router-link
                    v-for="(child, childIdx) in item.children"
                    :key="childIdx"
                    :to="child.to"
                    class="dropdown-item"
                    @click="handleLinkClick"
                  >
                    <svg v-if="child.icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-xs-nav">
                      <path :d="child.icon" />
                    </svg>
                    {{ child.name }}
                  </router-link>
                </div>
              </transition>
            </div>
          </li>

          <li v-show="isMobileMenuOpen" class="mobile-only-divider"></li>
          <li v-show="isMobileMenuOpen" class="menu-label">Mi Cuenta</li>
          <li v-show="isMobileMenuOpen">
              <router-link to="/profile" class="main-nav-link" @click="handleLinkClick">Perfil</router-link>
          </li>
          <li v-show="isMobileMenuOpen">
              <router-link to="/logout" class="main-nav-link" @click="handleLinkClick">Cerrar Sesión</router-link>
          </li>
        </ul>
      </nav>

      <div class="header-right" v-show="isDesktop">
        
        <div class="notification-container" v-click-outside="closeNotifications">
          <div class="notification-icon-wrapper" @click="toggleNotifications">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              class="icon notification-bell"
              :class="{ 'bell-active': unreadCount > 0 }" 
            >
              <path fill-rule="evenodd" d="M10.5 4.875A6 6 0 005.25 9v.75c0 2.213-.75 4.331-2.051 6.096A.75.75 0 003.5 17.25h17a.75.75 0 00.301-1.304c-1.302-1.765-2.051-3.883-2.051-6.096V9a6 6 0 00-5.25-4.125A2.25 2.25 0 0012 2.25a2.25 2.25 0 00-1.5.625zM15.75 18H8.25a.75.75 0 000 1.5h7.5a.75.75 0 000-1.5z" clip-rule="evenodd" />
            </svg>
            <span v-if="unreadCount > 0" class="notification-dot">{{ unreadCount }}</span>
          </div>

          <transition name="fade">
            <div v-if="showNotifications" class="notifications-dropdown">
              <div class="dropdown-header">
                <h3>Notificaciones</h3>
                <span class="mark-read" @click="handleNotificationAction">
                  {{ notifications.length > 0 && unreadCount === 0 ? 'Limpiar leídas' : 'Marcar leídas' }}
                </span>
              </div>
              
              <ul class="notification-list">
                <li v-if="notifications.length === 0" class="empty-state">
                  No tienes notificaciones
                </li>

                <li 
                  v-for="notif in notifications" 
                  :key="notif.id" 
                  class="notification-item" 
                  :class="{ 'unread': !notif.read }"
                >
                  <div class="notif-icon-box" :class="notif.type">
                    <svg v-if="notif.type === 'blue'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-xs">
                        <path d="M12.75 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM7.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM8.25 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM9.75 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM10.5 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM12.75 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM14.25 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 13.5a.75.75 0 100-1.5.75.75 0 000 1.5z" />
                        <path fill-rule="evenodd" d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 3v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V7.5a3 3 0 013-3H6V3a.75.75 0 01.75-.75zm13.5 9a1.5 1.5 0 00-1.5-1.5H5.25a1.5 1.5 0 00-1.5 1.5v7.5a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-7.5z" clip-rule="evenodd" />
                    </svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-xs">
                      <path d="M5.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM2.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM18.75 7.5a.75.75 0 00-1.5 0v2.25H15a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H21a.75.75 0 000-1.5h-2.25V7.5z" />
                    </svg>
                  </div>
                  <div class="notif-content">
                    <p class="notif-title">{{ notif.title }}</p>
                    <p class="notif-desc">{{ notif.desc }}</p>
                    <div class="notif-footer">
                        <span class="notif-time">{{ notif.time }}</span>
                        <button class="btn-details">Ver detalles</button>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </transition>
        </div>
        <div class="user-profile" @click="toggleDropdown" v-click-outside="closeUserDropdown">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon user-icon">
            <path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clip-rule="evenodd" />
          </svg>
          <span class="user-name">{{ userName }}</span>
          
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-chevron" :class="{ 'rotate-180': isDropdownOpen }">
              <path fill-rule="evenodd" d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z" clip-rule="evenodd" />
          </svg>

          <transition name="fade">
            <div v-if="isDropdownOpen" class="user-dropdown">
              <ul>
                <li><router-link to="/profile">Mi perfil</router-link></li>
                <li><router-link to="/logout">Cerrar sesión</router-link></li>
              </ul>
            </div>
          </transition>
        </div>
      </div>
    </div>

    <transition name="toast-fade">
      <div v-if="toastVisible" class="toast-notification">
          {{ toastMessage }}
      </div>
    </transition>

  </header>
</template>

<script>
export default {
  name: "EncabezadoComponent",
  directives: {
    clickOutside: {
      mounted(el, binding) {
        el.clickOutsideEvent = function(event) {
          if (!(el === event.target || el.contains(event.target))) {
            binding.value(event);
          }
        };
        document.body.addEventListener('click', el.clickOutsideEvent);
      },
      unmounted(el) {
        document.body.removeEventListener('click', el.clickOutsideEvent);
      },
    },
  },
  data() {
    return {
      userName: "Carlos Rolon",
      isDropdownOpen: false,
      showNotifications: false, // Controla el dropdown de notificaciones en ESCRITORIO
      showNotificationsMobile: false, // Controla el dropdown de notificaciones en MÓVIL (Nuevo)
      isMobileMenuOpen: false,
      activeMenuIndex: null,
      isDesktop: window.innerWidth >= 769,
      // Toast Data
      toastVisible: false,
      toastMessage: "",
      // Datos de Notificaciones
      notifications: [
        { id: 1, type: 'blue', title: "Nueva Reserva", desc: "Nueva solicitud de reserva de 4 personas el 06/11/2025", time: "Hace 20 min", read: false },
        { id: 2, type: 'green', title: "Nueva Solicitud", desc: "Documento: 762898...", time: "Hace 1 hora", read: true },
        { id: 3, type: 'blue', title: "Torneo Creado", desc: "Se ha creado el torneo anual", time: "Hace 2 horas", read: false }
      ],
      menuLinks: [
        {
          name: "Inicio",
          to: "/dashboardAdmin",
          svgPath: "M3 9.75L12 3l9 6.75V21a.75.75 0 01-.75.75H3.75A.75.75 0 013 21V9.75zM9 21v-6h6v6",
        },
        {
          name: "Afiliaciones",
          to: "/afiliaciones",
          svgPath: "M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z",
        },
        {
          name: "Usuarios",
          svgPath: "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z",
          children: [
            { name: "Gestión de Usuarios", to: "/usuarios/gestion", icon: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" },
            { name: "Carnets", to: "/usuarios/carnets", icon: "M2 5a2 2 0 012-2h16a2 2 0 012 2v14a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm16 12v-6H6v6h12zm-9-9h9v2H9V8zm-5 0h3v3H4V8z" },
            { name: "Registros de Armas", to: "/usuarios/armas", icon: "M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm-1-9H8v2h3v3h2v-3h3v-2h-3V8h-2v3z" },
          ],
        },
        {
          name: "Clubes",
          to: "/clubes",
          svgPath: "M3 3v1.5M3 21v-6m0 0l2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.682L3 4.5M3 15V4.5",
        },
        {
          name: "Reservas",
          to: "/reservasAdmin",
          svgPath: "M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 3v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V7.5a3 3 0 013-3H6V3a.75.75 0 01.75-.75zm13.5 9a1.5 1.5 0 00-1.5-1.5H5.25a1.5 1.5 0 00-1.5 1.5v7.5a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-7.5zM12.75 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM7.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5z", 
          children: null 
        },
        {
          name: "Torneos",
          svgPath: "M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 00-.584.859 6.753 6.753 0 006.138 5.6 6.73 6.73 0 002.743 1.346A6.707 6.707 0 019.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 00-2.25 2.25c0 .414.336.75.75.75h14.25c.414 0 .75-.336.75-.75a2.25 2.25 0 00-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 01-1.112-3.173 6.73 6.73 0 002.743-1.347 6.753 6.753 0 006.139-5.6.75.75 0 00-.585-.858 47.077 47.077 0 00-3.07-.543V2.62a.75.75 0 00-.658-.744 49.22 49.22 0 00-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 00-.657.744zm0 2.629c0 1.196.312 2.32.857 3.294A5.266 5.266 0 013.16 5.337a45.6 45.6 0 012.006-.343v.256zm13.5 0v-.256c.674.1 1.343.214 2.006.343a5.265 5.265 0 01-2.863 3.207 6.72 6.72 0 00.857-3.294z",
          children: [
              { name: "Gestión de Torneos", to: "/torneos/gestion", icon: "M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" },
              { name: "Crear Torneo", to: "/torneos/crear", icon: "M12 4.5v15m7.5-7.5h-15" },
              { name: "Ranking Global", to: "/torneos/ranking", icon: "M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" }
          ]
        },
        {
          name: "Ventas",
          svgPath: "M3 10h18v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8zm5-4h8a1 1 0 011 1v1H7V7a1 1 0 011-1zm-4 6v2h2v-2H4zm4 0v2h2v-2H8zm4 0v2h2v-2h-2zm4 0v2h2v-2h-2z",
          children: [
            { name: "Gestión de Ventas", to: "/ventas/gestion", icon: "M2.25 2.25a.75.75 0 000 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 00-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 000-1.5H5.378A2.25 2.25 0 017.5 15h11.218a.75.75 0 00.674-.421 60.358 60.358 0 002.96-7.228.75.75 0 00-.525-.965A60.864 60.864 0 005.68 4.509l-.232-.867A1.875 1.875 0 003.636 2.25H2.25zM3.75 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zM16.5 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" },
            { name: "Categorías", to: "/ventas/categorias", icon: "M5.25 14.25h-2.5a.75.75 0 01-.75-.75v-2.5a.75.75 0 01.22-.53l7.5-7.5a.75.75 0 011.06 0l2.5 2.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 01-.53.22zm13.72-2.72l-2.5-2.5a.75.75 0 00-1.06 0l-7.5 7.5a.75.75 0 000 1.06l2.5 2.5a.75.75 0 001.06 0l7.5-7.5a.75.75 0 000-1.06zM7.5 5.25a.75.75 0 100-1.5.75.75 0 000 1.5z" },
            { name: "Productos", to: "/ventas/productos", icon: "M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" },
            { name: "Saldos Pendientes", to: "/ventas/saldos", icon: "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" },
            { name: "Reportes", to: "/ventas/reportes", icon: "M3 13h2v7H3v-7zm4-5h2v12H7V8zm4-5h2v17h-2V3zm4 8h2v9h-2v-9zm4 4h2v5h-2v-5z" }
          ]
        },
        {
          name: "Mi Negocio",
          to: "/business",
          svgPath: "M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z",
          children: null
        }
      ]
    };
  },
  computed: {
    unreadCount() {
      return this.notifications.filter(n => !n.read).length;
    }
  },
  methods: {
    // NUEVOS MÉTODOS PARA NOTIFICACIONES MÓVILES
    toggleNotificationsMobile() {
      this.showNotificationsMobile = !this.showNotificationsMobile;
      // Cerrar otros menús desplegables si se abre este
      if (this.showNotificationsMobile) {
        this.activeMenuIndex = null; 
      }
    },
    // closeNotificationsMobile ya no es necesario llamarlo con v-click-outside,
    // pero lo mantenemos por si se usa en otro lado o se reintroduce el comportamiento
    closeNotificationsMobile() {
      this.showNotificationsMobile = false;
    },
    // FIN NUEVOS MÉTODOS MÓVILES

    handleLinkClick() {
      this.isMobileMenuOpen = false;
      this.closeAllMenus();
    },
    toggleDropdown() {
      this.isDropdownOpen = !this.isDropdownOpen;
      this.showNotifications = false;
    },
    closeUserDropdown() {
      this.isDropdownOpen = false;
    },
    toggleNotifications() {
      this.showNotifications = !this.showNotifications;
      this.isDropdownOpen = false;
    },
    closeNotifications() {
      this.showNotifications = false;
    },
    handleNotificationAction() {
      // Lógica: Si hay sin leer, marcar como leídas. Si todas leídas, limpiar.
      if (this.unreadCount > 0) {
          const count = this.unreadCount;
          // Marcar todas como leídas
          this.notifications.forEach(n => n.read = true);
          this.showToastNotification(`Has marcado como leído ${count} notificaciones`);
      } else if (this.notifications.length > 0) {
          const count = this.notifications.length;
          // Eliminar todas
          this.notifications = [];
          this.showToastNotification(`Has eliminado ${count} notificaciones`);
      }
    },
    showToastNotification(msg) {
      this.toastMessage = msg;
      this.toastVisible = true;
      setTimeout(() => {
          this.toastVisible = false;
      }, 3000); // Se oculta a los 3 segundos
    },
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen;
      
      // Controlar el scroll del body
      if (this.isMobileMenuOpen) {
        document.body.classList.add('no-scroll');
      } else {
        this.closeAllMenus();
      }
    },
    toggleMenu(index) {
      // Cerrar notificaciones móviles si se abre otro menú
      this.showNotificationsMobile = false;
      if (this.activeMenuIndex === index) {
        this.activeMenuIndex = null;
      } else {
        this.activeMenuIndex = index;
      }
    },
    closeMenu(index) {
      if (this.activeMenuIndex === index) {
        this.activeMenuIndex = null;
      }
    },
    closeAllMenus() {
      this.activeMenuIndex = null;
      this.isDropdownOpen = false;
      this.showNotifications = false;
      this.showNotificationsMobile = false; // Añadido
      this.isMobileMenuOpen = false;
      document.body.classList.remove('no-scroll');
    },
    handleResize() {
      this.isDesktop = window.innerWidth >= 769;
      if (this.isDesktop) {
        this.isMobileMenuOpen = false;
        document.body.classList.remove('no-scroll');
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

<style>
/* CLASES GLOBALES */
.no-scroll {
  overflow: hidden !important;
  position: fixed;
  width: 100%;
}
</style>

<style scoped>
@import url('https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap');

/* Reset y Base */
* { box-sizing: border-box; }
.main-header {
  background-color: #ffffff;
  padding: 0 30px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05); 
  position: sticky;
  top: 0;
  z-index: 1000;
  font-family: 'Figtree', sans-serif;
  color: #4B5563; 
}

.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 65px;
  max-width: 1400px; 
  margin: 0 auto;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 40px;
}

.logo { width: 32px; height: auto; } 

/* --- NAVEGACIÓN --- */
.main-nav ul {
  display: flex;
  list-style: none;
  gap: 10px;
  padding: 0;
  margin: 0;
  height: 65px;
}

.nav-item-container {
  height: 100%;
  display: flex;
  align-items: center;
  position: relative; 
}

.main-nav-link {
  text-decoration: none;
  color: #6B7280;
  font-weight: 600;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 6px;
  transition: all 0.2s ease;
  cursor: pointer;
  border-bottom: 2px solid transparent; 
}

.main-nav-link:hover, .main-nav-link.active {
  color: #1F2937; 
  background-color: #F3F4F6; 
}

.dropdown-wrapper .active {
    color: #2563EB; 
}

/* Iconos de Navegación */
.icon-nav { width: 18px; height: 18px; color: #6B7280; }
.main-nav-link:hover .icon-nav { color: #4B5563; }
.main-nav-link.active .icon-nav { color: #2563EB; }

.icon-chevron { width: 10px; height: 10px; transition: transform 0.2s; margin-left: auto; }
.rotate-180 { transform: rotate(180deg); }

/* --- DROPDOWNS DE NAVEGACIÓN (SUBMENÚS) --- */
.nav-dropdown-content {
  position: absolute;
  top: 100%; 
  left: 0;
  background-color: #ffffff;
  min-width: 200px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  border-radius: 8px;
  border: 1px solid #E5E7EB;
  padding: 6px;
  z-index: 1100;
  margin-top: 5px;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  text-decoration: none;
  color: #4B5563;
  font-size: 13px;
  font-weight: 500;
  border-radius: 6px;
  transition: background 0.2s;
}

.dropdown-item:hover {
  background-color: #F3F4F6;
  color: #111827;
}

.icon-xs-nav { width: 15px; height: 15px; color: #9CA3AF; }

/* --- HEADER RIGHT --- */
.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

/* --- NOTIFICACIONES --- */
.notification-container { position: relative; }
.notification-icon-wrapper {
  position: relative;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: background 0.2s;
}
.notification-icon-wrapper:hover { background-color: #F3F4F6; }

.notification-bell { width: 22px; height: 22px; color: #6B7280; transition: color 0.3s; }
/* Clase añadida para color azul */
.notification-bell.bell-active { color: #2563EB; } 

.notification-dot {
  position: absolute;
  top: 5px;
  right: 5px;
  background-color: #EF4444; 
  color: white;
  font-size: 9px;
  font-weight: bold;
  height: 14px;
  min-width: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  border: 1px solid #fff;
  padding: 0 3px;
}

.notifications-dropdown {
  position: absolute;
  top: 100%;
  right: -50px; 
  width: 320px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  border: 1px solid #E5E7EB;
  margin-top: 10px;
  z-index: 1200;
  overflow: hidden;
}

.notifications-dropdown.mobile-variant {
  position: static; /* Cambia a posición estática para fluir en el menú móvil */
  width: 100%; /* Ocupa todo el ancho en móvil */
  margin-top: 0;
  box-shadow: none;
  border: none;
  border-radius: 0;
}


.dropdown-header {
  padding: 16px;
  border-bottom: 1px solid #F3F4F6;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.dropdown-header h3 { margin: 0; font-size: 16px; font-weight: 600; color: #111827; }
.mark-read { font-size: 12px; color: #2563EB; cursor: pointer; font-weight: 600; }
.mark-read:hover { text-decoration: underline; }

.notification-list { 
    list-style: none; 
    padding: 0; 
    margin: 0; 
    max-height: 350px; /* SCROLL AQUI */
    overflow-y: auto;
}
.notifications-dropdown.mobile-variant .notification-list {
    max-height: 40vh; /* Ajuste para que se vea bien en el móvil */
}

.empty-state {
    padding: 20px;
    text-align: center;
    color: #9CA3AF;
    font-size: 13px;
}

.notification-item {
  display: flex;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid #F3F4F6;
  cursor: default;
}
.notification-item:hover { background-color: #F9FAFB; }
.notification-item.unread { background-color: #F0F9FF; }

.notif-icon-box {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.notif-icon-box.blue { background-color: #DBEAFE; color: #2563EB; }
.notif-icon-box.green { background-color: #DCFCE7; color: #16A34A; }

.notif-content { flex: 1; }
.notif-title { margin: 0; font-weight: 600; font-size: 14px; color: #1F2937; }
.notif-desc { margin: 4px 0 0; font-size: 12px; color: #6B7280; line-height: 1.4; }

.notif-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 8px;
}

.notif-time { font-size: 11px; color: #9CA3AF; }

.btn-details {
    background: none;
    border: 1px solid #E5E7EB;
    border-radius: 4px;
    padding: 4px 8px;
    font-size: 11px;
    color: #2563EB;
    cursor: pointer;
    transition: all 0.2s;
}
.btn-details:hover {
    background: #2563EB;
    color: white;
    border-color: #2563EB;
}

/* --- TOAST NOTIFICATION --- */
.toast-notification {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    background-color: #1F2937;
    color: white;
    padding: 10px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 2000;
    font-size: 14px;
    font-weight: 500;
    text-align: center;
}

.toast-fade-enter-active, .toast-fade-leave-active { transition: opacity 0.3s, transform 0.3s; }
.toast-fade-enter-from, .toast-fade-leave-to { opacity: 0; transform: translate(-50%, 10px); }


/* --- PERFIL --- */
.user-profile {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 6px 10px;
  border-radius: 8px;
  transition: background 0.2s;
  position: relative;
}
.user-profile:hover { background-color: #F3F4F6; }
.user-name { font-size: 14px; font-weight: 600; color: #374151; }
.user-icon { width: 26px; height: 26px; color: #9CA3AF; background: #E5E7EB; border-radius: 50%; padding: 4px; }

/* Dropdown Usuario */
.user-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  width: 180px;
  border: 1px solid #E5E7EB;
  overflow: hidden;
  z-index: 1200;
}
.user-dropdown ul { list-style: none; padding: 4px; margin: 0; }
.user-dropdown li a {
  display: block;
  padding: 10px 16px;
  color: #4B5563;
  text-decoration: none;
  font-size: 14px;
  border-radius: 4px;
}
.user-dropdown li a:hover { background-color: #F3F4F6; color: #111827; }

/* --- TRANSICIONES --- */
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s, transform 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(-5px); }

/* --- RESPONSIVE / MOBILE --- */
.hamburger-btn {
  display: none;
  background: none;
  border: none;
  width: 24px;
  height: 24px;
  flex-direction: column;
  justify-content: space-between;
  padding: 0;
  cursor: pointer;
  position: relative;
}

.hamburger-line {
  width: 24px;
  height: 2px;
  background: #374151;
  transition: 0.3s ease all;
  transform-origin: center;
}

.hamburger-line.open:nth-child(1) { transform: translateY(8px) rotate(45deg); }
.hamburger-line.open:nth-child(2) { opacity: 0; }
.hamburger-line.open:nth-child(3) { transform: translateY(-14px) rotate(-45deg); }

@media (max-width: 768px) {
  .hamburger-btn {
    display: flex;
    position: absolute;
    right: 15px;
    top: 20px;
    z-index: 1200;
  }

  .header-container {
    padding: 0 15px;
    position: relative;
  }

  .header-left {
    width: 100%;
    justify-content: flex-start;
  }

  .main-nav {
    position: fixed;
    top: 0;
    right: 0;
    width: 280px;
    max-width: 80%;
    height: 100%;
    background-color: white;
    box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
    transform: translateX(100%);
    transition: transform 0.3s ease-out;
    z-index: 1150;
    padding-top: 65px; 
    overflow-y: auto;
  }

  .main-nav.mobile-open {
    transform: translateX(0);
  }

  .main-nav ul {
    flex-direction: column;
    height: auto;
    padding: 20px 0;
    gap: 0; 
  }

  .nav-item-container {
    width: 100%;
    height: auto;
    display: block; 
  }

  .main-nav-link {
    padding: 12px 20px; 
    border-radius: 0; 
    border-bottom: none;
    justify-content: flex-start;
  }
  .main-nav-link:hover, .main-nav-link.active {
    background-color: #F3F4F6;
    color: #1F2937;
  }

  /* Dropdowns móviles */
  .nav-dropdown-content {
    position: static; 
    box-shadow: none;
    border: none;
    border-radius: 0;
    background-color: #F9FAFB;
    padding: 0; 
    margin-top: 0;
  }

  .dropdown-item {
    padding-left: 45px; 
  }
  
  .mobile-only-divider {
    height: 1px;
    background-color: #E5E7EB;
    margin: 15px 0;
  }

  .menu-label {
    font-size: 12px;
    font-weight: 700;
    color: #9CA3AF;
    text-transform: uppercase;
    padding: 5px 20px 5px;
  }

  /* Badge para notificaciones en móvil */
  .notification-badge {
    background-color: #EF4444; 
    color: white;
    font-size: 10px;
    font-weight: bold;
    height: 18px;
    min-width: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 9px;
    margin-left: auto;
    margin-right: 10px;
    padding: 0 5px;
  }
  
  /* Ajuste para el icono chevron en móvil */
  .main-nav-link .icon-chevron {
    margin-left: 10px;
  }

  .notifications-mobile-item .main-nav-link {
      padding-right: 20px; /* Asegura padding consistente */
  }

}
</style>