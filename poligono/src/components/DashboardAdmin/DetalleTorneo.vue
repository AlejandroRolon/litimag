<template>
  <div class="page-container">
    <EncabezadoAdmin />

    <div class="main-content">
      
      <div class="top-header">
        <h2 class="title-main">
          {{ tournament.fullTitle }}
        </h2>
        <div class="top-actions">
          <button class="btn-edit" @click="editTournament">
            <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg> Editar
          </button>
          <button class="btn-back" @click="goBack">
            <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> Volver
          </button>
        </div>
      </div>

      <div class="secondary-header">
        <h3 class="title-secondary">
          {{ tournament.shortTitle }} ({{ tournament.category }})
        </h3>
        <p class="metadata">
          Creado por {{ tournament.creator }} el {{ tournament.createdDate }}
        </p>
        <span class="badge-finished">Finalizado</span>
        <img :src="tournament.image" alt="Logo Torneo" class="tournament-logo">
      </div>

      <div class="detail-grid">
        
        <div class="left-column">
          
          <div class="status-block card-light">
            <p class="status-label">Cambiar Estado</p>
            <div class="status-controls">
              <select v-model="currentStatus" class="status-select">
                <option value="Borrador">Borrador</option>
                <option value="Finalizado">Finalizado</option>
                <option value="Abierto">Abierto</option>
                <option value="En Progreso">En Progreso</option>
                <option value="Cerrado">Cerrado</option>
              </select>
              <button class="btn-update-status" @click="updateStatus">Actualizar</button>
            </div>
          </div>
          
          <h3 class="section-title">Fechas Importantes</h3>
          <div class="dates-block card-light">
            <div class="date-group green-bg">
              <p class="date-label">Inscripciones</p>
              <p class="date-value date-start">Inicio: {{ tournament.regStart }}</p>
              <p class="date-value date-end">Fin: {{ tournament.regEnd }}</p>
            </div>
            <div class="date-group green-bg">
              <p class="date-label">Torneo</p>
              <p class="date-value date-start">Inicio: {{ tournament.tourneyStart }}</p>
              <p class="date-value date-end">Fin: {{ tournament.tourneyEnd }}</p>
            </div>
          </div>

          <h3 class="section-title">Reglas del Torneo</h3>
          <div class="rules-block card-light">
            <div v-for="(ruleSection, index) in tournament.rules" :key="index" class="rule-section">
              <p class="rule-title">{{ ruleSection.title }}</p>
              <ul class="rule-list">
                <li v-for="(item, i) in ruleSection.items" :key="i">{{ item }}</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="right-column">

          <h3 class="section-title">Estadísticas</h3>
          <div class="stats-list card-light">
            <div class="stat-item total-participants">
              <span class="stat-label"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Participantes</span>
              <span class="stat-value">{{ stats.participants }}</span>
            </div>
            <div class="stat-item available-slots">
              <span class="stat-label"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg> Cupos disponibles</span>
              <span class="stat-value">{{ stats.availableSlots }}</span>
            </div>
            <div class="stat-item paid-fee">
              <span class="stat-label"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: green"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> Cuota</span>
              <span class="stat-value">{{ stats.fee }}</span>
            </div>
            <div class="stat-item total-revenue">
              <span class="stat-label"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> Total recaudado</span>
              <span class="stat-value">{{ stats.totalRevenue }}</span>
            </div>
            <div class="stat-item total-registered">
              <span class="stat-label"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10,9 9,9 8,9"/></svg> Registrados</span>
              <span class="stat-value">{{ stats.registered }}</span>
            </div>
            <div class="stat-item total-invited">
              <span class="stat-label"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Invitados</span>
              <span class="stat-value">{{ stats.invited }}</span>
            </div>
          </div>

          <h3 class="section-title">Ganadores</h3>
          <div class="winners-list card-light">
            <div v-for="(winner, index) in winners" :key="index" class="winner-item">
              <svg class="winner-trophy" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.995-.99.99C8.2 17.89 8 17.53 8 17v-2.34c0-.77.63-1.4 1.41-1.4h.01c.78 0 1.48.39 1.82 1.02z"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>
              <div>
                <p class="winner-name">{{ winner.name }}</p>
                <p class="winner-score">{{ winner.score }} puntos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <h3 class="section-title">Premios</h3>
      <div class="prizes-block">
        <div v-for="(prize, index) in tournament.prizes" :key="index" class="prize-card" :class="`prize-${prize.position}`">
          <svg class="prize-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.995-.99.99C8.2 17.89 8 17.53 8 17v-2.34c0-.77.63-1.4 1.41-1.4h.01c.78 0 1.48.39 1.82 1.02z"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>
          <p class="prize-position">{{ prize.position }}° Lugar</p>
          <p class="prize-description">{{ prize.description }}</p>
          <p class="prize-winner">{{ prize.winner }}</p>
          <p class="prize-score">{{ prize.score }} puntos</p>
        </div>
      </div>

      <h3 class="section-title participants-title">Participantes ({{ stats.participants }})</h3>
      
      <div class="participant-options">
        <div class="info-alert">
          <p>Información sobre puntajes:</p>
          <ul>
            <li>Los participantes con puntaje se muestran con fondo <span class="text-green">verde</span></li>
            <li>Los participantes sin puntaje se muestran con fondo <span class="text-gray">gris</span></li>
            <li>Puedes editar puntajes cuando el torneo esté en progreso o finalizado</li>
            <li>Las posiciones se calculan automáticamente basándose en los puntajes</li>
          </ul>
        </div>
        <div class="participant-config">
          <p class="max-available">Máximo: {{ participants.length }} | Disponibles: {{ stats.availableSlots }}</p>
          <button class="btn-ranking" @click="recalculate">Recalcular Posiciones</button>
        </div>
      </div>

      <div class="participants-table-card">
        <div class="table-row header">
          <div class="col-user">PARTICIPANTE</div>
          <div class="col-reg">INSCRIPCIÓN</div>
          <div class="col-score">PUNTAJE</div>
          <div class="col-position">POSICIÓN</div>
          <div class="col-actions">ACCIONES</div>
        </div>

        <div v-for="(participant, index) in participants" :key="index" class="table-row participant-item" :class="getParticipantClass(participant)">
          <div class="col-user user-info">
            <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <p class="user-name">{{ participant.name }}</p>
          </div>
          <div class="col-reg">{{ participant.registrationDate }}</div>
          
          <div class="col-score score-input-group">
            <span class="score-display">{{ participant.score }}</span>
            <input type="number" v-model.number="participant.editableScore" class="score-input">
            <button class="btn-save-score" @click="updateScore(participant)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                <polyline points="17,8 12,3 7,8"/>
                <polyline points="7,13 7,17 17,17 17,13"/>
              </svg>
            </button>
          </div>

          <div class="col-position">
            <span :class="`position-badge position-${participant.position}`">{{ participant.position }}°</span>
          </div>
          
          <div class="col-actions actions-group">
            <span class="invited-label">Invitado</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast Notification -->
    <div v-if="toastVisible" class="toast-notification" :class="`toast-${toastType}`">
      <p>{{ toastMessage }}</p>
      <button @click="hideToast" class="toast-close">×</button>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import EncabezadoAdmin from './EncabezadoAdmin.vue';

