<template>
  <div class="dashboard-wrapper">
    <EncabezadoAdmin />

    <main class="main-content">
      
      <div class="page-header">
        <div class="header-text">
<h1>
  <svg class="icon-chart" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="24" height="24" aria-label="Chart icon" role="img" style="color: #2563EB;">
    <path d="M3 17h2v-7H3v7zm4 0h2v-4H7v4zm4 0h2v-10h-2v10zm4 0h2v-2h-2v2zm4 0h2v-5h-2v5z"/>
  </svg>
  Panel de Administración
</h1>
<p>Gestión integral del sistema - {{ currentDate }}</p>
</div>
<div class="header-status">
  <span class="status-badge">
    <span class="dot"></span> Sistema Activo
  </span>
  <span class="clock">
    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" height="20" aria-label="Clock icon" role="img" style="color: #4B5563; vertical-align: middle;">
      <path fill-rule="evenodd" d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm.75 5a.75.75 0 10-1.5 0v5.25l4.5 2.7a.75.75 0 10.75-1.3l-3.75-2.25z" clip-rule="evenodd"/>
    </svg>
    {{ currentTime }}
  </span>
</div>
</div>

      <section class="kpi-grid">
        <div class="kpi-card blue">
          <div class="kpi-content">
            <div>
              <span class="kpi-label">TOTAL USUARIOS</span>
              <div class="kpi-value">672</div>
              <span class="kpi-sub">Registrados en el sistema</span>
            </div>
            <div class="kpi-icon-circle blue-circle">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-lg"><path d="M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM14.25 8.625a3.375 3.375 0 116.75 0 3.375 3.375 0 01-6.75 0zM1.5 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM17.25 19.128l-.001.144a2.25 2.25 0 01-.233.96 10.088 10.088 0 005.06-1.01.75.75 0 00.42-.643v-.291a2.25 2.25 0 00-2.25-2.25H18a2.25 2.25 0 00-2.25 2.25v.84z" /></svg>
            </div>
          </div>
          <div class="progress-bar-bg"><div class="progress-fill" style="width: 100%"></div></div>
        </div>

        <div class="kpi-card green">
          <div class="kpi-content">
            <div>
              <span class="kpi-label">AFILIADOS</span>
              <div class="kpi-value">294</div>
              <span class="kpi-sub">43.8% del total</span>
            </div>
            <div class="kpi-icon-circle green-circle">
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-lg"><path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clip-rule="evenodd" /></svg>
            </div>
          </div>
          <div class="progress-bar-bg"><div class="progress-fill" style="width: 43%"></div></div>
        </div>

        <div class="kpi-card purple">
          <div class="kpi-content">
            <div>
              <span class="kpi-label">ACTIVAS</span>
              <div class="kpi-value">57</div>
              <span class="kpi-sub">Suscripciones vigentes</span>
            </div>
            <div class="kpi-icon-circle purple-circle">
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-lg"><path d="M12.75 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM7.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM8.25 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM9.75 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM10.5 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM12.75 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM14.25 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 13.5a.75.75 0 100-1.5.75.75 0 000 1.5z" /><path fill-rule="evenodd" d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 3v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V7.5a3 3 0 013-3H6V3a.75.75 0 01.75-.75zm13.5 9a1.5 1.5 0 00-1.5-1.5H5.25a1.5 1.5 0 00-1.5 1.5v7.5a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-7.5z" clip-rule="evenodd" /></svg>
            </div>
          </div>
           <div class="progress-bar-bg"><div class="progress-fill" style="width: 20%"></div></div>
        </div>

        <div class="kpi-card yellow">
          <div class="kpi-content">
            <div>
              <span class="kpi-label">POR EXPIRAR</span>
              <div class="kpi-value">3</div>
              <span class="kpi-sub">Próximos 30 días</span>
            </div>
             <div class="kpi-icon-circle yellow-circle">
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-lg"><path fill-rule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z" clip-rule="evenodd" /></svg>
            </div>
          </div>
           <div class="progress-bar-bg"><div class="progress-fill" style="width: 10%"></div></div>
        </div>

        <div class="kpi-card red">
          <div class="kpi-content">
            <div>
              <span class="kpi-label">EXPIRADAS</span>
              <div class="kpi-value">236</div>
              <span class="kpi-sub">Requieren renovación</span>
            </div>
             <div class="kpi-icon-circle red-circle">
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon-lg"><path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.72 6.97a.75.75 0 10-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 101.06 1.06L12 13.06l1.72 1.72a.75.75 0 101.06-1.06L13.06 12l1.72-1.72a.75.75 0 10-1.06-1.06L12 10.94l-1.72-1.72z" clip-rule="evenodd" /></svg>
            </div>
          </div>
           <div class="progress-bar-bg"><div class="progress-fill" style="width: 65%"></div></div>
        </div>
      </section>

      <section class="stats-grid">
        

        <div class="stat-block-container">
           <div class="block-header">
            <h3><svg class="icon-header" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="24" height="24" aria-label="Gun icon" role="img" style="color: #EF4444; vertical-align: middle; margin-right: 6px;"><path fill-rule="evenodd" d="M6 21h12v-2H6v2zm6-16a4 4 0 100 8 4 4 0 000-8zm0-2a6 6 0 010 12 6 6 0 010-12z" clip-rule="evenodd"/></svg> Registro de Armas</h3>
           <router-link to="/usuarios/armas" style="text-decoration: none;">
            <span class="external-link-icon">↗</span>
          </router-link>
          </div>
          <div class="mini-card red-bg">
             <div class="mini-icon-circle red-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20"><path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm0 8.625a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25zM15.375 12a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z" clip-rule="evenodd" /></svg>
             </div>
             <div class="mini-content">
              <span class="mini-title">Total Armas</span>
              <span class="mini-subtitle">Registradas en sistema</span>
            </div>
            <div class="mini-value red-text">344</div>
          </div>
          <div class="mini-card orange-bg">
             <div class="mini-icon-circle orange-icon"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20"><path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clip-rule="evenodd" /></svg></div>
             <div class="mini-content">
              <span class="mini-title">Propietarios</span>
              <span class="mini-subtitle">Usuarios con armas</span>
            </div>
            <div class="mini-value orange-text">206</div>
          </div>
           <div class="mini-card yellow-light-bg">
             <div class="mini-icon-circle yellow-icon"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20"><path d="M12.75 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM7.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM8.25 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM9.75 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM10.5 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM12.75 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM14.25 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 13.5a.75.75 0 100-1.5.75.75 0 000 1.5z" /><path fill-rule="evenodd" d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 3v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V7.5a3 3 0 013-3H6V3a.75.75 0 01.75-.75zm13.5 9a1.5 1.5 0 00-1.5-1.5H5.25a1.5 1.5 0 00-1.5 1.5v7.5a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-7.5z" clip-rule="evenodd" /></svg></div>
             <div class="mini-content">
              <span class="mini-title">Este Mes</span>
              <span class="mini-subtitle">Nuevos registros</span>
            </div>
            <div class="mini-value yellow-text">0</div>
          </div>
        </div>

        <div class="stat-block-container">
           <div class="block-header">
           <h3><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" data-v-e2c4fe56=""><path fill-rule="evenodd" d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 004.25 22.5h15.5a1.875 1.875 0 001.865-2.071l-1.263-12a1.875 1.875 0 00-1.865-1.679H16.5V6a4.5 4.5 0 10-9 0zM12 3a3 3 0 00-3 3v.75h6V6a3 3 0 00-3-3zm-3 8.25a3 3 0 106 0v-.75a.75.75 0 011.5 0v.75a4.5 4.5 0 11-9 0v-.75a.75.75 0 011.5 0v.75z" clip-rule="evenodd" data-v-e2c4fe56=""></path></svg> Sistema de Ventas</h3>
             <router-link to="/ventas/gestion" style="text-decoration: none;">
            <span class="external-link-icon">↗</span>
          </router-link>
          </div>
           <div class="mini-card green-light-bg">
             <div class="mini-icon-circle green-icon"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20"><path fill-rule="evenodd" d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 004.25 22.5h15.5a1.875 1.875 0 001.865-2.071l-1.263-12a1.875 1.875 0 00-1.865-1.679H16.5V6a4.5 4.5 0 10-9 0zM12 3a3 3 0 00-3 3v.75h6V6a3 3 0 00-3-3zm-3 8.25a3 3 0 106 0v-.75a.75.75 0 011.5 0v.75a4.5 4.5 0 11-9 0v-.75a.75.75 0 011.5 0v.75z" clip-rule="evenodd" /></svg></div>
             <div class="mini-content">
              <span class="mini-title">Productos</span>
              <span class="mini-subtitle">En inventario</span>
            </div>
            <div class="mini-value green-text">0</div>
          </div>
          <div class="mini-card blue-light-bg">
             <div class="mini-icon-circle blue-icon"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20"><path fill-rule="evenodd" d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625zM7.5 15a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5A.75.75 0 017.5 15zm.75 2.25a.75.75 0 000 1.5H12a.75.75 0 000-1.5H8.25z" clip-rule="evenodd" /><path d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z" /></svg></div>
             <div class="mini-content">
              <span class="mini-title">Ventas del Mes</span>
              <span class="mini-subtitle">Noviembre 2025</span>
            </div>
            <div class="mini-value blue-text">0</div>
          </div>
          <div class="mini-card green-light-bg">
             <div class="mini-icon-circle green-icon"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20"><path d="M10.464 8.746c.227-.18.497-.311.786-.394v2.795a2.252 2.252 0 01-.786-.393c-.394-.313-.546-.681-.546-1.004 0-.324.152-.691.546-1.004zM12.75 15.662v-2.849c.547.274.828.643.828.987 0 .23-.103.468-.282.656a1.5 1.5 0 01-.546.367z" /><path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-2.001 9.75c0 .93.605 1.879 1.549 2.457A.75.75 0 0111.25 15v2.25H12v-2.25c.576-.088 1.1-.337 1.549-.705a3 3 0 00.912-1.488.75.75 0 00-1.393-.56c-.033.081-.137.26-.339.42-.428.341-1.074.453-1.48.42v-2.87c1.312-.416 2.25-1.558 2.25-2.89 0-1.572-1.36-2.752-3.126-3.085V3.75H12v2.25c-1.745.313-2.924 1.48-2.924 2.89 0 .848.396 1.63 1.054 2.11zM11.25 8.908c0-.324.152-.691.546-1.004.394-.313.91-.453 1.284-.42v2.795c-.328.026-.694-.094-.959-.304-.265-.21-.366-.468-.366-.656.03-.19.065-.285.065-.285z" clip-rule="evenodd" /></svg></div>
             <div class="mini-content">
              <span class="mini-title">Ingresos</span>
              <span class="mini-subtitle">Total del mes</span>
            </div>
            <div class="mini-value green-text">$0</div>
          </div>
        </div>

        <div class="stat-block-container">
           <div class="block-header">
            <h3><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" data-v-e2c4fe56=""><path fill-rule="evenodd" d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 00-.584.859 6.753 6.753 0 006.138 5.6 6.73 6.73 0 002.743 1.346A6.707 6.707 0 019.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 00-2.25 2.25c0 .414.336.75.75.75h14.25c.414 0 .75-.336.75-.75a2.25 2.25 0 00-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 01-1.112-3.173 6.73 6.73 0 002.743-1.347 6.753 6.753 0 006.139-5.6.75.75 0 00-.585-.858 47.077 47.077 0 00-3.07-.543V2.62a.75.75 0 00-.658-.744 49.22 49.22 0 00-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 00-.657.744zm0 2.629c0 1.196.312 2.32.857 3.294A5.266 5.266 0 013.16 5.337a45.6 45.6 0 012.006-.343v.256zm13.5 0v-.256c.674.1 1.343.214 2.006.343a5.265 5.265 0 01-2.863 3.207 6.72 6.72 0 00.857-3.294z" clip-rule="evenodd" data-v-e2c4fe56=""></path></svg> Sistema de Torneos</h3>
              <router-link to="/torneos/gestion" style="text-decoration: none;">
            <span class="external-link-icon">↗</span>
          </router-link>
          </div>
          <div class="mini-card purple-light-bg">
             <div class="mini-icon-circle purple-icon"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20"><path fill-rule="evenodd" d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 00-.584.859 6.753 6.753 0 006.138 5.6 6.73 6.73 0 002.743 1.346A6.707 6.707 0 019.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 00-2.25 2.25c0 .414.336.75.75.75h14.25c.414 0 .75-.336.75-.75a2.25 2.25 0 00-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 01-1.112-3.173 6.73 6.73 0 002.743-1.347 6.753 6.753 0 006.139-5.6.75.75 0 00-.585-.858 47.077 47.077 0 00-3.07-.543V2.62a.75.75 0 00-.658-.744 49.22 49.22 0 00-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 00-.657.744zm0 2.629c0 1.196.312 2.32.857 3.294A5.266 5.266 0 013.16 5.337a45.6 45.6 0 012.006-.343v.256zm13.5 0v-.256c.674.1 1.343.214 2.006.343a5.265 5.265 0 01-2.863 3.207 6.72 6.72 0 00.857-3.294z" clip-rule="evenodd" /></svg></div>
             <div class="mini-content">
              <span class="mini-title">Total Torneos</span>
              <span class="mini-subtitle">En el sistema</span>
            </div>
            <div class="mini-value purple-text">16</div>
          </div>
          <div class="mini-card green-light-bg">
             <div class="mini-icon-circle green-icon"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20"><path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm14.024-.983a1.125 1.125 0 010 1.966l-5.603 3.113A1.125 1.125 0 019 15.113V8.887c0-.857.921-1.4 1.671-.983l5.603 3.113z" clip-rule="evenodd" /></svg></div>
             <div class="mini-content">
              <span class="mini-title">Abiertos</span>
              <span class="mini-subtitle">Para inscripción</span>
            </div>
            <div class="mini-value green-text">0</div>
          </div>
          <div class="mini-card blue-light-bg">
             <div class="mini-icon-circle blue-icon"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20"><path d="M4.5 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM14.25 8.625a3.375 3.375 0 116.75 0 3.375 3.375 0 01-6.75 0zM1.5 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM17.25 19.128l-.001.144a2.25 2.25 0 01-.233.96 10.088 10.088 0 005.06-1.01.75.75 0 00.42-.643v-.291a2.25 2.25 0 00-2.25-2.25H18a2.25 2.25 0 00-2.25 2.25v.84z" /></svg></div>
             <div class="mini-content">
              <span class="mini-title">Participantes</span>
              <span class="mini-subtitle">Total registrados</span>
            </div>
            <div class="mini-value blue-text">81</div>
          </div>
        </div>

          <div class="stat-block-container">
            <div class="block-header">
              <h3>
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="24" height="24" aria-label="Users icon" role="img" style="color: #2563EB; vertical-align: middle; margin-right: 6px;">
                  <path d="M17 21v-2a4 4 0 00-4-4H9a4 4 0 00-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg> 
                Afiliaciones y Clubes
              </h3>
              <router-link to="/afiliaciones" style="text-decoration: none;">
            <span class="external-link-icon">↗</span>
          </router-link>
            </div>

            <div class="mini-card blue-bg">
              <div class="mini-icon-circle blue-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" aria-label="Flag icon" role="img">
                  <path fill-rule="evenodd" d="M5.5 3a.5.5 0 01.5.5V18a.5.5 0 01-1 0V3.5a.5.5 0 01.5-.5zm1 0a3 3 0 013-3h9a.5.5 0 01.5.5v16a.5.5 0 01-.5.5h-9a3 3 0 01-3-3V3z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div class="mini-content">
                <span class="mini-title">Total Clubes</span>
                <span class="mini-subtitle">Activos en sistema</span>
              </div>
              <div class="mini-value" style="color: #2563EB;">3</div>
            </div>

            <div class="mini-card bg-blue-100">
              <div class="mini-icon-circle icon-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" aria-label="Document icon" role="img">
                  <path fill-rule="evenodd" d="M7 2a2 2 0 00-2 2v16a2 2 0 002 2h10a2 2 0 002-2V8l-6-6H7zm2 7a1 1 0 112 0 1 1 0 01-2 0z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div class="mini-content">
                <span class="mini-title blue-700">Pendientes</span>
                <span class="mini-subtitle blue-500">Solicitudes por revisar</span>
              </div>
              <div class="mini-value" style="color: #2563EB;">4</div>
            </div>

            <div class="mini-card bg-blue-50">
              <div class="mini-icon-circle icon-blue-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" aria-label="Identification icon" role="img">
                  <path fill-rule="evenodd" d="M7 2a2 2 0 00-2 2v16a2 2 0 002 2h10a2 2 0 002-2V4a2 2 0 00-2-2H7zm5 7a3 3 0 10-6 0 3 3 0 006 0zM8 15a5 5 0 0110 0v1H8v-1z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div class="mini-content">
                <span class="mini-title blue-700">Carnets</span>
                <span class="mini-subtitle blue-500">Emitidos total</span>
              </div>
              <div class="mini-value" style="color: #2563EB;">672</div>
            </div>
        </div>

      </section>

      <section class="bottom-grid">
        
        <div class="stat-block-container activity-panel">
          <div class="block-header">
