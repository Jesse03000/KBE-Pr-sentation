<script setup>
import { cafeName, copyright, navLinks, social } from '../data/site.js'
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <p class="footer-name">{{ cafeName }}</p>
      <nav class="footer-nav" aria-label="Fußnavigation">
        <ul class="footer-links">
          <li v-for="link in navLinks" :key="link.href">
            <a :href="link.href">{{ link.label }}</a>
          </li>
        </ul>
      </nav>
      <a class="footer-social" :href="social.href" target="_blank" rel="noopener noreferrer">
        <span>{{ social.label }}</span>
        <span class="footer-handle">{{ social.handle }}</span>
        <span class="visually-hidden"> (Platzhalter, öffnet in neuem Tab)</span>
      </a>
      <p class="footer-copy">{{ copyright }}</p>
    </div>
  </footer>
</template>
