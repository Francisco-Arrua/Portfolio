<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  carpeta: { type: String, required: true },
  imagenes: { type: Array, default: () => [] },
  titulo: { type: String, required: true }
})

const actual = ref(0)
const total = computed(() => props.imagenes.length)
const src = (archivo) => `${import.meta.env.BASE_URL}proyectos/${props.carpeta}/${archivo}`
const ir = (i) => (actual.value = (i + total.value) % total.value)

let inicioX = null
const tocar = (e) => (inicioX = e.changedTouches[0].clientX)
const soltar = (e) => {
  const dx = e.changedTouches[0].clientX - inicioX
  if (total.value > 1 && Math.abs(dx) > 40) ir(actual.value + (dx < 0 ? 1 : -1))
}
</script>

<template>
  <div
    class="carrusel"
    tabindex="0"
    :aria-label="`Imágenes de ${titulo}`"
    @keydown.left.prevent="total && ir(actual - 1)"
    @keydown.right.prevent="total && ir(actual + 1)"
    @touchstart.passive="tocar"
    @touchend="soltar"
  >
    <div v-if="total" class="pista" :style="{ transform: `translateX(-${actual * 100}%)` }">
      <img
        v-for="(img, i) in imagenes"
        :key="img"
        :src="src(img)"
        :alt="`${titulo}, captura ${i + 1}`"
        loading="lazy"
      />
    </div>
    <p v-else class="vacio">Capturas próximamente</p>
  </div>

  <div v-if="total > 1" class="controles">
    <button type="button" @click="ir(actual - 1)">Anterior</button>
    <span aria-live="polite">{{ actual + 1 }} de {{ total }}</span>
    <button type="button" @click="ir(actual + 1)">Siguiente</button>
  </div>
</template>

<style scoped>
.carrusel { overflow: hidden; aspect-ratio: 16 / 10; background: var(--panel); border-radius: 6px; }
.pista { display: flex; height: 100%; transition: transform .4s ease; }
.pista img { flex: 0 0 100%; width: 100%; height: 100%; object-fit: contain; }
.vacio { height: 100%; display: grid; place-items: center; margin: 0; color: var(--suave); }
.controles { display: flex; justify-content: space-between; align-items: center; margin-top: .75rem; color: var(--suave); }
button { font: inherit; color: var(--tinta); background: none; border: 1px solid var(--linea); border-radius: 99px; padding: .4rem 1rem; cursor: pointer; }
button:hover { border-color: var(--acento); color: var(--acento); }
</style>