<h3>
  <svg class="icon-header" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" height="20" aria-label="Clock icon" role="img" style="color: #4B5563; vertical-align: middle;">
    <path fill-rule="evenodd" d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm.75 5a.75.75 0 10-1.5 0v5.25l4.5 2.7a.75.75 0 10.75-1.3l-3.75-2.25z" clip-rule="evenodd"/>
  </svg>
  Actividad Reciente
</h3>
<router-link to="/usuarios/gestion" style="text-decoration: none;">
  <span class="view-all-link">↗</span>
</router-link>
</div>

<div class="activity-group">
  <h4 class="green-text-border">Últimos Usuarios Registrados</h4>
  <ul class="activity-list">
    <li>
      <span>Francisco Fernando Monsalve Duarte</span>
      <span class="date">1 week ago</span>
    </li>
    <li>
      <span>julio rafael osorio correa</span>
      <span class="date">1 week ago</span>
    </li>
    <li>
      <span>Cliford David Miranda Márquez</span>
      <span class="date">1 week ago</span>
    </li>
  </ul>
  <span
  class="activity-link green-link"
  @click="$router.push('/usuarios/gestion')"
  style="cursor: pointer;"
>
  → Ver todos los usuarios
</span>

</div>

          <div class="activity-group">
            <h4 class="red-text-border">Últimas Armas Registradas</h4>
            <ul class="activity-list">
              <li>
                <span>PISTOLA - ABRAHAM ELIAS SARQUIS LUNA</span>
                <span class="date">1 month ago</span>
              </li>
              <li>
                <span>PISTOLA - TITO MOISES BOLAÑO MEZA</span>
                <span class="date">2 months ago</span>
              </li>
              <li>
                <span>PISTOLA TRAUMATICA - CARLOS ALBERTO HERNANDEZ BEDOYA</span>
                <span class="date">3 months ago</span>
              </li>
            </ul>

            <span
                class="activity-link red-link"
                @click="$router.push('/usuarios/armas')"
                style="cursor: pointer;"
              >
                → Ver todas las armas
              </span>
          </div>

          <div class="activity-group">
            <h4 class="green-text-border">Últimas Ventas</h4>

             <span
                class="activity-link green-link"
                @click="$router.push('/ventas/gestion')"
                style="cursor: pointer;"
              >
                → Ver todas las ventas
              </span>
          </div>
        </div>

        <div class="stat-block-container quick-actions-panel">
          <div class="block-header">
            <h3><svg class="icon-header" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="24" height="24" aria-label="Lightning bolt icon" role="img" style="color: #84CC16; vertical-align: middle; margin-right: 6px;"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg> Acciones Rápidas</h3>
          </div>
          
          <div class="action-group blue-box">
