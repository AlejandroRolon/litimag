<template>
  <div class="page-container">
    <EncabezadoAdmin />

    <div class="main-content">
      
      <div class="header-with-back-button">
        <h2 class="title-main">Ranking Global de Torneos</h2>
        <button class="btn-volver-dash" @click="goBack">
            ← Volver
        </button>
      </div>

      <div class="dashboard-grid">
        
        <div class="ranking-column">
          <div class="card ranking-card">
            <h3 class="card-title">🏆 Top Ganadores</h3>
            <div class="ranking-info">
                <p class="ranking-description">
                    Ranking Global:
                    <span class="tip-text">
                        Este ranking incluye tanto usuarios registrados como participantes invitados.
                    </span>
                    <span class="tip-text">
                        Los participantes invitados se muestran con un <span class="badge badge-green">badge verde</span>.
                    </span>
                    <span class="tip-text">
                        Ordena por número de victorias y luego por puntaje total.
                    </span>
                    <span class="tip-text">
                        <span class="icon-info">ⓘ</span> Se muestra el promedio de puntajes para cada ganador.
                    </span>
                </p>
            </div>

            <div class="ranking-list">
              <div v-for="(winner, index) in ranking" :key="index" :class="['winner-item', { 'is-invited': winner.isInvited }]">
                <div :class="['position-number', index < 3 ? `pos-${index + 1}` : '']">{{ index + 1 }}</div>
                <div class="winner-details">
                  <span class="winner-name">{{ winner.name }}</span>
                  <span v-if="winner.isInvited" class="badge badge-green">Participante Invitado</span>
                  <p class="winner-stats">
                    <span class="victories">{{ winner.victories }}</span> Victorias
                  </p>
                  <p class="winner-stats">
                    <span class="points">{{ winner.totalPoints.toFixed(2) }}</span> pts totales
                  </p>
                  <p class="winner-stats average">
                    Promedio: {{ winner.averagePoints.toFixed(2) }} pts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="finished-column">
          <div class="card finished-tournaments-card">
            <h3 class="card-title">✅ Torneos Finalizados</h3>

            <div class="tournament-list">
              <div v-for="(tournament, index) in finishedTournaments" :key="index" class="tournament-item">
                <h4 class="tournament-name">{{ tournament.name }}</h4>
                <p class="tournament-meta">
                  Finalizado: {{ tournament.date }} | 
                  <span class="participants-count">{{ tournament.participants }} participante{{ tournament.participants !== 1 ? 's' : '' }}</span>
                </p>

                <div v-if="tournament.podium.length" class="podium-list">
                  <h5 class="podium-title">Podio:</h5>
                  <div v-for="(winner, pIndex) in tournament.podium" :key="pIndex" class="podium-item">
                    <span :class="['podium-position', `pos-${pIndex + 1}`]">{{ pIndex + 1 }}</span>
                    <span class="podium-winner-name">{{ winner.name }}</span>
                    <span class="podium-score">{{ winner.score }}</span>
                  </div>
                </div>
                
                <button class="btn-ver-torneo" @click="viewTournament">Ver Torneo</button>
                <div v-if="index < finishedTournaments.length - 1" class="separator"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="stats-section">
        <h3 class="stats-title">📊 Estadísticas Generales</h3>
        <div class="stats-grid">
          <div v-for="stat in generalStats" :key="stat.label" :class="['stat-box', stat.class]">
            <span class="stat-icon">{{ stat.icon }}</span>
            <p class="stat-value">{{ stat.value }}</p>
            <p class="stat-label">{{ stat.label }}</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import EncabezadoAdmin from './EncabezadoAdmin.vue';
import { useRouter } from 'vue-router';

const router = useRouter();

// --- Datos Simulados del Video ---



// Ranking Global (Columna Izquierda)
const ranking = reactive([
  { name: 'Daniel Rolon', isInvited: false, victories: 2, totalPoints: 730.0, averagePoints: 365.0 },
  { name: 'Adriana de la Cruz', isInvited: true, victories: 2, totalPoints: 717.0, averagePoints: 358.5 },
  { name: 'Pedro Rangel', isInvited: false, victories: 2, totalPoints: 432.0, averagePoints: 216.0 },
  { name: 'Luis Becerra', isInvited: false, victories: 1, totalPoints: 535.0, averagePoints: 535.0 },
  { name: 'Karen Correa', isInvited: true, victories: 1, totalPoints: 534.0, averagePoints: 534.0 },
  { name: 'Jose Castellon', isInvited: false, victories: 1, totalPoints: 227.0, averagePoints: 227.0 },
  { name: 'Daniela Guerrero', isInvited: true, victories: 1, totalPoints: 219.0, averagePoints: 219.0 },
  { name: 'Pablo Castrillón', isInvited: false, victories: 1, totalPoints: 188.0, averagePoints: 188.0 },
  { name: 'Estrella Lobo', isInvited: true, victories: 1, totalPoints: 169.0, averagePoints: 169.0 },
  // ... más participantes ...
]);

