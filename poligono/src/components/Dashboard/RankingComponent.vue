<template>
  <div>
    <EncabezadoComponent />
  </div>
  <div class="ranking-de-campeones">

<section class="ranking-header">
      <div class="header-content" style="display:flex; align-items:center; gap:12px;">
<svg class="icon-trophy" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="flex-shrink:0; align-self: center;">
          <path d="M7 4V2H17V4H20V6.5C20 8.9 19.32 10.72 18.84 11.71C18.01 13.31 16.5 14.5 14.5 14.5H9.5C7.5 14.5 6 13.31 5.16 11.71C4.68 10.72 4 8.9 4 6.5V4H7ZM7 6H6V6.5C6 7.33 6.22 8 6.5 8.5H7V6ZM17 6H18V6.5C18 7.33 17.78 8 17.5 8.5H17V6ZM10 16.5H14V19C14 19.55 13.55 20 13 20H11C10.45 20 10 19.55 10 19V16.5Z" />
        </svg>
        <div class="text-content">
          <h1>Ranking de Campeones</h1>
          <p>Los mejores tiradores de nuestra liga</p>
        </div>
      </div>
    </section>

    <!-- FILTROS -->
    <section class="filter-section">
      <div class="filter-header">
<svg class="icon-filter" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
          <path d="M3 5H21L14 12.5V19L10 21V12.5L3 5Z"/>
        </svg>
        <strong>Filtrar Rankings</strong>
      </div>

      <div class="filters-row">
        <div class="filter-item">
          <label for="category" class="block font-medium text-gray-700" style="font-size: 0.85rem; margin-bottom: 0.5rem;">Categoría</label>
          <select v-model="selectedCategory" class="filter-select" id="category">
            <option value="all">Todas las categorías</option>
            <option value="masculino">Masculino</option>
            <option value="femenino">Femenino</option>
          </select>
        </div>

        <div class="filter-item">
          <label for="modality" class="block font-medium text-gray-700" style="font-size: 0.85rem; margin-bottom: 0.5rem;">Modalidad</label>
          <select v-model="selectedModality" class="filter-select" id="modality">
            <option value="all">Todas las modalidades</option>
            <option value="pistolas">Pistolas</option>
            <option value="rifles">Rifles</option>
            <option value="escopetas">Escopetas</option>
          </select>
        </div>

        <div class="filter-item button-item">
          <button class="btn-filter">
            Filtrar
            <svg class="icon-search" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </div>
    </section>

    <main class="main-content">
      <section class="ranking-global-card card">
        <h3 class="ranking-global-card-title">
          <svg class="icon-trophy-small" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
            <path d="M7 4V2H17V4H20V6.5C20 8.9 19.32 10.72 18.84 11.71C18.01 13.31 16.5 14.5 14.5 14.5H9.5C7.5 14.5 6 13.31 5.16 11.71C4.68 10.72 4 8.9 4 6.5V4H7ZM7 6H6V6.5C6 7.33 6.22 8 6.5 8.5H7V6ZM17 6H18V6.5C18 7.33 17.78 8 17.5 8.5H17V6ZM10 16.5H14V19C14 19.55 13.55 20 13 20H11C10.45 20 10 19.55 10 19V16.5Z" />
          </svg>
          Ranking Global - Ganadores
        </h3>
        <div class="no-winners no-winners-centered">
          <svg class="icon-trophy-large" width="64" height="64" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
            <path d="M7 4V2H17V4H20V6.5C20 8.9 19.32 10.72 18.84 11.71C18.01 13.31 16.5 14.5 14.5 14.5H9.5C7.5 14.5 6 13.31 5.16 11.71C4.68 10.72 4 8.9 4 6.5V4H7ZM7 6H6V6.5C6 7.33 6.22 8 6.5 8.5H7V6ZM17 6H18V6.5C18 7.33 17.78 8 17.5 8.5H17V6ZM10 16.5H14V19C14 19.55 13.55 20 13 20H11C10.45 20 10 19.55 10 19V16.5Z" />
          </svg>
          <p>Aún no hay ganadores registrados</p>
        </div>
      </section>

      <aside class="mejores-puntajes-card card">
        <h3>
          <svg class="icon-star" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
            <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/>
          </svg>
          Mejores Puntajes
        </h3>
        <ul class="scores-list">
          <li v-for="score in bestScores" :key="score.name" class="score-item">
            <div class="score-details">
              <span class="player-name">{{ score.name }}</span>
              <span class="player-info">{{ score.info }}</span>
            </div>
          <div class="score-value-container">
            <span class="player-score">{{ score.score.replace('$', '').replace(' puntos', '') }}</span>
            <div class="text-xs text-gray-500" style="color: gray; font-size: 0.75rem; text-align: center;">puntos</div>
          </div>
          </li>
        </ul>
      </aside>

      <aside class="estadisticas-card card">
        <h3>