<div class="action-title">
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="16" height="16" aria-label="Users icon" role="img" style="color: #22C55E; vertical-align: middle;">
    <path d="M17 21v-2a4 4 0 00-4-4H9a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
  Usuarios y Afiliaciones
</div>
             <div class="btn-row">
             <button
                  class="btn btn-green"
                  @click="$router.push('/crearUsuario')"
                >
                  + Nuevo Usuario
                </button>

                <button
                  class="btn btn-blue"
                  @click="$router.push('/usuarios/gestion')"
                >
                  ≡ Ver Usuarios
                </button>
             </div>
          </div>

          <div class="action-group red-box">
<div class="action-title">
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="16" height="16" aria-label="Gun icon" role="img" style="color: #EF4444; vertical-align: middle;">
    <path fill-rule="evenodd" d="M6 21h12v-2H6v2zm6-16a4 4 0 100 8 4 4 0 000-8zm0-2a6 6 0 010 12 6 6 0 010-12z" clip-rule="evenodd"/>
  </svg>
  Registro de Armas
</div>
             <div class="btn-row">
               <button
                  class="btn btn-red"
                  @click="$router.push('/registroArmas')"
                >
                  + Nueva Arma
                </button>

                <button
                  class="btn btn-orange"
                  @click="$router.push('/usuarios/armas')"
                >
                  ≡ Ver Armas
                </button>
             </div>
          </div>

           <div class="action-group green-box">