// Torneos Finalizados (Columna Derecha)
const finishedTournaments = reactive([
  {
    name: 'SEGUNDO REGIONAL DE TIRO DEPORTIVO SIERRA NEVADA 2025',
    date: '10/08/2025',
    participants: 0,
    podium: [],
  },
  {
    name: 'SEGUNDO REGIONAL DE TIRO DEPORTIVO SIERRA NEVADA 2025: RECORRIDO DE TIRO (CATEGORIA FEMENINA)',
    date: '10/08/2025',
    participants: 6,
    podium: [
      { name: 'Estrella Lobo', score: '16 pts' },
      { name: 'Natalia Linares', score: '16 pts' },
      { name: 'Adriana de la Cruz', score: '16 pts' },
    ],
  },
  {
    name: 'SEGUNDO REGIONAL DE TIRO DEPORTIVO SIERRA NEVADA 2025: RECORRIDO DE TIRO (CATEGORIA MASCULINA)',
    date: '10/08/2025',
    participants: 13,
    podium: [
      { name: 'Pedro Rangel', score: '22 pts' },
      { name: 'Pablo Castrillón', score: '19 pts' },
      { name: 'Daniel Rolon', score: '19 pts' },
    ],
  },
  {
    name: 'SEGUNDO REGIONAL 2025: RIFLE 25 METROS CATEGORIA (PCP)',
    date: '10/08/2025',
    participants: 8,
    podium: [
      { name: 'Jose Castellón', score: '22 pts' },
      { name: 'Luis Rueda', score: '22 pts' },
      { name: 'Germán Barraza', score: '21 pts' },
    ],
  },
  // ... resto de torneos ...
]);

const goBack = () => {
 router.push('/torneos/gestion');
};

// Estadísticas Generales
const generalStats = reactive([
  { icon: '🏆', label: 'Total Torneos', value: 10, class: 'blue' },
  { icon: '👤', label: 'Participantes Únicos', value: 65, class: 'green' },
  { icon: '👑', label: 'Ganadores Únicos', value: 10, class: 'yellow' },
  { icon: '🏅', label: 'Total Victorias', value: 13, class: 'purple' },
]);

// --- Funciones de Navegación ---
const viewTournament = () => {
    router.push('/detalleTorneo');
};
</script>

<style scoped>
/* Reset y Estructura Base */
* {
  box-sizing: border-box;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.page-container {
  background-color: #f4f6f9;
  min-height: 100vh;
}

.main-content {
  padding: 20px 40px;
  max-width: 1400px;
  margin: 0 auto;
}

.title-main {
  font-size: 1.8rem;
  color: #333;
  font-weight: 600;
  margin-bottom: 30px;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 2fr; /* Ajuste para el diseño de ranking vs torneos */
  gap: 30px;
  margin-bottom: 40px;
}

/* Estilos para el Título y Botón "Volver" */
.header-with-back-button {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
}

.title-main {
    font-size: 1.8rem;
    color: #333;
    font-weight: 600;
    margin: 0; /* Asegurar que el título no tenga margen vertical extra */
}

/* Estilo para el botón de Volver (similar a la imagen image_f14fd4.png) */
.btn-volver-dash {
    background-color: #6c757d; /* Gris oscuro / Plomo */
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 4px;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    transition: background-color 0.2s;
}

.btn-volver-dash:hover {
    background-color: #5a6268;
}

/* --- Estilos Generales de Tarjetas --- */
.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  padding: 20px;
}

.card-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: #333;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
  margin-top: 0;
  margin-bottom: 15px;
}

/* =======================================
   1. Ranking Global (Columna Izquierda)
   ======================================= */
.ranking-card {
    padding-bottom: 0; /* Para que la lista fluya hasta el final */
}

.ranking-info {
    padding-bottom: 15px;
    border-bottom: 1px solid #eee;
    margin-bottom: 15px;
}

.ranking-description {
    font-size: 0.9rem;
    color: #555;
    margin: 0;
    line-height: 1.5;
}

