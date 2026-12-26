<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  carpetaImagenes: { type: String, default: '' },
  imagenes: { type: Array, default: () => [] },
  placeholder: { type: String, default: '' },
  titulo: { type: String, required: true },
  idioma: { type: String, default: 'es' }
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
    :aria-roledescription="idioma === 'en' ? 'carousel' : 'carrusel'"
    :aria-label="idioma === 'en' ? `Images of ${titulo}` : `Imágenes de ${titulo}`"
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
        :alt="idioma === 'en' ? `${titulo}, screenshot ${indice + 1}` : `${titulo}, captura ${indice + 1}`"
        loading="lazy"
      />
    </div>

    <template v-if="total > 1">
      <button
        class="carousel-arrow carousel-arrow-previous"
        type="button"
        :aria-label="idioma === 'en' ? `Previous image of ${titulo}` : `Imagen anterior de ${titulo}`"
        @click="ir(actual - 1)"
      >
        <span aria-hidden="true">←</span>
      </button>
      <button
        class="carousel-arrow carousel-arrow-next"
        type="button"
        :aria-label="idioma === 'en' ? `Next image of ${titulo}` : `Imagen siguiente de ${titulo}`"
        @click="ir(actual + 1)"
      >
        <span aria-hidden="true">→</span>
      </button>
    </template>

    <div v-if="!total" class="empty-state">
      <span class="empty-icon" aria-hidden="true">+</span>
      <span>{{ placeholder || (idioma === 'en' ? 'Screenshots coming soon.' : 'Capturas próximamente.') }}</span>
    </div>
  </div>

  <div v-if="total > 1" class="carousel-footer">
    <span class="carousel-count" aria-live="polite">{{ String(actual + 1).padStart(2, '0') }} / {{ String(total).padStart(2, '0') }}</span>
    <div class="carousel-dots" :aria-label="idioma === 'en' ? `Select image of ${titulo}` : `Seleccionar imagen de ${titulo}`">
      <button
        v-for="(imagen, indice) in imagenes"
        :key="imagen"
        type="button"
        :aria-label="idioma === 'en' ? `View image ${indice + 1}` : `Ver imagen ${indice + 1}`"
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
  border: 1px solid var(--line);
  border-radius: 7px;
  background: var(--media-bg);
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
  object-fit: contain;
}

.carousel-arrow {
  position: absolute;
  top: 50%;
  display: grid;
  width: 38px;
  height: 38px;
  place-items: center;
  transform: translateY(-50%);
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
  transition: background .2s ease, transform .2s ease;
}

.carousel-arrow:hover {
  transform: translateY(-50%) scale(1.06);
  background: var(--accent);
  color: white;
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
  position: relative;
  display: grid;
  height: 100%;
  align-content: center;
  justify-items: center;
  gap: .9rem;
  padding: clamp(18px, 5vw, 36px);
  background:
    radial-gradient(ellipse at 50% 0%, var(--placeholder-glow), transparent 68%),
    var(--media-bg);
  color: var(--muted);
  font-size: .78rem;
  line-height: 1.6;
  text-align: center;
}

.empty-state::before {
  position: absolute;
  inset: 16% 18%;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: linear-gradient(145deg, var(--surface), transparent);
  content: '';
  pointer-events: none;
}

.empty-state > * {
  position: relative;
  z-index: 1;
}

.empty-state span:last-child {
  max-width: 38ch;
}

.empty-icon {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border: 1px solid var(--accent-soft-border);
  border-radius: 12px;
  background: var(--surface);
  color: var(--accent);
  font-size: 1.35rem;
}

.carousel-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 11px;
}

.carousel-count {
  color: var(--muted);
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
  background: var(--line-strong);
  cursor: pointer;
}

.carousel-dots button.active {
  background: var(--accent);
}

@media (prefers-reduced-motion: reduce) {
  .carousel-track,
  .carousel-arrow {
    transition: none;
  }
}
</style>