<div class="action-title">
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="16" height="16" aria-label="Shopping cart icon" role="img" style="color: #14B8A6; vertical-align: middle;">
    <path d="M3 3h2l.4 2M7 13h14l-1.35 6H6.15L7 13zM7 13l-4-8H1" />
  </svg>
  Ventas y Productos
</div>
             <div class="btn-row">
              <button
                  class="btn btn-teal"
                  @click="$router.push('/nuevaVenta')"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" height="20" aria-label="Fax icon" role="img" style="vertical-align: middle; margin-right: 4px;">
                    <path fill-rule="evenodd" d="M3 3v8a3 3 0 003 3h2v3a3 3 0 003 3h2a3 3 0 003-3v-3h2a3 3 0 003-3V3H3zm13 10v6a1 1 0 01-1 1H9a1 1 0 01-1-1v-6h8zm-6-2a1 1 0 112 0 1 1 0 01-2 0z" clip-rule="evenodd"/>
                  </svg>
                  Nueva Venta
                </button>

                <button
                  class="btn btn-emerald"
                  @click="$router.push('/ventas/gestion')"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" height="20" aria-label="Document icon" role="img" style="vertical-align: middle; margin-right: 4px;">
                    <path fill-rule="evenodd" d="M9 2a4 4 0 00-4 4v12a2 2 0 002 2h9a4 4 0 004-4V6a4 4 0 00-4-4H9zm1 11a1 1 0 012 0v3a1 1 0 01-2 0v-3zm-3-5a1 1 0 011-1h6a1 1 0 011 1v1H7v-1z" clip-rule="evenodd"/>
                  </svg>
                  Ver Ventas
                </button>
             </div>
          </div>

          <div class="action-group purple-box">
