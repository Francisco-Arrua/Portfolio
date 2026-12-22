<script setup>
import ImageCarousel from './ImageCarrousel.vue'
defineProps({ proyecto: { type: Object, required: true } })
</script>

<template>
  <article class="project-card" :id="proyecto.carpeta">
    <div class="project-copy">
      <h3>{{ proyecto.titulo }}</h3>
      <p>{{ proyecto.descripcion }}</p>
    </div>
    <ImageCarousel
      :carpeta-imagenes="proyecto.carpetaImagenes"
      :imagenes="proyecto.imagenes"
      :titulo="proyecto.titulo"
    />
  </article>
</template>

<style scoped>
.project-card {
  min-width: 0;
  padding: 18px;
  border: 1px solid #30342f;
  border-radius: 5px;
  background: #181b18;
  transition: border-color .2s ease, transform .2s ease;
}

.project-card:hover {
  transform: translateY(-3px);
  border-color: #4d7fbf;
}

.project-copy {
  min-height: 112px;
}

h3 {
  margin: 0 0 .55rem;
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -.035em;
  line-height: 1.35;
}

p {
  margin: 0 0 1rem;
  color: #a4aba1;
  font-size: .86rem;
  line-height: 1.65;
  white-space: pre-line;
}

@media (max-width: 760px) {
  .project-copy {
    min-height: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-card {
    transition: none;
  }
}
</style>