<svg class="icon-chart" width="52" height="52" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
            <path d="M3 17h3v-7H3v7zm5 0h3v-4H8v4zm5 0h3v-10h-3v10zm5 0h3v-1h-3v1z"/>
          </svg>
          Estadísticas
        </h3>
        <ul class="stats-list">
          <li>Total Campeones<span>{{ stats.totalChampions }}</span></li>
          <li>Torneos Completados<span>{{ stats.completedTournaments }}</span></li>
          <li>Participaciones<span>{{ stats.participations }}</span></li>
        </ul>
      </aside>

<section class="torneos-recientes-section card">
  <h3>
    <svg class="icon-clock" width="20" height="20" viewBox="0 0 24 24" fill="#007bff" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <path d="M12 1a11 11 0 1011 11A11.013 11.013 0 0012 1zm0 20a9 9 0 119-9 9.01 9.01 0 01-9 9zm.5-9.75V7a.5.5 0 00-1 0v5a.5.5 0 00.29.45l3.5 2a.5.5 0 00.43-.9z"/>
    </svg>
    Torneos Recientes
  </h3>
  <div class="torneos-container" style="margin-top: 0;">
    <div class="tournaments-grid">
      <div v-for="tournament in recentTournaments" :key="tournament.id" class="tournament-card card">
        <div class="tournament-header">
          <h4>{{ tournament.name }}</h4>
          <span :class="['status', tournament.status.toLowerCase()]">{{ tournament.status }}</span>
        </div>
        <p class="tournament-date">{{ tournament.date }}</p>
        <div class="tournament-details">
          <svg class="icon-info" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
            <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
          </svg>
          <a href="#">Ver detalles</a>
        </div>
        <div v-if="tournament.winner" class="tournament-winner">
          <svg class="icon-trophy-small" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
            <path d="M7 4V2H17V4H20V6.5C20 8.9 19.32 10.72 18.84 11.71C18.01 13.31 16.5 14.5 14.5 14.5H9.5C7.5 14.5 6 13.31 5.16 11.71C4.68 10.72 4 8.9 4 6.5V4H7ZM7 6H6V6.5C6 7.33 6.22 8 6.5 8.5H7V6ZM17 6H18V6.5C18 7.33 17.78 8 17.5 8.5H17V6ZM10 16.5H14V19C14 19.55 13.55 20 13 20H11C10.45 20 10 19.55 10 19V16.5Z" />
          </svg>
          <span class="winner-name">{{ tournament.winner.name }}</span>
          <span class="winner-score">{{ tournament.winner.score }}</span>
        </div>
      </div>
    </div>
  </div>
</section>
    </main>
  </div>
</template>

<script>
import EncabezadoComponent from './EncabezadoComponent.vue';

