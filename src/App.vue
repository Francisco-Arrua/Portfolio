<script setup>
import { ref } from 'vue'
import ProjectSection from './components/ProjectSection.vue'
import { perfil, grupos } from './data/projects.js'

const mensaje = ref('')
const enviarConsulta = () => {
  const subject = encodeURIComponent('Consulta sobre proyectos')
  const body = encodeURIComponent(mensaje.value.trim())
  window.location.href = `mailto:${perfil.email}?subject=${subject}&body=${body}`
}
</script>

<template>
  <div class="site-shell">
    <header class="hero">
      <div class="topbar">
        <span class="topbar-note">PORTFOLIO WEB</span>
        <nav aria-label="Navegación principal">
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#proyectos">Proyectos</a>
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

    <footer class="footer">
      <div class="footer-heading">
        <h2>¿Hablamos?</h2>
        <p>Cuéntame un poco sobre tu proyecto.</p>
      </div>
      <form class="contact-form" @submit.prevent="enviarConsulta">
        <label for="contact-message">Tu mensaje</label>
        <textarea
          id="contact-message"
          v-model="mensaje"
          name="message"
          rows="4"
          placeholder="¿En qué consiste tu proyecto y cómo puedo ayudarte?"
          required
        ></textarea>
        <button type="submit">Enviar por email <span aria-hidden="true">↗</span></button>
      </form>
      <div class="footer-links">
        <a :href="`mailto:${perfil.email}`">Email <span aria-hidden="true">↗</span></a>
        <a :href="perfil.github" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        <a :href="perfil.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
      </div>
      <p class="copyright">© {{ new Date().getFullYear() }} {{ perfil.nombre }}</p>
    </footer>
  </div>
</template>
