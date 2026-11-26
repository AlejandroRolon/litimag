<template> 
  <section class="cta">
    <div class="background-image" :style="bgStyle"></div>
    <div class="overlay"></div>

    <div class="container">
      <div class="cta-content">
        <h2>¿Listo para comenzar tu entrenamiento?</h2>
        <p>Únete hoy y obtén una inducción teórico-práctica por solo $15.000</p>
        <router-link to="/reservar" v-slot="{ navigate }">
        <button class="btn-reserva" @click="navigate">📅 ¡Reserva Ahora!</button>
      </router-link>
      </div>
    </div>
  </section>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from "vue";
import bgImage from "@/assets/PaintballCollage.png";

export default {
  name: "CTA",
  setup() {
    const offsetY = ref(50);

    const handleScroll = () => {
      const section = document.querySelector(".cta");
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const movement = (window.innerHeight - rect.top) * 0.15;

      let newY = 50 + movement;
      if (newY < 30) newY = 30;
      if (newY > 70) newY = 70;

      offsetY.value = newY;
    };

    onMounted(() => window.addEventListener("scroll", handleScroll));
    onUnmounted(() => window.removeEventListener("scroll", handleScroll));

    const bgStyle = computed(() => ({
      backgroundImage: `url(${bgImage})`,
      backgroundSize: "cover",
      backgroundPosition: `center ${offsetY.value}%`,
      backgroundRepeat: "no-repeat",
      width: "100%",
      height: "100%",
      position: "absolute",
      top: 0,
      left: 0,
    }));

    return { bgStyle };
  },
};
</script>

<style scoped>
.cta {
  position: relative;
  padding: 80px 0;
  color: white;
  text-align: center;
  overflow: hidden;
}

.background-image {
  position: absolute;
  inset: 0;
  z-index: 0;
  transition: background-position 0.1s ease-out;
}

.overlay {
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1;
}

.container {
  position: relative;
  z-index: 2;
  display: inline-block;
  width: 100%;
  max-width: 800px;
}

.cta-content {
  padding: 40px 20px;
}

h2 {
  font-size: 2rem;
  margin-bottom: 16px;
}

p {
  font-size: 1.1rem;
  margin-bottom: 24px;
}

.btn-reserva {
  padding: 12px 30px;
  font-size: 16px;
  background-color: white;
  color: black;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.btn-reserva:hover {
  background-color: #f0f0f0;
}

/* Dark mode styles */
[data-theme="dark"] .btn-reserva {
  background-color: #1E293B;
  color: white;
}

[data-theme="dark"] .btn-reserva:hover {
  background-color: #334155;
}

/* ===== Media Queries para móviles ===== */
@media (max-width: 768px) {
  .cta {
    padding: 60px 10px;
  }

  .cta-content {
    padding: 30px 10px;
  }

  h2 {
    font-size: 1.5rem;
  }

  p {
    font-size: 1rem;
  }

  .btn-reserva {
    padding: 10px 20px;
    font-size: 14px;
  }

  .container {
    max-width: 90%;
  }
}
</style>

