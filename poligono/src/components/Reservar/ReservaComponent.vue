<template>
  <div>
    <header class="header">
      <div class="logo">
        <img src="@/assets/LogoPoligono.webp" alt="Logo">
        <span>Polígono Sierra Nevada</span>
      </div>
    <router-link to="/" class="back-link">
      ← Volver al inicio
    </router-link>
    </header>

    <main>
      <div class="reserva-hero">
  <div class="reserva-hero-content">
    <svg class="reserva-hero-icon" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none"/>
      <circle cx="12" cy="12" r="6" stroke="currentColor" stroke-width="2" fill="none"/>
      <circle cx="12" cy="12" r="2" fill="currentColor"/>
    </svg>

    <h1>Reserva tu Experiencia de Paintball</h1>
    <p>Diversión garantizada para ti y tus amigos</p>
  </div>
</div>


      <div class="features">
        <div class="feature-card">
          <div class="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/><circle cx="12" cy="12" r="3"/></svg></div>
          <h3>Seguridad Total</h3>
          <p>Equipos de protección profesionales y protocolos de seguridad</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>
          <h3>Para Grupos</h3>
          <p>Perfecto para celebraciones, eventos corporativos y diversión</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2"><polygon points="1,6 1,22 8,18 8,6"/><polygon points="8.5,6 8.5,18 15.5,22 15.5,6"/><polygon points="16,6 16,22 23,18 23,6"/></svg></div>
          <h3>Campos Variados</h3>
          <p>Diferentes escenarios y obstáculos para una experiencia única</p>
        </div>
      </div>

      <div class="form-container">
        <div class="form-header">
          <h2><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10,9 9,9 8,9"/></svg> Completa tu Reserva</h2>
          <p>Llena el formulario y te contactaremos para confirmar tu reserva</p>
        </div>

        <form @submit.prevent="submitForm" novalidate class="form-body">
          <div :class="['activity-section', { error: errors.activity }]">
            <div class="section-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg> Selecciona el Tipo de Actividad <span class="required">*</span>
            </div>
            <div class="activity-grid">
              <div class="activity-option">
                <input type="radio" id="paintball" name="activity" value="paintball" v-model="form.activity" required>
                <label for="paintball" :class="['activity-label', { error: errors.activity }]">
                  <h4><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg> Paintball <span class="checkmark" v-if="form.activity === 'paintball'">✓</span></h4>
                  <p>Juego táctico con marcadores de pintura</p>
                </label>
              </div>
              <div class="activity-option">
                <input type="radio" id="hobbie" name="activity" value="hobbie" v-model="form.activity">
                <label for="hobbie" :class="['activity-label', { error: errors.activity }]">
                  <h4><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6v6H9z"/><path d="M9 15h6"/><path d="M15 9v6"/></svg> Polígono - Hobbie <span class="checkmark" v-if="form.activity === 'hobbie'">✓</span></h4>
                  <p>Capacitación orientada a recreación</p>
                </label>
              </div>
              <div class="activity-option">
                <input type="radio" id="deporte" name="activity" value="deporte" v-model="form.activity">
                <label for="deporte" :class="['activity-label', { error: errors.activity }]">
                  <h4><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10,9 9,9 8,9"/></svg> Polígono - Deporte <span class="checkmark" v-if="form.activity === 'deporte'">✓</span></h4>
                  <p>Entrenamiento deportivo</p>
                </label>
              </div>
              <div class="activity-option">
                <input type="radio" id="defensa" name="activity" value="defensa" v-model="form.activity">
                <label for="defensa" :class="['activity-label', { error: errors.activity }]">
                  <h4><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/><circle cx="12" cy="12" r="3"/></svg> Polígono - Defensa <span class="checkmark" v-if="form.activity === 'defensa'">✓</span></h4>
                  <p>Capacitación defensiva</p>
                </label>
              </div>
              <div class="activity-option">
                <input type="radio" id="tramite" name="activity" value="tramite" v-model="form.activity">
                <label for="tramite" :class="['activity-label', { error: errors.activity }]">
                  <h4><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2"><path d="M16 4h.01"/><path d="M16 20h.01"/><path d="M18 8h0a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v0a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2z"/><path d="M8 8v0a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8"/><path d="M12 12v4"/><path d="M12 8v4"/></svg> Polígono - Trámite <span class="checkmark" v-if="form.activity === 'tramite'">✓</span></h4>
                  <p>Certificación</p>
                </label>
              </div>
            </div>
            <div class="info-note">
              <span>ℹ️</span>
              <span>Los calendarios de disponibilidad son independientes para cada actividad</span>
            </div>
            <div v-if="errors.activity" class="error-message">{{ errors.activity }}</div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Nombre <span class="required">*</span></label>
              <input type="text" v-model="form.nombre" :class="{ error: errors.nombre }" required>
              <div v-if="errors.nombre" class="error-message">{{ errors.nombre }}</div>
            </div>
            <div class="form-group">
              <label><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Apellido <span class="required">*</span></label>
              <input type="text" v-model="form.apellido" :class="{ error: errors.apellido }" required>
              <div v-if="errors.apellido" class="error-message">{{ errors.apellido }}</div>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg> Correo Electrónico <span class="required">*</span></label>
              <input type="email" v-model="form.email" :class="{ error: errors.email }" required>
              <div v-if="errors.email" class="error-message">{{ errors.email }}</div>
            </div>
            <div class="form-group">
              <label><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> Teléfono (Opcional)</label>
              <input type="tel" v-model="form.telefono" :class="{ error: errors.telefono }" placeholder="Ej: 300 123 4567">
              <div v-if="errors.telefono" class="error-message">{{ errors.telefono }}</div>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> Tamaño del Grupo <span class="required">*</span></label>
              <select v-model="form.grupoSize" :class="{ error: errors.grupoSize }" required>
                <option value="">Selecciona...</option>
                <option value="1-5">1-5 personas</option>
                <option value="6-10">6-10 personas</option>
                <option value="11-19">11-19 personas</option>
                <option value="20+">20+ personas</option>
              </select>
              <div v-if="errors.grupoSize" class="error-message">{{ errors.grupoSize }}</div>
            </div>
            <div class="form-group">
              <label><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> Fecha Preferida <span class="required">*</span></label>
              <input type="date" v-model="form.fecha" :class="{ error: errors.fecha }" required>
              <div v-if="errors.fecha" class="error-message">{{ errors.fecha }}</div>
            </div>
          </div>

          <div class="form-group full-width">
            <label><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg> Hora Preferida <span class="required">*</span></label>
            <select v-model="form.hora" :class="{ error: errors.hora }" required>
              <option value="">Selecciona...</option>
              <option value="08:00">08:00 AM</option>
              <option value="09:00">09:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="12:00">12:00 PM</option>
              <option value="14:00">02:00 PM</option>
              <option value="15:00">03:00 PM</option>
              <option value="16:00">04:00 PM</option>
            </select>
            <div v-if="errors.hora" class="error-message">{{ errors.hora }}</div>
            <div class="info-note" style="margin-top: 0.5rem;">
              <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg></span>
              <span>Los horarios se actualizan automáticamente según la fecha seleccionada</span>
            </div>
          </div>

          <div class="form-group full-width">
            <label><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> Mensaje Adicional</label>
            <textarea v-model="form.mensaje" placeholder="Cuéntanos sobre tu evento, ocasión especial o cualquier requerimiento específico..."></textarea>
            <div class="helper-text">Ejemplo: cumpleaños, evento corporativo, despedida de soltero, etc.</div>
          </div>

          <div class="verification-section">
            <h3><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/><circle cx="12" cy="12" r="3"/></svg> Verificación de Seguridad</h3>
            <div class="math-question">
              <label><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2"><path d="M16 4h.01"/><path d="M16 20h.01"/><path d="M18 8h0a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v0a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2z"/><path d="M8 8v0a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8"/><path d="M12 12v4"/><path d="M12 8v4"/></svg> Para verificar que eres humano, resuelve esta operación: <span class="required">*</span></label>
              <strong>3 + 7 = ?</strong>
              <input type="number" v-model="form.verification" :class="{ error: errors.verification }" required>
              <div v-if="errors.verification" class="error-message">{{ errors.verification }}</div>
            </div>
            <div class="info-note">
              <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg></span>
              <span>Esta verificación nos ayuda a proteger el formulario contra envíos automatizados.</span>
            </div>
          </div>

          <div class="price-section">
            <h3><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg> Información de Precios</h3>
            <div class="price-grid">
              <div class="price-card">
                <div class="price blue">$50.000</div>
                <div class="price-label">Entrada Individual</div>
              </div>
              <div class="price-card">
                <div class="price green">$25.000</div>
                <div class="price-label">Grupos (1-19 personas)</div>
              </div>
              <div class="price-card">
                <div class="price purple">$20.000</div>
                <div class="price-label">Grupos Grandes (20+ personas)</div>
              </div>
            </div>
            <div class="info-note">
              <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg></span>
              <span>Precios sujetos a cambios. Confirmaremos el precio final al contactarte.</span>
            </div>
          </div>

          <div class="button-group">
            <button type="submit" class="btn-primary">
              <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg></span>
              Enviar Reserva
            </button>
            <button type="button" class="btn-secondary" @click="$router.push('/')">
              <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg></span>
              Cancelar
            </button>
          </div>

          <div class="footer-note">
            * Campos obligatorios. Al enviar la reserva, serás redirigido a WhatsApp para confirmar los detalles.
          </div>
        </form>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'ReservaComponent',
  data() {
    return {
      form: {
        activity: '',
        nombre: '',
        apellido: '',
        email: '',
        telefono: '',
        grupoSize: '',
        fecha: '',
        hora: '',
        mensaje: '',
        verification: ''
      },
      errors: {}
    };
  },
  methods: {
    submitForm() {
      this.errors = {};
      let isValid = true;

      // Validar actividad
      if (!this.form.activity) {
        this.errors.activity = 'Debes seleccionar un tipo de actividad';
        isValid = false;
      }

      // Validar nombre
      if (!this.form.nombre.trim()) {
        this.errors.nombre = 'El nombre es obligatorio';
        isValid = false;
      }

      // Validar apellido
      if (!this.form.apellido.trim()) {
        this.errors.apellido = 'El apellido es obligatorio';
        isValid = false;
      }

      // Validar email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!this.form.email.trim()) {
        this.errors.email = 'El correo electrónico es obligatorio';
        isValid = false;
      } else if (!emailRegex.test(this.form.email)) {
        this.errors.email = 'El correo electrónico no es válido';
        isValid = false;
      }

      // Validar teléfono (opcional, pero si se proporciona, debe ser válido)
      if (this.form.telefono.trim()) {
        const phoneRegex = /^3\d{9}$/;
        if (!phoneRegex.test(this.form.telefono.replace(/\s/g, ''))) {
          this.errors.telefono = 'El teléfono debe tener 10 dígitos y comenzar con 3 (ej: 3001234567)';
          isValid = false;
        }
      }

      // Validar grupoSize
      if (!this.form.grupoSize) {
        this.errors.grupoSize = 'Debes seleccionar el tamaño del grupo';
        isValid = false;
      }

      // Validar fecha
      if (!this.form.fecha) {
        this.errors.fecha = 'Debes seleccionar una fecha preferida';
        isValid = false;
      }

      // Validar hora
      if (!this.form.hora) {
        this.errors.hora = 'Debes seleccionar una hora preferida';
        isValid = false;
      }

      // Validar verificación
      if (this.form.verification !== '10') {
        this.errors.verification = 'La respuesta es incorrecta. 3 + 7 = 10';
        isValid = false;
      }

      if (isValid) {
        const whatsappMessage = `
*Nueva Reserva - ${this.form.activity.toUpperCase()}*

👤 Nombre: ${this.form.nombre} ${this.form.apellido}
✉️ Email: ${this.form.email}
📞 Teléfono: ${this.form.telefono || 'No proporcionado'}
👥 Tamaño del grupo: ${this.form.grupoSize}
📅 Fecha preferida: ${this.form.fecha || 'Por definir'}
🕐 Hora preferida: ${this.form.hora || 'Por definir'}
💬 Mensaje: ${this.form.mensaje || 'Ninguno'}
        `.trim();

        const whatsappNumber = '573001234567'; // Cambia esto por el número real
        const encodedMessage = encodeURIComponent(whatsappMessage);
        window.location.href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
      }
    },
    cancel() {
      window.location.href = 'https://litimag.com';
    },
    goBack() {
      window.location.href = 'https://litimag.com';
    }
  }
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
  background-color: #f5f7f6;
  color: #314462;
}