<div class="action-title">
  <svg class="trophy-icon" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="32" height="32" aria-label="Trophy icon" role="img" style="color: #A855F7; margin-right: 6px;">
    <path fill-rule="evenodd" d="M12 2l1.09 3.4h3.58l-2.9 2.11 1.09 3.4-2.9-2.11-2.9 2.11 1.09-3.4-2.9-2.11h3.58L12 2z" clip-rule="evenodd"/>
  </svg>
  Torneos
</div>
             <div class="btn-row">
               <button
                  class="btn btn-purple"
                  @click="$router.push('/torneos/crear')"
                >
                  + Nuevo Torneo
                </button>

                <button
                  class="btn btn-indigo"
                  @click="$router.push('/torneos/gestion')"
                >
                  ≡ Ver Torneos
                </button>
             </div>
          </div>

          <div class="action-group yellow-box">
             <div class="action-title"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="22" height="22" aria-label="Warning icon" role="img" style="color: #B45309; vertical-align: middle; margin-right: 6px;"><path fill-rule="evenodd" d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm.75 5a.75.75 0 10-1.5 0v5.25l4.5 2.7a.75.75 0 10.75-1.3l-3.75-2.25z" clip-rule="evenodd"/></svg> Alertas Importantes</div>
          <button
            class="btn btn-yellow-full"
            @click="$router.push('/usuarios/gestion')"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="16" height="16" aria-label="Clock icon" role="img" style="color: #B45309; vertical-align: middle;">
              <path fill-rule="evenodd" d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm.75 5a.75.75 0 10-1.5 0v5.25l4.5 2.7a.75.75 0 10.75-1.3l-3.75-2.25z" clip-rule="evenodd"/>
            </svg>
            3 Expiraciones Pendientes
          </button>

          </div>

        </div>
      </section>

