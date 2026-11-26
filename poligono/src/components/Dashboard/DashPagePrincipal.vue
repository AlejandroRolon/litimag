<template>
  <div class="dashboard-layout">
    <EncabezadoComponent />
    <main class="main-content">
      <div class="content-container">
        <h1 class="page-title">Inicio</h1>

        <section class="cards-container">
          <article class="card card-blue">
            <div class="card-icon-container">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="card-icon-svg">
                <path fill-rule="evenodd" d="M11.097 1.515a.75.75 0 01.589.882L10.666 7.5h4.47l1.019-5.103a.75.75 0 011.47.294L16.666 7.5h3.584a.75.75 0 010 1.5h-3.884l-1.043 5.216h4.916a.75.75 0 010 1.5h-5.216l-1.019 5.103a.75.75 0 01-1.47-.294l.959-4.809H8.334l-1.019 5.103a.75.75 0 01-1.47-.294l.959-4.809H3.218a.75.75 0 010-1.5h3.884l1.043-5.216H3.218a.75.75 0 010-1.5h5.216l1.019-5.103a.75.75 0 01.882-.589zm-1.196 7.485l-1.043 5.216h4.47l1.043-5.216h-4.47z" clip-rule="evenodd" />
              </svg>
            </div>
            <div class="card-text">
              <h2>Mi Carnet Digital</h2>
              <p>Visualiza y descarga tu carnet con código QR</p>
            </div>
            <div class="card-action">
              <router-link to="/carnet" class="btn btn-blue">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="btn-icon">
                  <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                  <path fill-rule="evenodd" d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z" clip-rule="evenodd" />
                </svg>
                Ver Carnet
              </router-link>
            </div>
          </article>

          <article class="card card-green">
            <div class="card-icon-container">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="card-icon-svg">
                <path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clip-rule="evenodd" />
              </svg>
            </div>
            <div class="card-text">
              <h2>Estado de Afiliación</h2>
              <p class="status-text">Afiliación Aprobada</p>
            </div>
          </article>

          <article class="card card-purple">
            <div class="card-icon-container">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="card-icon-svg">
                <path fill-rule="evenodd" d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 00-.584.859 6.753 6.753 0 006.138 5.6 6.73 6.73 0 002.743 1.346A6.707 6.707 0 019.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 00-2.25 2.25c0 .414.336.75.75.75h14.25c.414 0 .75-.336.75-.75a2.25 2.25 0 00-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 01-1.112-3.173 6.73 6.73 0 002.743-1.347 6.753 6.753 0 006.139-5.6.75.75 0 00-.585-.858 47.077 47.077 0 00-3.07-.543V2.62a.75.75 0 00-.658-.744 49.22 49.22 0 00-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 00-.657.744zm0 2.629c0 1.196.312 2.32.857 3.294A5.266 5.266 0 013.16 5.337a45.6 45.6 0 012.006-.343v.256zm13.5 0v-.256c.674.1 1.343.214 2.006.343a5.265 5.265 0 01-2.863 3.207 6.72 6.72 0 00.857-3.294z" clip-rule="evenodd" />
              </svg>
            </div>
            <div class="card-text">
              <h2>Torneos</h2>
              <div class="stats">
                <span>Activos: <strong class="stat-number active-stat">{{ tournamentStats.active }}</strong></span>
                <span>Ganados: <strong class="stat-number earned-stat">{{ tournamentStats.won }}</strong></span>
              </div>
            </div>
            <div class="card-action">
              <router-link to="/torneos" class="btn btn-purple" role="button">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="btn-icon">
                  <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                  <path fill-rule="evenodd" d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z" clip-rule="evenodd" />
                </svg>
                Ver Torneos
              </router-link>
            </div>
          </article>

        </section>
      </div>
    </main>
  </div>
</template>

<script>
import EncabezadoComponent from './EncabezadoComponent.vue'