@media (prefers-color-scheme: dark) {
  body {
    background-color: #1a1a1a;
    color: #e5e5e5;
  }

  .section-title {
    color: white;
  }
}

/* Animaciones */
@keyframes sacudir {
  0%, 100% {
    transform: translateX(0);
  }
  10%, 30%, 50%, 70%, 90% {
    transform: translateX(-5px);
  }
  20%, 40%, 60%, 80% {
    transform: translateX(5px);
  }
}

.error {
  border-color: #ef4444 !important;
  animation: sacudir 0.4s ease-in-out;
}

.error:focus {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.header {
  background-color: white;
  padding: 1rem 2rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #314462;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 1.1rem;
}

.logo img {
  width: 40px;
  height: 40px;
}

.back-link {
  color: #2563eb;
  text-decoration: none;
  font-size: 0.95rem;
}

.reserva-hero {
  background-image: url('@/assets/Paintball.webp');
  background-size: cover;
  background-position: center;
  height: 220px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;

  max-width: 700px;
  margin: 1.5rem auto;
  border-radius: 1rem;

  position: relative;
  color: white;

  box-shadow: 0 4px 12px rgba(0,0,0,0.4);
}

.reserva-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.55);
  border-radius: 1rem;
}

.reserva-hero-content {
  position: relative;
  z-index: 2;
  padding: 1rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.reserva-hero-icon {
  width: 45px;
  height: 45px;
  opacity: .9;
  margin-bottom: .5rem;
}

.reserva-hero h1 {
  font-size: 1.8rem;
  font-weight: 700;
}

.reserva-hero p {
  font-size: 1.1rem;
  opacity: .9;
}

.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
  max-width: 700px;
  margin: 1rem auto;
  padding: 0 1rem;
}

