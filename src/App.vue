<script setup>
import ProjectSection from './components/ProjectSection.vue'
import { perfil, grupos } from './data/projects.js'
</script>

<template>
  <header>
    <h1>{{ perfil.nombre }}</h1>
    <p class="rol">{{ perfil.rol }}</p>
    <p class="intro">{{ perfil.intro }}</p>
    <nav>
      <a :href="`mailto:${perfil.email}`">Email</a>
      <a :href="perfil.github" target="_blank" rel="noopener">GitHub</a>
      <a :href="perfil.linkedin" target="_blank" rel="noopener">LinkedIn</a>
    </nav>
  </header>

  <main>
    <section v-for="grupo in grupos" :key="grupo.titulo">
      <h2>{{ grupo.titulo }}</h2>
      <ProjectSection v-for="p in grupo.proyectos" :key="p.carpeta" :proyecto="p" />
    </section>
  </main>
</template>