export default {
  name: 'DashboardHome',
  components: {
    EncabezadoComponent
  },
  data() {
    return {
      tournamentStats: {
        active: 0,
        won: 0
      }
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap');

.dashboard-layout {
  --bg-main: #f5f6fa;
  --bg-white: #ffffff;
  --text-dark: #333333;
  --text-light: #666666;
  --primary-blue: #2f66f6;
  
  --card-blue-bg: #eef4ff;
  --card-blue-icon: #dce9ff;
  --card-green-bg: #f0fcf4;
  --card-green-icon: #dcfce7;
  --card-purple-bg: #f7f0ff;
  --card-purple-icon: #efe5fd;
  --btn-purple: #a832e4;

  font-family: 'Figtree', 'Segoe UI', sans-serif;
  background-color: var(--bg-main);
  color: var(--text-dark);
  min-height: 100vh;
}

/* --- Header --- */
.main-header {
  background-color: var(--bg-white);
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
  color: var(--text-light);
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
.main-nav a {
  text-decoration: none;
  color: var(--text-light);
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

.main-nav a:hover {
  color: var(--primary-blue);
}

.main-nav a.active {
  color: var(--primary-blue);
  border-bottom-color: var(--primary-blue);
}

/* Aseguramos que los spans (texto) estén centrados */
.main-nav a span {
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
  color: var(--text-light);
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
  background-color: var(--bg-white);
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
  color: var(--text-dark);
  font-size: 14px;
  font-weight: 500;
  transition: background-color 0.2s;
}

.user-dropdown li a:hover {
  background-color: #f5f6fa;
  color: var(--primary-blue);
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
.card-icon-svg { width: 24px; height: 24px; }
.btn-icon { width: 16px; height: 16px; }

/* --- Contenido y Cards --- */
.main-content { padding: 40px 30px; }
.content-container { max-width: 900px; margin: 0 auto; }
.page-title { font-size: 24px; font-weight: 600; margin-bottom: 30px; color: var(--text-dark); }
.cards-container { display: flex; flex-direction: column; gap: 20px; background-color: var(--bg-white); padding: 30px; border-radius: 12px; box-shadow: 0 2px 15px rgba(0,0,0,0.03); }
.card { display: flex; align-items: center; padding: 20px 25px; border-radius: 10px; }
.card-icon-container { width: 50px; height: 50px; border-radius: 50%; display: flex; justify-content: center; align-items: center; margin-right: 20px; flex-shrink: 0; }
.card-text { flex-grow: 1; }
.card-text h2 { font-size: 18px; font-weight: 600; margin-bottom: 5px; margin-top: 0; color: var(--text-dark); }
.card-text p { font-size: 14px; color: var(--text-light); margin: 0; }
.btn { padding: 10px 20px; border: none; border-radius: 6px; font-size: 14px; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: opacity 0.2s; }
.btn:hover { opacity: 0.9; }

.card-blue { background-color: var(--card-blue-bg); }
.card-blue .card-icon-container { background-color: var(--card-blue-icon); color: var(--primary-blue); }
.btn-blue { background-color: var(--primary-blue); color: white; }
.card-green { background-color: var(--card-green-bg); }
.card-green .card-icon-container { background-color: var(--card-green-icon); color: #2ecc71; }
.status-text { color: var(--text-dark); font-weight: 500; }
.card-purple { background-color: var(--card-purple-bg); }
.card-purple .card-icon-container { background-color: var(--card-purple-icon); color: var(--btn-purple); }
.btn-purple { background-color: var(--btn-purple); color: white; }
.stats { margin-top: 5px; }
.stats span { font-size: 14px; color: var(--text-light); margin-right: 15px; }
.stat-number { font-weight: 600; }
.active-stat { color: var(--btn-purple); }
.earned-stat { color: #e67e22; }

@media (max-width: 768px) {
  .header-container { padding: 0 15px; }
  .main-nav ul, .user-name { display: none; }
  .card { flex-wrap: wrap; }
  .card-action { width: 100%; margin-top: 15px; display: flex; justify-content: flex-end; }
}
</style>