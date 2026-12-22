<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  carpetaImagenes: { type: String, default: '' },
  imagenes: { type: Array, default: () => [] },
  placeholder: { type: String, default: 'Capturas próximamente.' },
  titulo: { type: String, required: true }
})

const archivosImagenes = import.meta.glob('../assets/projects/**/*.{png,svg}', {
  eager: true,
  import: 'default'
})
const actual = ref(0)
const total = computed(() => props.imagenes.length)
const src = (archivo) => archivosImagenes[`../assets/projects/${props.carpetaImagenes}/${archivo}`]
const ir = (indice) => {
  if (!total.value) return
  actual.value = (indice + total.value) % total.value
}

let inicioX = null
const tocar = (evento) => {
  inicioX = evento.changedTouches[0].clientX
}
const soltar = (evento) => {
  if (inicioX === null || total.value < 2) return
  const desplazamiento = evento.changedTouches[0].clientX - inicioX
  inicioX = null
  if (Math.abs(desplazamiento) > 40) {
    ir(actual.value + (desplazamiento < 0 ? 1 : -1))
  }
}
</script>

<template>
  <div
    class="carousel"
    role="region"
    aria-roledescription="carrusel"
    :aria-label="`Imágenes de ${titulo}`"
    tabindex="0"
    @keydown.left.prevent="total > 1 && ir(actual - 1)"
    @keydown.right.prevent="total > 1 && ir(actual + 1)"
    @touchstart.passive="tocar"
    @touchend="soltar"
  >
    <div v-if="total" class="carousel-track" :style="{ transform: `translateX(-${actual * 100}%)` }">
      <img
        v-for="(imagen, indice) in imagenes"
        :key="imagen"
        :src="src(imagen)"
        :alt="`${titulo}, captura ${indice + 1}`"
        loading="lazy"
      />
    </div>

    <template v-if="total > 1">
      <button
        class="carousel-arrow carousel-arrow-previous"
        type="button"
        :aria-label="`Imagen anterior de ${titulo}`"
        @click="ir(actual - 1)"
      >
        <span aria-hidden="true">←</span>
      </button>
      <button
        class="carousel-arrow carousel-arrow-next"
        type="button"
        :aria-label="`Imagen siguiente de ${titulo}`"
        @click="ir(actual + 1)"
      >
        <span aria-hidden="true">→</span>
      </button>
    </template>

    <div v-if="!total" class="empty-state">
      <span class="empty-icon" aria-hidden="true">+</span>
      <span>{{ placeholder }}</span>
    </div>
  </div>

  <div v-if="total > 1" class="carousel-footer">
    <span class="carousel-count" aria-live="polite">{{ String(actual + 1).padStart(2, '0') }} / {{ String(total).padStart(2, '0') }}</span>
    <div class="carousel-dots" :aria-label="`Seleccionar imagen de ${titulo}`">
      <button
        v-for="(imagen, indice) in imagenes"
        :key="imagen"
        type="button"
        :aria-label="`Ver imagen ${indice + 1}`"
        :aria-current="actual === indice ? 'true' : undefined"
        :class="{ active: actual === indice }"
        @click="ir(indice)"
      ></button>
    </div>
  </div>
</template>

<style scoped>
.carousel {
  position: relative;
  overflow: hidden;
  width: 100%;
  min-width: 0;
  aspect-ratio: 16 / 10;
  border-radius: 3px;
  background: #202420;
  touch-action: pan-y;
}

.carousel-track {
  display: flex;
  width: 100%;
  min-width: 0;
  height: 100%;
  transition: transform .35s ease;
}

.carousel-track img {
  flex: 0 0 100%;
  min-width: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel-arrow {
  position: absolute;
  top: 50%;
  display: grid;
  width: 38px;
  height: 38px;
  place-items: center;
  transform: translateY(-50%);
  border: 1px solid rgb(237 240 233 / 14%);
  border-radius: 50%;
  background: rgb(24 27 24 / 94%);
  color: #edf0e9;
  font: inherit;
  cursor: pointer;
  transition: background .2s ease, transform .2s ease;
}

.carousel-arrow:hover {
  transform: translateY(-50%) scale(1.06);
  background: #5b9cff;
}

.carousel-arrow-previous {
  left: 12px;
}

.carousel-arrow-next {
  right: 12px;
}

.carousel-arrow span {
  font-size: 1.1rem;
  line-height: 1;
}

.empty-state {
  display: grid;
  height: 100%;
  align-content: center;
  justify-items: center;
  gap: 1rem;
  padding: 1rem;
  color: #a4aba1;
  font-size: .75rem;
  line-height: 1.6;
  text-align: center;
}

.empty-state span:last-child {
  max-width: 42ch;
}

.empty-icon {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border: 1px solid #596052;
  border-radius: 50%;
  color: #5b9cff;
  font-size: 1.2rem;
}

.carousel-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 11px;
}

.carousel-count {
  color: #9ba298;
  font-family: var(--mono);
  font-size: .65rem;
  letter-spacing: .06em;
}

.carousel-dots {
  display: flex;
  gap: 6px;
}

.carousel-dots button {
  width: 7px;
  height: 7px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #596052;
  cursor: pointer;
}

.carousel-dots button.active {
  background: #5b9cff;
}

@media (prefers-reduced-motion: reduce) {
  .carousel-track,
  .carousel-arrow {
    transition: none;
  }
}
</style>
