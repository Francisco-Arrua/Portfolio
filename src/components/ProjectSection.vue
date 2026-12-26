<script setup>
import { computed } from 'vue'
import ImageCarousel from './ImageCarrousel.vue'

const props = defineProps({
  proyecto: { type: Object, required: true },
  idioma: { type: String, default: 'es' }
})
const etiquetas = computed(() => [
  ...(props.proyecto.stack || []),
  ...(props.proyecto.etiquetas || [])
])
</script>

<template>
  <article class="project-card" :id="proyecto.carpeta">
    <div class="project-copy">
      <div>
        <h3>{{ proyecto.titulo }}</h3>
        <p class="project-summary">{{ proyecto.resumen }}</p>
      </div>
      <ul class="project-highlights">
        <li v-for="punto in proyecto.impacto" :key="punto">{{ punto }}</li>
      </ul>
      <p v-if="proyecto.nota" class="project-note">{{ proyecto.nota }}</p>
      <ul v-if="etiquetas.length" class="project-tags" :aria-label="idioma === 'en' ? 'Technologies and areas' : 'Tecnologías y áreas'">
        <li v-for="etiqueta in etiquetas" :key="etiqueta">{{ etiqueta }}</li>
      </ul>
    </div>
    <ImageCarousel
      :carpeta-imagenes="proyecto.carpetaImagenes"
      :imagenes="proyecto.imagenes"
      :placeholder="proyecto.placeholder"
      :titulo="proyecto.titulo"
      :idioma="idioma"
    />
  </article>
</template>

<style scoped>
.project-card {
  min-width: 0;
  height: 100%;
  padding: clamp(18px, 2.5vw, 24px);
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  box-shadow: var(--card-shadow);
  transition: border-color .2s ease, transform .2s ease, box-shadow .2s ease;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.project-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: var(--card-hover-shadow);
}

.project-copy {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  min-width: 0;
}

h3 {
  margin: 0 0 .55rem;
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -.035em;
  line-height: 1.35;
}

.project-summary {
  max-width: 56ch;
  margin: 0;
  color: var(--muted);
  font-size: .88rem;
  line-height: 1.55;
}

.project-highlights {
  display: grid;
  gap: 6px;
  margin: 0;
  padding: 0;
  color: var(--muted);
  font-size: .8rem;
  line-height: 1.5;
  list-style: none;
}

.project-highlights li {
  position: relative;
  padding-left: 1rem;
}

.project-highlights li::before {
  position: absolute;
  left: 0;
  color: var(--accent);
  content: '—';
}

.project-note {
  margin: 0;
  padding-left: 10px;
  border-left: 2px solid var(--accent);
  color: var(--muted);
  font-size: .72rem;
  line-height: 1.5;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: auto 0 0;
  padding: 0;
  list-style: none;
}

.project-tags li {
  padding: 4px 8px;
  border: 1px solid var(--tag-border);
  border-radius: 999px;
  background: var(--tag-bg);
  color: var(--tag-ink);
  font-family: var(--mono);
  font-size: .62rem;
  line-height: 1.4;
}

@media (max-width: 760px) {
  .project-copy {
    flex: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-card {
    transition: none;
  }
}
</style>