.feature-card {
  background: white;
  padding: 0.5rem;
  border-radius: 0.5rem;
  text-align: center;
  box-shadow: 0 8px 16px rgba(0,0,0,0.2);
  aspect-ratio: 1;
  color: #314462;
}

.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 0.25rem;
}

.feature-card h3 {
  font-size: 1.2rem;
  margin-bottom: 0.125rem;
}

.feature-card p {
  color: #6b7280;
  font-size: 0.9rem;
  margin-bottom: 0;
}

/* FORM, ACTIVITY, PRICE Y OTROS ESTILOS */
.form-container {
  max-width: 700px;
  margin: 1.5rem auto;
  padding: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-radius: 0.5rem;
  background: white;
}

.form-header {
  background: #2563eb;
  color: white;
  padding: 1rem;
  border-radius: 0.5rem 0.5rem 0 0;
}

.form-header h2 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.form-body {
  background: white;
  padding: 1rem;
  border-radius: 0 0 0.5rem 0.5rem;
  color: #314462;
}

.activity-section {
  background: #e0f2f1;
  padding: 1.5rem;
  border-radius: 0.5rem;
  margin-bottom: 2rem;
}

.activity-section.error {
  border: 2px solid #ef4444;
  background: #fef2f2;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #314462;
}

.activity-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1rem;
}