export default {
  name: 'RankingDeCampeones',
  components: {
    EncabezadoComponent
  },
  data() {
    return {
      selectedCategory: 'all',
      selectedModality: 'all',
      bestScores: [
        { name: 'Daniel Rolon', info: 'PRIMERA REGIONAL SIERRA NAVARRA 202X, PISTOLA .X MS-X4C5 (CATEGORIA MASCULINA)', score: '$42.00 puntos' },
        { name: 'Luis Becerra', info: 'PRIMERA REGIONAL SIERRA NAVARRA 202X, RIFLE 10 METROS (CATEGORIA MASCULINA)', score: '$35.01 puntos' },
        { name: 'Karen Correa', info: 'PRIMERA REGIONAL SIERRA NAVARRA 202X, PISTOLA 10 MS-X4C5 (CATEGORIA FEMENINA)', score: '$34.00 puntos' },
        { name: 'Diego Torres', info: 'PRIMERA REGIONAL SIERRA NAVARRA 202X, PISTOLA 2X MS-X4C5 (CATEGORIA MASCULINA)', score: '$33.00 puntos' },
        { name: 'Ghilayra Torres', info: 'PRIMERA REGIONAL SIERRA NAVARRA 202X, PISTOLA 10 MS-X4C5 (CATEGORIA FEMENINA)', score: '$24.00 puntos' },
      ],
      stats: {
        totalChampions: 0,
        completedTournaments: 5,
        participations: 10,
      },
      recentTournaments: [
        {
          id: 1,
          name: 'SEGUNDO REGIONAL DE TIRO DEPORTIVO SIERRA NEVADA 2025',
          status: 'Finalizado',
          date: '10/0X/2024',
          winner: { name: 'Juan Castellon', score: '227.00' }
        },
        {
          id: 2,
          name: 'SEGUNDO REGIONAL DE TIRO DEPORTIVO SIERRA NEVADA 2025 (CATEGORIA FEMENINA',
          status: 'Finalizado',
          date: '10/0X/2024',
          winner: { name: 'Ada Loba', score: '16X.00' }
        },
        {
          id: 3,
          name: 'SEGUNDO REGIONAL DE TIRO DEPORTIVO SIERRA NEVADA 2025 (CATEGORIA MASCULINA)',
          status: 'Finalizado',
          date: '10/0X/2024',
          winner: { name: 'Pedro Angel', score: '226.00' }
        },
        {
          id: 4,
          name: 'SEGUNDO REGIONAL DE TIRO DEPORTIVO SIERRA NEVADA 2025, RIFLE 25 METROS (CATEGORIA PCP)',
          status: 'Finalizado',
          date: '10/0X/2024',
          winner: { name: 'Jose Castellon', score: '227.00' }
        },
        {
          id: 5,
          name: 'SEGUNDO REGIONAL DE TIRO DEPORTIVO SIERRA NEVADA 2025, RIFLE CATEGORIA (10 METROS)',
          status: 'Finalizado',
          date: '09/0X/2024',
          winner: { name: 'Aldo Castillon', score: '1X0.00' }
        },
      ]
    };
  },
};
</script>

<style scoped>
.ranking-de-campeones {
  font-family: 'Arial', sans-serif;
  background-color: #f8f9fa;
   min-height: calc(100vh - 70px);
  padding: 20px;
  box-sizing: border-box;
  color: #333;
}

.card {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 20px;
}

