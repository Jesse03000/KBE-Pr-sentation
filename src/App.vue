<script setup>
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import MenuSection from './components/MenuSection.vue'
import VisitSection from './components/VisitSection.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <a class="skip-link" href="#inhalt">Zum Inhalt springen</a>
  <SiteHeader />
  <main id="inhalt" tabindex="-1">
    <HeroSection />
    <!--
      Reservierter Platz zwischen Hero und Über uns.
      Hier kann später eine eigene Sektion eingesetzt werden.
      In dieser Version gibt es keine Tagesangebote.
    -->
    <div class="section-reserve" data-slot="future-section" aria-hidden="true"></div>
    <AboutSection />
    <MenuSection />
    <VisitSection />
  </main>
  <SiteFooter />
</template>