<footer class="dashboard-footer">
  <div class="copyright">
    © 2025 Liga de Tiro Magdalena. Todos los derechos reservados. | Diseñado por <span class="brand-link">A.R.</span>
  </div>
  <div class="footer-buttons">
   <button
        class="btn-config"
        @click="$router.push('/business')"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="16" height="16" aria-label="Settings icon" role="img" style="color: white; vertical-align: middle;">
          <path d="M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z" />
          <path fill-rule="evenodd" d="M19.43 12.98a6.71 6.71 0 000-1.96l2.11-1.65a.75.75 0 00-.04-1.17l-2-1.73a.75.75 0 00-1.16.27l-2.49 3.02a6.8 6.8 0 00-2.36-.5V6.25a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75v2.67a6.8 6.8 0 00-2.36.5L5.56 7.06a.75.75 0 00-1.15-.27l-2 1.73a.75.75 0 00-.04 1.17l2.1 1.65a6.71 6.71 0 000 1.96l-2.1 1.65a.75.75 0 00.04 1.17l2 1.73a.75.75 0 001.16-.27l2.49-3.02a6.8 6.8 0 002.36.5v2.67a.75.75 0 00.75.75h3a.75.75 0 00.75-.75v-2.67a6.8 6.8 0 002.36-.5l2.49 3.02a.75.75 0 001.15.27l2-1.73a.75.75 0 00.04-1.17l-2.11-1.65z" clip-rule="evenodd" />
        </svg>
        Configuración
      </button>

   <button
        class="btn-report"
        @click="$router.push('/ventas/reportes')"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="16" height="16" aria-label="Reports icon" role="img" style="color: white; vertical-align: middle;">
          <path fill-rule="evenodd" d="M9 2a4 4 0 00-4 4v12a2 2 0 002 2h9a4 4 0 004-4V6a4 4 0 00-4-4H9zm1 11a1 1 0 012 0v3a1 1 0 01-2 0v-3zm-3-5a1 1 0 011-1h6a1 1 0 011 1v1H7v-1z" clip-rule="evenodd" />
        </svg>
        Reportes de Ventas
      </button>

  </div>
</footer>

    </main>
  </div>
</template>

<script>
import EncabezadoAdmin from './EncabezadoAdmin.vue'; // Asumiendo que el archivo se llama así

export default {
  name: "DashboardAdmin",
  components: {
    EncabezadoAdmin
  },
  data() {
    return {
      currentDate: '',
      currentTime: ''
    };
  },
  mounted() {
    this.updateTime();
    setInterval(this.updateTime, 1000);
    this.formatDate();
  },
  methods: {
    updateTime() {
      const now = new Date();
      this.currentTime = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    },
    formatDate() {
      const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      const today = new Date();
      // Ejemplo: martes, 25 de noviembre de 2025
      this.currentDate = today.toLocaleDateString('es-ES', options);
    }
  }
};
</script>

<style scoped>
@import url('https://fonts.bunny.net/css?family=figtree:400,500,600,700&display=swap');

/* --- LAYOUT GENERAL --- */
.dashboard-wrapper {
  background-color: #F3F4F6; /* Fondo gris claro general */
  min-height: 100vh;
  font-family: 'Figtree', sans-serif;
}

.main-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 30px;
}

/* --- HEADERS --- */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.header-text h1 {
  font-size: 24px;
  font-weight: 700;
  color: #111827;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 10px;
}
.header-text p {
  color: #6B7280;
  margin: 5px 0 0 35px; /* Indentado para alinear con texto h1 */
  font-size: 14px;
}

.header-status {
  display: flex;
  gap: 15px;
  align-items: center;
}

.status-badge {
  background-color: #DCFCE7;
  color: #166534;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
}

.dot {
  width: 8px;
  height: 8px;
  background-color: #22C55E;
  border-radius: 50%;
}

.clock {
  color: #4B5563;
  font-weight: 500;
  font-size: 14px;
}

