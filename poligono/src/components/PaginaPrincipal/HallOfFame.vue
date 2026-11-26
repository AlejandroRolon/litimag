<template>
  <section id="rankings" class="hall-of-fame">
    <div class="container">
      <h2 class="section-title hall-of-fame-title dark-white">
        <span class="crown-icon">👑</span> Hall of Fame
      </h2>
      <p class="section-subtitle">Los mejores competidores de nuestra comunidad</p>

      <!-- Best Scores -->
      <div class="ranking-section">
        <div class="ranking-header">
          <div class="ranking-icon blue">🎯</div>
          <div>
            <h3>Mejores Puntajes</h3>
            <p>Precisión máxima</p>
          </div>
        </div>

        <div class="ranking-list">
          <div class="ranking-item rank-1">
            <div class="rank-badge">1</div>
            <div class="ranking-info">
              <div class="player-name">👤 Daniel Rolon</div>
              <div class="tournament-name">PRIMER REGIONAL SIERRA NEVADA 2025: PISTOLA 10 METROS (CATEGORIA MASCULINA)</div>
              <div class="player-category">♂️ Masculino</div>
            </div>
            <div class="ranking-score">542<span>pts</span></div>
            <div class="ranking-weapon">🎯 Pistolas</div>
          </div>

          <div class="ranking-item rank-2">
            <div class="rank-badge">2</div>
            <div class="ranking-info">
              <div class="player-name">👤 Luis Becerra</div>
              <div class="tournament-name">PRIMER REGIONAL SIERRA NEVADA 2025: RIFLE 10 METROS (CATEGORIA MASCULINA)</div>
              <div class="player-category">♂️ Masculino</div>
            </div>
            <div class="ranking-score">535<span>pts</span></div>
            <div class="ranking-weapon">🎯 Pistolas</div>
          </div>

          <div class="ranking-item rank-3">
            <div class="rank-badge">3</div>
            <div class="ranking-info">
              <div class="player-name">👤 Karen Correa</div>
              <div class="tournament-name">PRIMER REGIONAL SIERRA NEVADA 2025: PISTOLA 10 METROS (CATEGORIA FEMENINA)</div>
              <div class="player-category">♂️ Masculino</div>
            </div>
            <div class="ranking-score">534<span>pts</span></div>
            <div class="ranking-weapon">🎯 Pistolas</div>
          </div>

          <div class="ranking-item rank-4 top-4-plus">
            <div class="rank-badge">4</div>
            <div class="ranking-info">
              <div class="player-name top-4-plus-name">👤 Diego Torres</div>
              <div class="tournament-name">PRIMER REGIONAL SIERRA NEVADA 2025: PISTOLA 10 METROS (CATEGORIA MASCULINA)</div>
              <div class="player-category">♂️ Masculino</div>
            </div>
            <div class="ranking-score top-4-plus-score">533<span>pts</span></div>
            <div class="ranking-weapon">🎯 Pistolas</div>
          </div>

          <div class="ranking-item rank-5 top-4-plus">
            <div class="rank-badge">5</div>
            <div class="ranking-info">
              <div class="player-name top-4-plus-name">👤 Ghilarys Torres</div>
              <div class="tournament-name">PRIMER REGIONAL SIERRA NEVADA 2025: PISTOLA 10 METROS (CATEGORIA FEMENINA)</div>
              <div class="player-category">♂️ Masculino</div>
            </div>
            <div class="ranking-score top-4-plus-score">524<span>pts</span></div>
            <div class="ranking-weapon">🎯 Pistolas</div>
          </div>
        </div>
      </div>

      <!-- By Category -->
      <div class="category-rankings">
        <div class="category-ranking blue-bg">
          <div class="ranking-header">
            <div class="ranking-icon blue">⚡</div>
            <div>
            <h3 class="dark-black">Por Categoría</h3>
              <p>Mejores por género</p>
            </div>
          </div>

          <h4 class="category-title">♂️ Masculino</h4>
          <div class="simple-ranking">
            <div class="simple-rank-item">
              <span class="rank">1</span>
              <span class="name">Daniel Rolon</span>
              <span class="score">542</span>
            </div>
            <div class="simple-rank-item">
              <span class="rank">2</span>
              <span class="name">Luis Becerra</span>
              <span class="score">535</span>
            </div>
            <div class="simple-rank-item">
              <span class="rank">3</span>
              <span class="name">Karen Correa</span>
              <span class="score">534</span>
            </div>
          </div>
        </div>

        <div class="category-ranking orange-bg">
          <div class="ranking-header">
            <div class="ranking-icon orange">🎯</div>
            <div>
              <h3 class="dark-black">Por Modalidad</h3>
              <p>Mejores por arma</p>
            </div>
          </div>

          <h4 class="category-title">🎯 Pistolas</h4>
          <div class="simple-ranking">
            <div class="simple-rank-item">
              <span class="rank">1</span>
              <span class="name">Daniel Rolon</span>
              <span class="score">542</span>
            </div>
            <div class="simple-rank-item">
              <span class="rank">2</span>
              <span class="name">Luis Becerra</span>
              <span class="score">535</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Champions -->
      <div class="recent-champions">
        <h2 class="section-title">
          <span class="medal-icon">🏅</span> Últimos Campeones
        </h2>
        <p class="section-subtitle">Conoce a los ganadores recientes</p>

        <div class="champions-grid">
          <div class="champion-card">
            <h4>SEGUNDO REGIONAL DE TIRO DEPORTIVO SIERRA NEVADA 2025</h4>
            <span class="status finished">Finalizado</span>
            <div class="date">📅 10/08/2025</div>
          </div>

          <div class="champion-card">
            <h4>SEGUNDO REGIONAL DE TIRO DEPORTIVO SIERRA NEVADA 2025: RECORRIDO DE TIRO (CATEGORIA FEMENINA</h4>
            <span class="status finished">Finalizado</span>
            <div class="date">📅 10/08/2025</div>
            <div class="champion-info">
              <div class="winner">
                <span class="medal">🥇</span>
                <span class="winner-name">👤 Estrella Lobo</span>
                <span class="winner-score">169 pts</span>
              </div>
            </div>
          </div>

          <div class="champion-card">
            <h4>SEGUNDO REGIONAL DE TIRO DEPORTIVO SIERRA NEVADA 2025: RECORRIDO DE TIRO (CATEGORIA MASCULINA)</h4>
            <span class="status finished">Finalizado</span>
            <div class="date">📅 10/08/2025</div>
            <div class="champion-info">
              <div class="winner">
                <span class="medal">🥇</span>
                <span class="winner-name">👤 Pedro Rangel</span>
                <span class="winner-score">205 pts</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
/* eslint-disable vue/multi-word-component-names */
export default {
  name: 'HallOfFame'
}
</script>

<style scoped>
/* Scoped styles if needed */
</style>
