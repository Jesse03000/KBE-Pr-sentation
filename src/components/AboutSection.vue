<script setup>
import { about, features } from '../data/site.js'
</script>

<template>
  <section :id="about.id" class="section about" aria-labelledby="about-title">
    <div class="container">
      <div class="section-intro">
        <h2 id="about-title">{{ about.title }}</h2>
        <p class="lead">{{ about.text }}</p>
      </div>
      <ul class="feature-list">
        <li v-for="feature in features" :key="feature.title">
          <h3>
            <span class="feature-mark" aria-hidden="true"></span>
            {{ feature.title }}
          </h3>
          <p>{{ feature.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