const router = useRouter();

// Toast notification
const toastVisible = ref(false);
const toastMessage = ref('');
const toastType = ref('success');

// Toast functions
const showToast = (message, type = 'success') => {
  toastMessage.value = message;
  toastType.value = type;
  toastVisible.value = true;
  setTimeout(() => {
    toastVisible.value = false;
  }, 3000);
};

const hideToast = () => {
  toastVisible.value = false;
};

// Datos del Torneo (Simulación)
const tournament = reactive({
  fullTitle: 'PRIMER REGIONAL SIERRA NEVADA 2025: RIFLE 10 METROS (CATEGORIA FEMENINA)',
  shortTitle: 'PRIMER REGIONAL SIERRA NEVADA 2025: RIFLE 10 METROS',
  category: 'CATEGORIA FEMENINA',
  creator: 'Carlos Rolon',
  createdDate: '21/08/2025 17:01',
  image: 'URL_IMG_TORNEO',
  regStart: 'Inicio: 10/04/2025 22:00',
  regEnd: 'Fin: 02/05/2025 00:00',
  tourneyStart: 'Inicio: 03/05/2025 08:00',
  tourneyEnd: 'Fin: 03/05/2025 14:00',
  rules: [
    { title: 'Rifle y Pistola 10 metros:', items: ['Sobre seis blancos se realizará la prueba, realizando 10 disparos en cada uno y así completar los 60 disparos de la prueba, los tiros de ensayo previo son libres.', 'La serie de 60 disparos deberán realizarse en un tiempo de 75 minutos.', 'Cualquier tipo de reclamo deberá hacerse de manera inmediata al término de la prueba.'] },
    { title: 'OTRAS DISPOSICIONES', items: ['Este Torneo constará de finales dependiendo del número de participantes.', 'Si hay un empate para eliminar al deportista con la clasificación más baja, los deportistas empatados dispararán uno o varios disparos adicionales para desempatar hasta que se resuelva el empate.', 'Para los disparos de desempate, el CRO anunciará inmediatamente los apellidos de los deportistas empatados y les ordenará que efectúen los disparos de desempate con el procedimiento normal de tiro. El locutor no hará comentarios hasta que se rompa el empate.'] },
  ],
  prizes: [
    { position: 1, description: 'UN TROFEO Y MEDALLA DE ORO', winner: 'Adriana de la Cruz', score: '515.04' },
    { position: 2, description: 'MEDALLA DE PLATA', winner: 'Vanessa Rivera', score: '496.00' },
    { position: 3, description: 'MEDALLA DE BRONCE', winner: 'María Angel', score: '468.08' },
  ]
});

