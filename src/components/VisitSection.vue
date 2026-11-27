<script setup>
import { visit } from '../data/site.js'
</script>

<template>
  <section :id="visit.id" class="section visit" aria-labelledby="visit-title">
    <div class="container visit-grid">
      <div class="visit-details">
        <div class="section-intro">
          <h2 id="visit-title">{{ visit.title }}</h2>
          <p class="lead">{{ visit.intro }}</p>
        </div>

        <div class="visit-block">
          <h3>Adresse</h3>
          <address>
            {{ visit.name }}<br />
            {{ visit.street }}<br />
            {{ visit.city }}
          </address>
        </div>

        <div class="visit-block">
          <h3>Öffnungszeiten</h3>
          <dl class="hours">
            <div v-for="row in visit.hours" :key="row.label">
              <dt>{{ row.label }}</dt>
              <dd>{{ row.value }}</dd>
            </div>
          </dl>
        </div>

        <div class="visit-block">
          <h3>Telefon</h3>
          <p>
            <a class="contact-link" :href="visit.phoneHref">{{ visit.phoneDisplay }}</a>
          </p>
        </div>

        <a
          class="button visit-route"
          :href="visit.mapsUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          Route planen
          <span class="visually-hidden"> (öffnet in neuem Tab)</span>
        </a>
      </div>

      <figure class="map-placeholder">
        <div class="map-canvas">
          <svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
            <rect width="640" height="440" fill="#e3eee6" />
            <rect x="40" y="36" width="250" height="150" rx="18" fill="#d3e3d6" />
            <rect x="390" y="250" width="190" height="130" rx="18" fill="#d3e3d6" />
            <rect x="0" y="78" width="640" height="16" fill="#f7f3ea" />
            <rect x="0" y="210" width="640" height="28" fill="#f7f3ea" />
            <rect x="0" y="348" width="640" height="14" fill="#f7f3ea" />
            <rect x="96" y="0" width="14" height="440" fill="#f7f3ea" />
            <rect x="250" y="0" width="24" height="440" fill="#f7f3ea" />
            <rect x="470" y="0" width="14" height="440" fill="#f7f3ea" />
            <ellipse cx="262" cy="228" rx="12" ry="5" fill="#234536" opacity="0.18" />
            <path
              d="M262 224c-16 0-28-13-28-29 0-20 28-52 28-52s28 32 28 52c0 16-12 29-28 29z"
              fill="#234536"
            />
            <circle cx="262" cy="193" r="8" fill="#f4efe4" />
          </svg>
        </div>
        <figcaption>Kartenplatzhalter · {{ visit.street }}, {{ visit.city }}</figcaption>
      </figure>
    </div>
  </section>
</template>
