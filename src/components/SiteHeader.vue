<script setup>
import { cafeName, navLinks } from '../data/site.js'
</script>

<template>
  <header id="top" class="site-header">
    <div class="container header-inner">
      <a class="brand" href="#top">
        <svg class="brand-mark" viewBox="0 0 36 36" aria-hidden="true" focusable="false">
          <circle cx="18" cy="18" r="17" fill="#e3eee6" />
          <path
            d="M9 23a9 9 0 0 1 18 0"
            fill="none"
            stroke="#234536"
            stroke-width="1.8"
            stroke-linecap="round"
          />
          <path
            d="M18 9v3.5M11.2 12.4l2 2M24.8 12.4l-2 2"
            fill="none"
            stroke="#234536"
            stroke-width="1.8"
            stroke-linecap="round"
          />
        </svg>
        <span>{{ cafeName }}</span>
      </a>

      <nav id="hauptnavigation" class="site-nav" aria-label="Hauptnavigation">
        <ul class="nav-list">
          <li v-for="link in navLinks" :key="link.href">
            <a :href="link.href">{{ link.label }}</a>
          </li>
        </ul>
        <a class="button" href="#besuch">Tisch reservieren</a>
      </nav>
    </div>
  </header>
</template>