// Estadísticas (Simulación)
const stats = reactive({
  participants: 4,
  availableSlots: 0,
  fee: '$70,000.00',
  totalRevenue: '$280,000.00',
  registered: 0,
  invited: 4,
});

// Ganadores (Simulación)
const winners = reactive([
  { name: 'Adriana de la Cruz', score: '515.04' },
]);

// Participantes (Tabla de Resultados)
const participants = reactive([
  { name: 'Adriana de la Cruz', registrationDate: '21/08/2025 17:01', score: '515.04', editableScore: 515.04, position: 1, status: 'scored' },
  { name: 'Vanessa Rivera', registrationDate: '21/08/2025 17:02', score: '496.00', editableScore: 496.00, position: 2, status: 'scored' },
  { name: 'María Angel', registrationDate: '21/08/2025 17:02', score: '468.08', editableScore: 468.08, position: 3, status: 'scored' },
  { name: 'Laura Muñoz', registrationDate: '21/08/2025 17:02', score: '461.03', editableScore: 461.03, position: 4, status: 'scored' },
]);

// Estado y Filtro
const currentStatus = ref('Finalizado');

// Método para asignar clase CSS al participante (simulando gris, verde)
const getParticipantClass = (participant) => {
  // Según las reglas: participantes con puntaje verde, sin puntaje gris.
  if (participant.score && participant.score !== '0') return 'scored';
  return 'unscored';
};

// Métodos de acción
const editTournament = () => {
  router.push('/editarTorneo');
};

const goBack = () => {
  router.push('/torneos/gestion');
};

const updateStatus = () => {
  console.log('Actualizando estado del torneo a:', currentStatus.value);
  // Llamada a API
  showToast(`Estado del torneo actualizado a ${currentStatus.value}`, 'success');
};

const updateScore = (participant) => {
  participant.score = participant.editableScore.toString();
  console.log('Actualizando puntaje para:', participant.name, 'a', participant.score);
  // Después de actualizar, recalcular posiciones
  recalculate();
  showToast(`Puntaje actualizado para ${participant.name}`, 'success');
};

const recalculate = () => {
  // Ordenar participantes por puntaje descendente
  participants.sort((a, b) => parseFloat(b.score) - parseFloat(a.score));
  // Asignar posiciones
  participants.forEach((participant, index) => {
    participant.position = index + 1;
  });
  console.log('Posiciones recalculadas:', participants);
  showToast('Posiciones recalculadas exitosamente', 'success');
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

.card-light {
    background: white;
    border-radius: 6px;
    padding: 20px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    margin-bottom: 20px;
}

/* --- TOP HEADER (Título y Botones) --- */
.top-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px; /* Menos margen aquí */
  flex-wrap: wrap;
}

.title-main {
  font-size: 1.5rem;
  color: #333;
  font-weight: 600;
  margin: 0;
}

.top-actions {
  display: flex;
  gap: 10px;
}

.btn-edit, .btn-back {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  color: white;
}

