<template>
  <Navbar />
  <Hero />
  <Services />
  <Tournaments />
  <HallOfFame />
  <Pricing />
  <Requirements />
  <Location />
  <CTA />
  <Footer />
</template>

<script>
import Navbar from './Navbar.vue'
import Hero from './Hero.vue'
import Services from './Services.vue'
import Tournaments from './Tournaments.vue'
import HallOfFame from './HallOfFame.vue'
import Pricing from './Pricing.vue'
import Requirements from './Requirements.vue'
import Location from './Location.vue'
import CTA from './CTA.vue'
import Footer from './Footer.vue'

export default {
  name: 'PagePrincipal',
  components: {
    Navbar,
    Hero,
    Services,
    Tournaments,
    HallOfFame,
    Pricing,
    Requirements,
    Location,
    CTA,
    Footer
  }
}
</script>

<style scoped>
/* Scoped styles if needed */
</style>
