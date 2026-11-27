<script setup>
import { hero } from '../data/site.js'
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="container hero-grid">
      <div class="hero-copy">
        <h1 id="hero-title">{{ hero.title }}</h1>
        <p class="lead">{{ hero.text }}</p>
        <div class="hero-actions">
          <a class="button" href="#menu">Menü entdecken</a>
          <a class="text-link" href="#ueber-uns">Unser Café</a>
        </div>
      </div>
      <figure class="hero-figure">
        <img
          src="/hero.jpg"
          :alt="hero.imageAlt"
          width="832"
          height="1248"
          fetchpriority="high"
          decoding="async"
        />
      </figure>
    </div>
  </section>
</template>
