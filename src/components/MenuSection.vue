<script setup>
import { menu } from '../data/site.js'
</script>

<template>
  <section :id="menu.id" class="section menu" aria-labelledby="menu-title">
    <div class="container">
      <div class="section-intro">
        <h2 id="menu-title">{{ menu.title }}</h2>
        <p class="lead">{{ menu.intro }}</p>
      </div>
      <div class="menu-grid">
        <article v-for="category in menu.categories" :key="category.id" class="menu-card">
          <h3 :id="`${category.id}-title`">{{ category.title }}</h3>
          <ul class="menu-items">
            <li v-for="item in category.items" :key="item.name" class="menu-item">
              <h4>{{ item.name }}</h4>
              <p class="price">{{ item.price }}</p>
              <p class="menu-description">{{ item.description }}</p>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