.activity-option {
  position: relative;
}

.activity-option input[type="radio"] {
  position: absolute;
  opacity: 0;
}

.activity-label {
  display: block;
  padding: 1rem;
  border: 2px solid #cbd5e0;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.3s;
  background: white;
}

.activity-option input[type="radio"]:checked + .activity-label {
  border-color: #2563eb;
  background: #eff6ff;
}

.activity-label h4 {
  font-size: 1rem;
  margin-bottom: 0.25rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #314462;
}

.activity-label p {
  font-size: 0.85rem;
  color: #314462;
}

.checkmark {
  color: #10b981;
  font-weight: bold;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

label {
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.required {
  color: #ef4444;
}

input, select, textarea {
  padding: 0.75rem;
  border: 1px solid #cbd5e0;
  border-radius: 0.375rem;
  font-size: 1rem;
  font-family: inherit;
}

input:focus, select:focus, textarea:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

textarea {
  resize: vertical;
  min-height: 100px;
}

.helper-text {
  font-size: 0.85rem;
  color: #6b7280;
  margin-top: 0.25rem;
}

.info-note {
  display: flex;
  align-items: start;
  gap: 0.5rem;
  background: #fef3c7;
  padding: 1rem;
  border-radius: 0.5rem;
  margin-top: 1.5rem;
}

.verification-section {
  background: #fef3c7;
  padding: 1rem;
  border-radius: 0.5rem;
  margin: 1rem 0;
}

.verification-section h3 {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  font-size: 1rem;
}

.math-question {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0.5rem 0;
}

.math-question input {
  max-width: 150px;
}

.price-section {
  background: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  margin: 2rem 0;
}

.price-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin: 1.5rem 0;
}

.price-card {
  text-align: center;
}

.price {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.price.blue { color: #2563eb; }
.price.green { color: #10b981; }
.price.purple { color: #8b5cf6; }

.price-label {
  font-size: 0.9rem;
  color: #6b7280;
}

.button-group {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
}

button {
  padding: 1rem 2rem;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-primary {
  background: #2563eb;
  color: white;
}

.btn-primary:hover {
  background: #1d4ed8;
}

.btn-secondary {
  background: #6b7280;
  color: white;
}

.btn-secondary:hover {
  background: #4b5563;
}

.footer-note {
  text-align: center;
  color: #6b7280;
  font-size: 0.85rem;
  margin-top: 1.5rem;
}

.error {
  border-color: #ef4444 !important;
}

.error-message {
  color: #ef4444;
  font-size: 0.85rem;
  margin-top: 0.25rem;
}

/* MEDIA QUERIES */
@media (max-width: 768px) {
  .features {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }

  .feature-card {
    padding: 0.5rem;
    max-width: 90%;
    margin: 0 auto;
    aspect-ratio: auto;
  }

  .activity-grid {
    grid-template-columns: 1fr;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .price-grid {
    grid-template-columns: 1fr;
  }

  .hero h1 {
    font-size: 1.8rem;
  }
}

@media (max-width: 480px) {
  .header {
    padding: 0.75rem 1rem;
    flex-direction: column;
    gap: 0.5rem;
  }

  .logo {
    font-size: 1rem;
  }

  .logo img {
    width: 35px;
    height: 35px;
  }

  .back-link {
    font-size: 0.9rem;
  }

  .reserva-hero {
    height: 180px;
    margin: 1rem auto;
  }

  .reserva-hero-content {
    padding: 0.75rem 1rem;
  }

  .reserva-hero h1 {
    font-size: 1.5rem;
  }

  .reserva-hero p {
    font-size: 1rem;
  }

  .features {
    padding: 0 0.5rem;
    gap: 0.5rem;
  }

  .feature-card {
    padding: 0.5rem;
    aspect-ratio: auto;
    max-width: 95%;
    margin: 0 auto;
  }

  .feature-icon {
    font-size: 2rem;
  }

  .feature-card h3 {
    font-size: 1.1rem;
  }

  .feature-card p {
    font-size: 0.85rem;
  }

  .form-container {
    margin: 1rem auto;
    padding: 0;
  }

  .form-header {
    padding: 0.75rem;
  }

  .form-header h2 {
    font-size: 1.1rem;
  }

  .form-body {
    padding: 0.75rem;
  }

  .activity-section {
    padding: 1rem;
  }

  .section-title {
    font-size: 0.95rem;
  }

  .activity-grid {
    gap: 0.75rem;
  }

  .activity-label {
    padding: 0.75rem;
  }

  .activity-label h4 {
    font-size: 0.95rem;
  }

  .activity-label p {
    font-size: 0.8rem;
  }

  .form-row {
    gap: 0.75rem;
    margin-bottom: 1rem;
  }

  .form-group {
    margin-bottom: 0.5rem;
  }

  label {
    font-size: 0.85rem;
  }

  input, select, textarea {
    padding: 0.625rem;
    font-size: 0.95rem;
  }

  .info-note {
    padding: 0.75rem;
    font-size: 0.85rem;
  }

  .verification-section {
    padding: 0.75rem;
  }

  .verification-section h3 {
    font-size: 0.95rem;
  }

  .math-question {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }

  .math-question input {
    max-width: none;
    width: 100%;
  }

  .price-section {
    padding: 1rem;
  }

  .price-grid {
    gap: 1rem;
  }

  .price {
    font-size: 1.75rem;
  }

  .price-label {
    font-size: 0.85rem;
  }

  .button-group {
    flex-direction: column;
    gap: 0.75rem;
    margin-top: 1.5rem;
  }

  button {
    padding: 0.875rem 1.5rem;
    font-size: 0.95rem;
  }

  .footer-note {
    font-size: 0.8rem;
    margin-top: 1rem;
  }

  .error-message {
    font-size: 0.8rem;
  }
}
</style>