.tip-text {
    display: block;
    font-size: 0.8rem;
    color: #777;
    margin-top: 5px;
}

.icon-info {
    color: #007bff;
    font-weight: bold;
}

.badge {
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 0.7rem;
    font-weight: 600;
    margin-left: 5px;
}

.badge-green {
    background-color: #e6ffed;
    color: #28a745;
}

.ranking-list {
    max-height: 700px; /* Limitar altura para hacer scroll */
    overflow-y: auto;
    padding-right: 10px; /* Espacio para la barra de scroll */
}

.winner-item {
    display: flex;
    align-items: flex-start;
    padding: 15px 0;
    border-bottom: 1px solid #eee;
}

.winner-item:last-child {
    border-bottom: none;
}

.position-number {
    width: 40px;
    height: 40px;
    background-color: #f0f0f0;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 1.2rem;
    font-weight: 700;
    color: #666;
    margin-right: 15px;
    flex-shrink: 0;
}

.position-number.pos-1 {
    background-color: #ffc107; /* Gold */
    color: white;
}

.position-number.pos-2 {
    background-color: #c0c0c0; /* Silver */
    color: white;
}

.position-number.pos-3 {
    background-color: #cd7f32; /* Bronze */
    color: white;
}

.winner-details {
    flex-grow: 1;
}

.winner-name {
    display: block;
    font-size: 1rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 5px;
}

.winner-stats {
    font-size: 0.85rem;
    color: #777;
    margin: 3px 0;
}

.victories {
    font-weight: 700;
    color: #007bff; /* Azul */
    font-size: 1rem;
}

.points {
    font-weight: 700;
    color: #28a745; /* Verde */
    font-size: 1rem;
}

.winner-stats.average {
    font-weight: 500;
    color: #999;
}

/* =======================================
   2. Torneos Finalizados (Columna Derecha)
   ======================================= */
.tournament-item {
    padding: 15px 0;
}

.tournament-name {
    font-size: 1rem;
    font-weight: 600;
    color: #333;
    margin-top: 0;
    margin-bottom: 5px;
}

.tournament-meta {
    font-size: 0.85rem;
    color: #666;
    margin-bottom: 10px;
}

.participants-count {
    font-weight: 600;
}

/* Podio */
.podium-list {
    margin-top: 10px;
    margin-bottom: 15px;
    padding-left: 0;
    list-style: none;
}

.podium-title {
    font-size: 0.9rem;
    font-weight: 700;
    color: #333;
    margin-bottom: 8px;
}

.podium-item {
    display: flex;
    align-items: center;
    font-size: 0.9rem;
    padding: 4px 0;
}

.podium-position {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: 700;
    margin-right: 10px;
    color: white;
}

.podium-position.pos-1 { background-color: #ffc107; } /* Oro */
.podium-position.pos-2 { background-color: #adb5bd; } /* Plata */
.podium-position.pos-3 { background-color: #6a004b; } /* Bronce (un color distintivo usado en la imagen) */

.podium-winner-name {
    flex-grow: 1;
    font-weight: 500;
}

.podium-score {
    font-weight: 600;
    color: #28a745;
}

.btn-ver-torneo {
    background: none;
    border: none;
    color: #007bff;
    font-size: 0.85rem;
    padding: 0;
    cursor: pointer;
    font-weight: 600;
    margin-top: 5px;
    text-decoration: underline;
}

.separator {
    height: 1px;
    background-color: #eee;
    margin-top: 15px;
}


/* =======================================
   3. Estadísticas Generales (Sección Inferior)
   ======================================= */
.stats-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #333;
    margin-bottom: 20px;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}

.stat-box {
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    border-left: 5px solid;
    text-align: center;
}

.stat-box.blue { border-left-color: #007bff; }
.stat-box.green { border-left-color: #28a745; }
.stat-box.yellow { border-left-color: #ffc107; }
.stat-box.purple { border-left-color: #6f42c1; }

.stat-icon {
    font-size: 1.5rem;
    display: block;
    margin-bottom: 5px;
}

.stat-value {
    font-size: 2rem;
    font-weight: 700;
    margin: 0 0 5px 0;
}

.stat-label {
    font-size: 0.9rem;
    color: #666;
    margin: 0;
}

/* Responsive */
@media (max-width: 1200px) {
    .dashboard-grid {
        grid-template-columns: 1fr;
    }
    .stats-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}
@media (max-width: 600px) {
    .main-content {
        padding: 20px;
    }
    .stats-grid {
        grid-template-columns: 1fr;
    }
}

</style>