/* --- SECCIÓN 1: KPI CARDS --- */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 10px;
  transform: translateY(-60px);
}


.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 10px;
}

.bottom-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 10px;
}
/* --- SECCIÓN 3: BOTTOM GRID --- */
.bottom-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 10px;
  transform: translateY(-350px);
}

.kpi-card {
  background: white;
  border-radius: 12px;
  padding: 20px 20px 0 20px; /* Padding bottom 0 para la barra */
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 160px;
  border: 1px solid rgba(0,0,0,0.03);
  overflow: hidden;
}

/* Colores de Borde/Fondo sutil */
.kpi-card.blue { background: #EFF6FF; border: 1px solid #DBEAFE; }
.kpi-card.green { background: #F0FDF4; border: 1px solid #DCFCE7; }
.kpi-card.purple { background: #F5F3FF; border: 1px solid #EDE9FE; }
.kpi-card.yellow { background: #FFFBEB; border: 1px solid #FEF3C7; }
.kpi-card.red { background: #FEF2F2; border: 1px solid #FEE2E2; }

.kpi-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.kpi-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; }
.blue .kpi-label { color: #2563EB; }
.green .kpi-label { color: #16A34A; }
.purple .kpi-label { color: #7C3AED; }
.yellow .kpi-label { color: #D97706; }
.red .kpi-label { color: #DC2626; }

.kpi-value { font-size: 32px; font-weight: 700; color: #1F2937; margin: 5px 0; }
.kpi-sub { font-size: 12px; color: #6B7280; }

.kpi-icon-circle {
  width: 45px; height: 45px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  color: white; box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}
.blue-circle { background: #3B82F6; }
.green-circle { background: #22C55E; }
.purple-circle { background: #8B5CF6; }
.yellow-circle { background: #F59E0B; }
.red-circle { background: #EF4444; }
.icon-lg { width: 24px; height: 24px; }

/* Barras de progreso decorativas */
.progress-bar-bg {
  height: 6px; width: 100%; background: rgba(0,0,0,0.05); margin-top: auto; border-radius: 3px; margin-bottom: 20px; overflow: hidden;
}
.progress-fill { height: 100%; border-radius: 3px; }
.blue .progress-fill { background: #3B82F6; }
.green .progress-fill { background: #22C55E; }
.purple .progress-fill { background: #A855F7; }
.yellow .progress-fill { background: #F59E0B; }
.red .progress-fill { background: #EF4444; }

/* --- SECCIÓN 2: STATS GRID --- */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 30px;
  transform: translateY(-190px);
}

.stats-grid .external-link-icon {
  font-size: 22px; /* Increase icon size only inside stats-grid section */
}
.stats-grid > .stat-block-container:nth-child(1) .external-link-icon {
  color: #EF4444; /* red for Registro de Armas */
}
.stats-grid > .stat-block-container:nth-child(2) .external-link-icon {
  color: #22C55E; /* green for Sistema de Ventas */
}
.stats-grid > .stat-block-container:nth-child(3) .external-link-icon {
  color: #A855F7; /* purple for Sistema de Torneos */
}
.stats-grid > .stat-block-container:nth-child(4) .external-link-icon {
  color: #2563EB; /* blue for Afiliaciones y Clubes */
}

.stat-block-container {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.block-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; }
.block-header h3 { font-size: 16px; font-weight: 700; color: #1F2937; margin: 0; display: flex; align-items: center; gap: 8px; }
.external-link-icon { color: #6B7280; cursor: pointer; font-size: 14px; }

/* Mini Cards inside Stats Grid */
.mini-card {
  display: flex;
  align-items: center;
  padding: 12px 15px;
  border-radius: 8px;
  justify-content: space-between;
}

.mini-card.blue-bg { background: #EFF6FF; }
.mini-card.cyan-bg { background: #ECFEFF; }
.mini-card.purple-bg { background: #F5F3FF; }
.mini-card.red-bg { background: #FEF2F2; }
.mini-card.orange-bg { background: #EFF6FF; } /* Changed to light blue background */
.mini-card.yellow-light-bg { background: #DBEAFE; } /* Changed to a different light blue shade */

.bg-blue-100 {
  background: #DBEAFE; /* Light blue background */
}
.bg-blue-50 {
  background: #EFF6FF; /* Lighter blue background */
}
.icon-blue-600 {
  background: #2563EB; /* Blue 600 */
  color: white;
}
.icon-blue-400 {
  background: #60A5FA; /* Blue 400 */
  color: white;
}
.mini-card.yellow-light-bg { background: #FEFCE8; }
.mini-card.green-light-bg { background: #F0FDF4; }
.mini-card.blue-light-bg { background: #EFF6FF; }
.mini-card.purple-light-bg { background: #FAF5FF; }

.mini-icon-circle {
  width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 12px;
}
.blue-icon { background: #3B82F6; color: white; }
.cyan-icon { background: #06B6D4; color: white; }
.purple-icon { background: #8B5CF6; color: white; }
.red-icon { background: #EF4444; color: white; }
.orange-icon { background: #F97316; color: white; }
.yellow-icon { background: #EAB308; color: white; }
.green-icon { background: #10B981; color: white; }

.mini-content { flex: 1; display: flex; flex-direction: column; }
.mini-title { font-size: 13px; font-weight: 600; color: #374151; }
.mini-subtitle { font-size: 11px; color: #6B7280; }

.mini-value { font-size: 18px; font-weight: 700; }
.blue-text { color: #2563EB; }
.cyan-text { color: #0891B2; }
.purple-text { color: #7C3AED; }
.red-text { color: #DC2626; }
.orange-text { color: #C2410C; }
.yellow-text { color: #B45309; }
.green-text { color: #059669; }


/* --- SECCIÓN 3: BOTTOM GRID --- */
.bottom-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 30px;
}

/* Actividad */
.activity-panel { height: 100%; }
.view-all-link { font-size: 24px; color: #3B82F6; cursor: pointer; }

.activity-group { margin-bottom: 20px; border-left: 2px solid #E5E7EB; padding-left: 15px; }
.activity-group h4 { font-size: 14px; margin: 0 0 10px 0; color: #111827; }

/* Colored borders for activity groups */
.activity-group:nth-child(2) { border-left-color: #10B981; }
.activity-group:nth-child(3) { border-left-color: #EF4444; }
.activity-group:nth-child(4) { border-left-color: #10B981; }

.green-text-border { color: #059669 !important; }
.red-text-border { color: #DC2626 !important; }

.activity-list { list-style: none; padding: 0; margin: 0; }
.activity-list li { display: flex; justify-content: space-between; font-size: 13px; color: #4B5563; margin-bottom: 8px; }
.activity-list li .date { color: #9CA3AF; font-size: 12px; }

.activity-link { font-size: 12px; font-weight: 600; cursor: pointer; display: block; margin-top: 5px; }
.green-link { color: #10B981; }
.red-link { color: #EF4444; }


/* Acciones Rápidas */
.quick-actions-panel {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.action-group { padding: 15px; border-radius: 8px; border: 1px solid transparent; }
.blue-box { background: #EFF6FF; border-color: #DBEAFE; }
.red-box { background: #FEF2F2; border-color: #FEE2E2; }
.green-box { background: #F0FDF4; border-color: #DCFCE7; }
.purple-box { background: #FAF5FF; border-color: #F3E8FF; }
.yellow-box { background: #FFFBEB; border-color: #FEF3C7; }

.action-title { font-weight: 700; color: #374151; margin-bottom: 10px; font-size: 14px; display: flex; align-items: center; gap: 6px; }

.btn-row { display: flex; gap: 10px; }
.btn { flex: 1; border: none; padding: 10px; border-radius: 6px; color: white; font-weight: 600; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 5px; transition: opacity 0.2s; }
.btn:hover { opacity: 0.9; }

.btn-green { background: #22C55E; }
.btn-blue { background: #3B82F6; }
.btn-red { background: #EF4444; }
.btn-orange { background: #F97316; }
.btn-teal { background: #14B8A6; }
.btn-emerald { background: #10B981; }
.btn-purple { background: #A855F7; }
.btn-indigo { background: #6366F1; }
.btn-yellow-full { width: 100%; background: #F59E0B; border: none; padding: 10px; border-radius: 6px; color: white; font-weight: 600; cursor: pointer; }


/* --- FOOTER --- */
.dashboard-footer {
  background: white;
  padding: 15px 25px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  margin-top: 20px;
  margin-top: -420px;
}

.copyright { color: #6B7280; font-size: 13px; }
.brand-link { color: #4F46E5; font-weight: 600; }

.footer-buttons { display: flex; gap: 10px; }
.btn-config, .btn-report {
  padding: 8px 16px; border: none; border-radius: 6px; font-weight: 600; font-size: 13px; cursor: pointer; color: white;
}
.btn-config { background: #4F46E5; }
.btn-report { background: #A855F7; }


/* --- RESPONSIVE --- */
@media (max-width: 1200px) {
  .stats-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 768px) {
  .stats-grid { grid-template-columns: 1fr; }
  .bottom-grid { grid-template-columns: 1fr; }
  .dashboard-footer { flex-direction: column; gap: 15px; text-align: center; }
  /*.header-status { display: none; } Ocultar status en móvil si es necesario */
  .page-header { flex-direction: column; align-items: flex-start; gap: 10px; }
  .header-text p { margin-left: 0; }
}
.action-title svg {
  margin-right: 6px;
}

.trophy-icon {
  width: 32px !important;
  height: 32px !important;
  vertical-align: middle;
  margin-right: 8px;
}
</style>
