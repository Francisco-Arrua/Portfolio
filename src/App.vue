<script setup>
import { ref } from 'vue'
import ProjectSection from './components/ProjectSection.vue'
import { perfil, grupos } from './data/Projects.js'

const estadoCopia = ref('')
const copiarEmail = async () => {
  try {
    await navigator.clipboard.writeText(perfil.email)
    estadoCopia.value = 'Correo copiado.'
  } catch (error) {
    console.error('No se pudo copiar el correo al portapapeles.', error)
    estadoCopia.value = 'No se pudo copiar. Seleccioná el correo para copiarlo.'
  }
}
</script>

<template>
  <div class="site-shell">
    <header class="hero">
      <div class="topbar">
        <span class="topbar-note">PORTFOLIO PROFESIONAL</span>
        <nav aria-label="Navegación principal">
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <div class="topbar-socials" aria-label="Redes y contacto">
          <a :href="`mailto:${perfil.email}`">Gmail <span aria-hidden="true">↗</span></a>
          <a :href="perfil.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          <a :href="perfil.github" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a
            v-if="perfil.whatsapp"
            :href="perfil.whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div class="hero-content">
        <p class="eyebrow"><span class="status-dot"></span> Hola, soy</p>
        <h1>{{ perfil.nombre }}</h1>
        <p class="role">{{ perfil.rol }}</p>
        <p class="availability-line">{{ perfil.disponibilidadBreve }}</p>

        <div id="sobre-mi" class="about">
          <p class="section-kicker">SOBRE MÍ</p>
          <p class="about-copy">{{ perfil.sobreMi }}</p>
        </div>
      </div>

      <span class="hero-mark" aria-hidden="true">FA</span>
    </header>

    <main id="proyectos" class="projects">

      <section
        v-for="(grupo, index) in grupos"
        :key="grupo.titulo"
        class="project-group"
        :aria-labelledby="`grupo-${index}`"
      >
        <div class="group-heading">
          <div>
            <p class="group-index">CATEGORÍA</p>
            <h2 :id="`grupo-${index}`">{{ grupo.titulo }}</h2>
          </div>
        </div>

        <div class="project-grid">
          <ProjectSection
            v-for="proyecto in grupo.proyectos"
            :key="proyecto.carpeta"
            :proyecto="proyecto"
          />
        </div>
      </section>
    </main>

    <footer id="contacto" class="footer" aria-labelledby="contact-title">
      <div class="footer-contact">
        <p class="section-kicker">OPORTUNIDADES LABORALES</p>
        <h2 id="contact-title">Contacto y propuestas laborales</h2>
        <p class="contact-intro">Si querés evaluarme para un puesto o una entrevista, podés escribirme o contactarme por mis redes profesionales.</p>
        <div class="email-row">
          <a class="email-address" :href="`mailto:${perfil.email}`">{{ perfil.email }}</a>
          <button class="copy-email" type="button" @click="copiarEmail">Copiar correo</button>
        </div>
        <p class="copy-status" role="status" aria-live="polite">{{ estadoCopia }}</p>
        <div class="footer-links" aria-label="Perfiles profesionales">
          <a :href="perfil.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          <a :href="perfil.github" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div class="availability-panel">
        <div>
          <h3>Disponibilidad</h3>
          <p>{{ perfil.disponibilidad }}</p>
        </div>
        <div>
          <h3>Idiomas</h3>
          <p>{{ perfil.idiomas }}</p>
        </div>
      </div>
      <p class="copyright">© {{ new Date().getFullYear() }} {{ perfil.nombre }}</p>
    </footer>
  </div>
</template>