/* Header */
.ranking-header {
  background: linear-gradient(to right, #ffb347, #ff8c00); /* Degradado perfecto */
  max-width: 1200px;
  margin: 20px auto 40px auto;
  padding: 20px 40px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(255, 140, 0, 0.2);
  text-align: center;
  color: white;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.icon-trophy {
  display: block;            /* ⛔ evita line-height extra */
  height: 70px; 
  width: 52px;
  margin-top: -35px;    
  font-size: 3.5rem;
  filter: drop-shadow(0 4px 6px rgba(0,0,0,0.2));
}

.text-content h1 {
  margin: 0;
  font-size: 2.8rem;
  font-weight: 700;
  color: white;
  text-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.text-content p {
  margin: 8px 0 0;
  font-size: 1.3rem;
  color: rgba(255, 255, 255, 0.95);
  font-weight: 500;
}

/* Filter Section */
.filter-section {
 background-color: white;
  margin: 30px auto;
  padding: 25px 30px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  max-width: 1200px;
}

.filter-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  font-size: 1.1rem;
  color: #444;
}

.icon-filter {
  font-size: 1.4rem;
  color: #555;
}

.filter-header strong {
  font-weight: 600;
  font-size: 1.25rem;
}

.filters-row {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.filter-select {
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background-color: white;
  font-size: 1rem;
  min-width: 450px; /* Increased width */
  padding-right: 70px; /* Extra padding for arrow */
  color: #333;
  cursor: pointer;
  transition: all 0.2s;

  /* Hide native arrow */
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;

  /* Custom arrow with SVG data uri shifted more left */
  background-image: url("data:image/svg+xml,%3csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M1 1L6 6L11 1' stroke='%23333' stroke-width='2'/%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 15px center;
  background-size: 12px 8px;
}

.filter-select:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.15);
}

.btn-filter {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 12px 28px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.2s;
  box-shadow: 0 2px 6px rgba(0, 123, 255, 0.3);
}

.btn-filter:hover {
  background-color: #0056b3;
  transform: translateY(-1px);
}

.btn-filter:active {
  transform: translateY(0);
}

.icon-search {
  font-size: 1.1rem;
}

/* Responsive */
@media (max-width: 768px) {
  .ranking-header {
    padding: 25px 20px;
  }

  .header-content {
    flex-direction: column;
    text-align: center;
  }

  .text-content h1 {
    font-size: 2.2rem;
  }

  /* Smaller trophy and text in no-winners on medium screens */
  .no-winners-centered svg.icon-trophy-large {
    width: 48px;
    height: 48px;
    font-size: 3rem;
  }
  .no-winners-centered p {
    font-size: 1rem;
    margin: 0;
    line-height: 1.2;
  }

  .filter-section {
    margin: 20px 15px;
    padding: 20px;
  }

  .filters-row {
    flex-direction: column;
    align-items: stretch;
  }

  .filter-item {
    width: 100%;
    margin-right: 0;
    margin-bottom: 1rem;
    display: flex;
    flex-direction: column;
  }

  .filter-select,
  .btn-filter {
    width: 100%;
  }

  .btn-filter {
    margin-top: 0.5rem;
  }
}

.filter-item {
  display: flex;
  flex-direction: column;
  margin-right: 20px;
}
/* Main Content Layout */
.main-content {
  display: grid;
  grid-template-columns: 2fr 1fr; /* Global Ranking takes 2/3, sidebars take 1/3 */
  gap: 20px;
  margin: 20px auto;
  padding: 0 20px;
  max-width: 1200px;
}

.ranking-global-card {
  grid-column: 1 / 2;
  text-align: left;
  /* Remove flex display to avoid affecting children layout */
  min-height: 250px; /* Ensure it has some height */
  position: relative; /* for absolute positioning of child */
}

.ranking-global-card-title {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #555;
  font-size: 1.2em;
  margin-bottom: 20px;
}

.no-winners-centered {
  margin-top: 20px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  /* height removed for absolute centering */
}

.ranking-global-card .no-winners {
  align-self: center;
}

.ranking-global-card h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #555;
  font-size: 1.2em;
  margin-bottom: 20px;
}

.icon-trophy-small {
  font-size: 1.2em;
  color: #ffd700; /* Gold */
}

.no-winners {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-left: auto;
  margin-right: auto;
}

.icon-trophy-large {
  font-size: 4em;
  color: #ccc;
}

.no-winners p {
  color: #888;
  font-size: 1.1em;
}

.mejores-puntajes-card,
.estadisticas-card {
  grid-column: 2 / 3;
}

.mejores-puntajes-card h3,
.estadisticas-card h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #555;
  font-size: 1.2em;
  margin-top: 0;
  margin-bottom: 15px;
}

.icon-star {
  color: #ffc107; /* Yellow */
}

.icon-chart {
  color: #28a745; /* Green */
}

.scores-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.score-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 10px 10px;
  border-bottom: 1px solid #eee;
  background-color: #f9f9f9;
  border-radius: 8px;
  margin-bottom: 8px;
}

.score-item:last-child {
  border-bottom: none;
}

.score-details {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  margin-right: 10px;
}

.player-name {
  font-weight: bold;
  color: #333;
}

.player-info {
  font-size: 0.85em;
  color: #777;
}

.player-score {
  font-weight: bold;
  color: #dc3545; /* Red */
  white-space: nowrap; /* Prevent score from wrapping */
}

.stats-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.stats-list li {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
  font-size: 1em;
  color: #555;
}

.stats-list li:last-child {
  border-bottom: none;
}

.stats-list li span {
  font-weight: bold;
  color: #333;
}

/* Torneos Recientes Section */
.torneos-recientes-section {
  grid-column: 1 / 3; /* Spans across both columns */
  margin-top: 20px;
}

