<template>
  <div class="torneos-page">
    <EncabezadoComponent />

    <div class="content-container">
      <section class="hero-banner-torneo">
        <div class="hero-content-torneo">
          <h1 class="hero-title-torneo">Torneos de Tiro</h1>
          <p class="hero-subtitle-torneo">Únete a los torneos más emocionantes y demuestra tu habilidad</p>
          
          <button class="btn-ranking" @click="goToRanking">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="btn-icon">
              <path fill-rule="evenodd" d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 00-.584.859 6.753 6.753 0 006.138 5.6 6.73 6.73 0 002.743 1.346A6.707 6.707 0 019.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 00-2.25 2.25c0 .414.336.75.75.75h14.25c.414 0 .75-.336.75-.75a2.25 2.25 0 00-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 01-1.112-3.173 6.73 6.73 0 002.743-1.347 6.753 6.753 0 006.139-5.6.75.75 0 00-.585-.858 47.077 47.077 0 00-3.07-.543V2.62a.75.75 0 00-.658-.744 49.22 49.22 0 00-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 00-.657.744zm0 2.629c0 1.196.312 2.32.857 3.294A5.266 5.266 0 013.16 5.337a45.6 45.6 0 012.006-.343v.256zm13.5 0v-.256c.674.1 1.343.214 2.006.343a5.265 5.265 0 01-2.863 3.207 6.72 6.72 0 00.857-3.294z" clip-rule="evenodd" />
            </svg>
            Ver Ranking
          </button>
        </div>
      </section>

      <section class="empty-state">
        <div class="empty-icon-container">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="empty-icon">
            <path fill-rule="evenodd" d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 00-.584.859 6.753 6.753 0 006.138 5.6 6.73 6.73 0 002.743 1.346A6.707 6.707 0 019.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 00-2.25 2.25c0 .414.336.75.75.75h14.25c.414 0 .75-.336.75-.75a2.25 2.25 0 00-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 01-1.112-3.173 6.73 6.73 0 002.743-1.347 6.753 6.753 0 006.139-5.6.75.75 0 00-.585-.858 47.077 47.077 0 00-3.07-.543V2.62a.75.75 0 00-.658-.744 49.22 49.22 0 00-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 00-.657.744zm0 2.629c0 1.196.312 2.32.857 3.294A5.266 5.266 0 013.16 5.337a45.6 45.6 0 012.006-.343v.256zm13.5 0v-.256c.674.1 1.343.214 2.006.343a5.265 5.265 0 01-2.863 3.207 6.72 6.72 0 00.857-3.294z" clip-rule="evenodd" />
          </svg>
        </div>
        <h2 class="empty-title">No hay torneos disponibles actualmente</h2>
        <p class="empty-subtitle">Pronto habrá nuevos torneos disponibles. ¡Mantente atento!</p>
      </section>

    </div>
  </div>
</template>

<script>
import EncabezadoComponent from './EncabezadoComponent.vue'

export default {
  name: 'TorneosView',
  components: {
    EncabezadoComponent
  },
  methods: {
    goToRanking() {
      console.log("Navegando al ranking...");
       this.$router.push('/ranking')
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.bunny.net/css?family=figtree:400,500,600,700&display=swap');

.torneos-page {
  font-family: 'Figtree', 'Segoe UI', sans-serif;
  background-color: #f5f6fa;
  min-height: 100vh;
}

.content-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px;
}

.hero-banner-torneo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 90vw;            
  margin-left: 50%;           
  transform: translateX(-50%); 
  background: linear-gradient(90deg, #2563eb 0%, #9333ea 100%);
  border-radius: 12px;
  padding: 20px 100px;
  text-align: center;
  color: white;
  box-shadow: 0 4px 15px rgba(37, 99, 235, 0.2);
  margin-bottom: 40px;

  min-height: 85px;
}


.hero-content-torneo {
  width: 100%;
  max-width: 700px;  
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;           
}


.hero-title-torneo {
  font-size: 32px;
  font-weight: 700;
  margin: 0;
  color: white;
  text-shadow: none; 
}

.hero-subtitle-torneo {
  font-size: 17px;
  font-weight: 400;
  margin: 0 0 10px 0;  
  opacity: 0.95;
  color: white;
}

/* Botón "Ver Ranking" */
.btn-ranking {
  background-color: white;
  color: #2563eb; /* Texto azul */
  border: none;
  padding: 12px 30px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-ranking:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn-icon {
  width: 20px;
  height: 20px;
  color: #2563eb; /* Icono azul */
}

/* --- EMPTY STATE --- */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 20px;
}

.empty-icon-container {
  margin-bottom: 20px;
}

.empty-icon {
  width: 100px;
  height: 100px;
  color: #9ca3af; /* Gris suave */
  opacity: 0.8;
}

.empty-title {
  font-size: 20px;
  font-weight: 600;
  color: #4b5563;
  margin: 0 0 10px 0;
}

.empty-subtitle {
  font-size: 16px;
  color: #6b7280;
  margin: 0;
}

/* Responsividad */
@media (max-width: 768px) {
  .content-container {
    padding: 20px;
  }

  .hero-banner {
    padding: 40px 20px;
  }
  
  .hero-title {
    font-size: 24px;
  }
  
  .hero-subtitle {
    font-size: 16px;
  }
  
  .empty-icon {
    width: 80px;
    height: 80px;
  }
}
</style>