<script setup>
import ImageCarousel from './ImageCarrousel.vue'
defineProps({ proyecto: { type: Object, required: true } })
</script>

<template>
  <article :id="proyecto.carpeta">
    <h3>{{ proyecto.titulo }}</h3>
    <p>{{ proyecto.descripcion }}</p>
    <ImageCarousel :carpeta="proyecto.carpeta" :imagenes="proyecto.imagenes" :titulo="proyecto.titulo" />
  </article>
</template>

<style scoped>
article { margin-bottom: 5rem; }
h3 { font-size: 1.5rem; font-weight: 500; margin: 0 0 .5rem; }
p { max-width: 62ch; color: var(--suave); margin: 0 0 1.5rem; white-space: pre-line; }
</style>