.btn-edit { background-color: #f39c12; } /* Naranja */
.btn-back { background-color: #6c757d; } /* Gris */

/* --- SECONDARY HEADER (Título Secundario, Metadata y Badge) --- */
.secondary-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 25px;
}
.title-secondary {
    font-size: 1.1rem;
    color: #555;
    font-weight: 600;
    margin: 0;
    line-height: 1.5;
}
.metadata {
    font-size: 0.8rem;
    color: #999;
    margin: 0;
    flex-grow: 1;
}
.badge-finished {
    font-size: 0.8rem;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 4px;
    background-color: #e0f7e9; 
    color: #2ecc71;
    text-transform: uppercase;
}
.tournament-logo {
    width: 30px;
    height: 30px;
    object-fit: cover;
    border-radius: 4px;
    border: 1px solid #ddd;
}

/* --- DETALLE GRID (2 Columnas) --- */
.detail-grid {
  display: grid;
  grid-template-columns: 2fr 1fr; /* Izquierda más ancha que Derecha */
  gap: 25px;
  margin-bottom: 25px;
}

.section-title {
  font-size: 1rem;
  font-weight: 700;
  color: #333;
  margin-top: 0;
  margin-bottom: 15px;
}

/* --- Columna Izquierda --- */
/* Bloque de Estado */
.status-block {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.status-controls {
    display: flex;
    gap: 10px;
    align-items: center;
}

.status-select {
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 0.85rem;
    background-color: white;
    color: #333;
    cursor: pointer;
}

.btn-update-status {
    padding: 8px 16px;
    border: none;
    border-radius: 4px;
    font-weight: 600;
    font-size: 0.85rem;
    cursor: pointer;
    background-color: #007bff;
    color: white;
}

/* Bloque de Fechas */
.dates-block {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}
.date-group {
    padding: 15px;
    border-radius: 6px;
}
.green-bg {
    background-color: #e6ffe6; /* Fondo verde pálido */
}

.date-label {
    font-size: 0.9rem;
    font-weight: 700;
    color: #2ecc71;
    margin-bottom: 5px;
}
.date-value {
    font-size: 0.85rem;
    margin: 3px 0;
    color: #555;
}

/* Bloque de Reglas */
/* ... estilos de reglas ... */

/* --- Columna Derecha --- */
/* Bloque de Estadísticas */
.stats-list {
    padding: 10px 20px;
}
.stat-item {
    display: flex;
    justify-content: space-between;
    padding: 12px 16px;
    margin-bottom: 8px;
    border-radius: 8px;
    font-size: 0.9rem;
    align-items: center;
}
.stat-item:last-child { margin-bottom: 0; }
.stat-label { color: #555; display: flex; align-items: center; gap: 5px; }

.stat-item.total-participants { background-color: #e3f2fd; } /* Light blue */
.stat-item.available-slots { background-color: #e8f5e8; } /* Light green */
.stat-item.paid-fee { background-color: #fff9c4; } /* Light yellow */
.stat-item.total-revenue { background-color: #ffe0b2; } /* Light orange */
.stat-item.total-registered { background-color: #f3e5f5; } /* Light purple */
.stat-item.total-invited { background-color: #fce4ec; } /* Light pink */

.stat-value { font-weight: 600; color: #333; }

/* Bloque de Ganadores */
.winners-list {
    padding: 15px;
}
.winner-item {
    display: flex;
    align-items: center;
    padding: 8px 0;
    border-bottom: 1px dashed #eee;
}
.winner-item:last-child { border-bottom: none; }
.winner-trophy { font-size: 1.5rem; margin-right: 10px; }
.winner-name { font-weight: 600; margin: 0; font-size: 0.9rem; }
.winner-score { font-size: 0.75rem; color: #777; margin: 0; }

/* --- Bloque de Premios (Parte de abajo) --- */
.prizes-block {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-bottom: 30px;
}
.prize-card {
    padding: 15px;
    border-radius: 6px;
    text-align: center;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
.prize-1 { background-color: #fffac2; border-bottom: 4px solid gold; }
.prize-2 { background-color: #f0f0f0; border-bottom: 4px solid silver; }
.prize-3 { background-color: #fff0e5; border-bottom: 4px solid #cd7f32; }

.prize-icon { font-size: 1.2rem; display: block; margin-bottom: 5px; }
.prize-position { font-size: 1rem; font-weight: 700; margin: 0; }
.prize-description { font-size: 0.85rem; font-weight: 600; color: #333; margin: 5px 0; }
.prize-winner { font-size: 0.95rem; font-weight: 700; color: #007bff; margin: 5px 0 0 0; }
.prize-score { font-size: 0.75rem; color: #777; margin: 0; }

/* --- Sección de Participantes --- */
.participants-title {
    margin-top: 20px;
    margin-bottom: 15px;
}

.participant-options {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 20px;
    gap: 20px;
}

.info-alert {
    background-color: #e6f7ff;
    border-left: 4px solid #007bff;
    padding: 10px 15px;
    border-radius: 4px;
    font-size: 0.8rem;
    flex-grow: 1;
    max-width: 600px;
}

.info-alert p {
    font-weight: 600;
    color: #007bff;
    margin-top: 0;
    margin-bottom: 5px;
}
.info-alert ul {
    margin: 0;
    padding-left: 20px;
    color: #333;
    list-style-type: none; /* Quitamos los puntos, usando texto coloreado */
}
.text-green { color: #2ecc71; font-weight: 600; }
.text-gray { color: #999; font-weight: 600; }

.participant-config {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 10px;
}

.max-available {
    font-size: 0.8rem;
    color: #777;
    margin: 0;
}
.btn-ranking {
    background-color: #9b59b6; /* Morado */
    color: white;
    border: none;
    padding: 8px 15px;
    border-radius: 4px;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
}

/* Tabla de Participantes */
.participants-table-card {
    background: white;
    border-radius: 6px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    overflow-x: auto;
}

.table-row {
    display: grid;
    /* Usuario (2.5), Registro (1.5), Puntaje (1.5), Posición (1), Acciones (1) */
    grid-template-columns: 2.5fr 1.5fr 1.5fr 1fr 1fr; 
    padding: 10px 20px;
    align-items: center;
}

.table-row.header {
    font-size: 0.7rem;
    font-weight: 700;
    color: #999;
    text-transform: uppercase;
    border-bottom: 2px solid #f0f0f0;
}

.participant-item {
    font-size: 0.85rem;
    color: #555;
    border-bottom: 1px solid #f0f0f0;
}

/* Estilos de Estado de Participantes */
.participant-item.scored { background-color: #d4edda; } /* Fondo verde para puntuados */
.participant-item.unscored { background-color: #f8f9fa; } /* Fondo gris claro para sin puntaje */

.user-info {
    display: flex;
    align-items: center;
    gap: 8px;
}
.user-info .icon {
    font-size: 1.1rem;
    color: #555;
}
.user-name { font-weight: 600; margin: 0; line-height: 1.2; }

/* Puntaje y Edición */
.score-input-group {
    display: flex;
    align-items: center;
    gap: 5px;
    position: relative;
    padding: 3px 0;
}
.score-display {
    font-weight: 700; 
    font-size: 0.95rem;
    color: #333;
    background-color: white; /* Simular el badge de puntaje */
    padding: 4px 8px;
    border-radius: 4px;
    border: 1px solid #ddd;
}
.score-input {
    width: 60px;
    padding: 4px;
    border: 1px solid #007bff;
    border-radius: 4px;
    font-size: 0.85rem;
    text-align: right;
}
.score-unit {
    color: #999;
    font-size: 0.8rem;
}

/* Posición */
.position-badge {
    font-weight: 700;
    font-size: 1rem;
    color: black; /* Default for positions 4+ */
}
.position-1 { color: gold; }
.position-2 { color: silver; }
.position-3 { color: #cd7f32; } /* Bronze */

/* Acciones */
.actions-group {
    justify-content: center;
    font-size: 0.8rem;
    color: #777;
}
.invited-label {
    padding: 4px 8px;
    background-color: #f0f0f0;
    border-radius: 4px;
}

/* Toast Notification Styles */
.toast-notification {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 16px;
  border-radius: 6px;
  color: white;
  font-weight: 600;
  font-size: 0.9rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-width: 300px;
  max-width: 400px;
}

.toast-success {
  background-color: #28a745;
}

.toast-error {
  background-color: #dc3545;
}

.toast-warning {
  background-color: #ffc107;
  color: #333;
}

.toast-info {
  background-color: #17a2b8;
}

.toast-close {
  background: none;
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  margin-left: 10px;
}

.toast-close:hover {
  opacity: 0.8;
}

/* Responsive */
@media (max-width: 992px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }
  .prizes-block {
    grid-template-columns: 1fr 1fr;
  }
  .participant-options {
    flex-direction: column;
  }
  .participant-config {
    width: 100%;
    align-items: flex-start;
  }
  .table-row {
    grid-template-columns: 1fr;
    gap: 5px;
    border-bottom: 2px solid #ddd;
    padding: 15px;
  }
  .table-row.header {
    display: none;
  }
}
</style>