.torneos-recientes-section h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #555;
  font-size: 1.4em;
  margin-bottom: 20px;
  padding: 0 10px; /* Aligns with cards */
}

.icon-calendar {
  color: #6c757d; /* Gray */
}

.tournaments-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 10px;
}

.tournament-card {
  display: flex;
  flex-direction: column;
  padding: 10px;
  font-size: 0.85rem;
  width: 220px;
  min-height: 200px;
  border-radius: 8px;
  box-sizing: border-box;
  overflow: hidden;
}

.tournament-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.tournament-card h4 {
  margin: 0;
  font-size: 0.85rem;
  color: #333;
  white-space: normal;
  overflow-wrap: break-word;
}

.status {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.8em;
  font-weight: bold;
}

.status.finalizado {
  background-color: #d4edda; /* Light green */
  color: #28a745; /* Green */
}

.tournament-date {
  font-size: 0.9em;
  color: #777;
  margin-bottom: 15px;
}

.tournament-details {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 15px;
}

.tournament-details a {
  color: #007bff;
  text-decoration: none;
  font-weight: bold;
  font-size: 0.9em;
}

.tournament-details a:hover {
  text-decoration: underline;
}

.tournament-winner {
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: #f8f9fa; /* Light gray */
  border-top: 1px solid #eee;
  padding: 12px 16px;
  margin-top: auto; /* Push to bottom */
  border-radius: 6px;
}

.tournament-winner svg.icon-trophy-small {
  flex-shrink: 0;
  margin-left: 0;
}

.winner-name {
  margin-left: 6px;
}

.winner-score {
  margin-left: auto;
  padding-left: 6px;
}

.winner-name {
  font-weight: bold;
  color: #333;
}

.winner-score {
  font-weight: bold;
  color: #007bff; /* Blue */
  margin-left: auto; /* Push score to the right */
}

/* Responsive adjustments */
@media (max-width: 992px) {
  .main-content {
    grid-template-columns: 1fr; /* Stack columns on smaller screens */
  }

  .mejores-puntajes-card,
  .estadisticas-card {
    grid-column: 1 / 2; /* Full width */
  }

  .ranking-global-card {
    min-height: 150px; /* Adjust height */
  }
}

@media (max-width: 768px) {
  .ranking-header,
  .filter-section,
  .main-content {
    padding-left: 20px;
    padding-right: 20px;
  }

  .filter-section {
    margin-left: 20px;
    margin-right: 20px;
  }

  .filters {
    flex-direction: column;
    align-items: stretch;
  }

  .filter-group select,
  .btn-filter {
    width: 100%;
    min-width: unset;
  }
}

@media (max-width: 480px) {
  .ranking-header h1 {
    font-size: 1.8em;
  }

  .ranking-header p {
    font-size: 1em;
  }

  /* Additional mobile font size and padding adjustments */
  .filter-section {
    padding: 15px 10px;
  }

  .text-content h1 {
    font-size: 1.6rem;
  }

  .text-content p {
    font-size: 1rem;
  }

  /* Smaller trophy and text in no-winners on mobile */
  .no-winners-centered svg.icon-trophy-large {
    width: 40px;
    height: 40px;
    font-size: 2.5rem;
  }
  .no-winners-centered p {
    font-size: 0.9rem;
    margin: 0;
    line-height: 1.1;
  }
}

/* Optional extra small screen adjustments */
@media (max-width: 375px) {
  .filter-section {
    padding: 10px 8px;
  }

  /* Smaller trophy and text in no-winners on extra small screens */
  .no-winners-centered svg.icon-trophy-large {
    width: 36px;
    height: 36px;
    font-size: 2rem;
  }
  .no-winners-centered p {
    font-size: 0.85rem;
    margin: 0;
    line-height: 1.2;
  }

  .btn-filter {
    padding: 10px 16px;
    font-size: 0.9rem;
  }

  .text-content h1 {
    font-size: 1.4rem;
  }

  .ranking-header p {
    font-size: 0.9rem;
  }
}

.button-item {
  margin-top: 1.2rem;
}

.button-item > .btn-filter {
  margin-top: 0.5rem;
}
.score-value-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
