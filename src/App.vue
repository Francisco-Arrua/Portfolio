<script setup>
import { computed, ref, watch } from 'vue'
import ProjectSection from './components/ProjectSection.vue'
import * as espanol from './data/Projects.js'
import * as ingles from './data/projects.en.js'

const leerPreferencia = (clave, valorInicial, opciones) => {
  try {
    const guardada = localStorage.getItem(clave)
    return opciones.includes(guardada) ? guardada : valorInicial
  } catch (error) {
    console.error(`No se pudo leer la preferencia "${clave}".`, error)
    return valorInicial
  }
}

const idioma = ref(leerPreferencia('portfolio-language', 'es', ['es', 'en']))
const tema = ref(leerPreferencia('portfolio-theme', 'light', ['light', 'dark']))
const contactoActivo = ref('trabajo')
const estadoCopia = ref('')
const datos = computed(() => idioma.value === 'en' ? ingles : espanol)
const perfil = computed(() => datos.value.perfil)
const grupos = computed(() => datos.value.grupos)
const ui = computed(() => datos.value.ui)
const contacto = computed(() => ui.value.contacto[contactoActivo.value])
const enlaceCorreo = computed(() => {
  const asunto = encodeURIComponent(contacto.value.asunto)
  return `mailto:${perfil.value.email}?subject=${asunto}`
})

watch([tema, idioma], ([nuevoTema, nuevoIdioma]) => {
  document.documentElement.dataset.theme = nuevoTema
  document.documentElement.lang = nuevoIdioma
  document.title = `${perfil.value.nombre} — ${ui.value.tituloPagina}`

  try {
    localStorage.setItem('portfolio-theme', nuevoTema)
    localStorage.setItem('portfolio-language', nuevoIdioma)
  } catch (error) {
    console.error('No se pudieron guardar las preferencias del portfolio.', error)
  }
}, { immediate: true })

watch(contactoActivo, () => {
  estadoCopia.value = ''
})

watch(idioma, () => {
  estadoCopia.value = ''
})

const copiarEmail = async () => {
  try {
    await navigator.clipboard.writeText(perfil.value.email)
    estadoCopia.value = ui.value.correoCopiado
  } catch (error) {
    console.error('No se pudo copiar el correo al portapapeles.', error)
    estadoCopia.value = ui.value.errorCopiar
  }
}
</script>

<template>
  <div class="site-shell">
    <header class="hero">
      <div class="topbar">
        <a class="topbar-note" href="#inicio">{{ ui.marca }}</a>
        <nav :aria-label="ui.navegacion">
          <a href="#sobre-mi">{{ ui.nav.sobreMi }}</a>
          <a href="#proyectos">{{ ui.nav.proyectos }}</a>
          <a href="#contacto">{{ ui.nav.contacto }}</a>
        </nav>
        <div class="topbar-actions">
          <div class="language-toggle" role="group" :aria-label="ui.idioma">
            <button
              v-for="opcion in ['es', 'en']"
              :key="opcion"
              type="button"
              :aria-pressed="idioma === opcion"
              :class="{ active: idioma === opcion }"
              @click="idioma = opcion"
            >{{ opcion.toUpperCase() }}</button>
          </div>
          <button
            class="theme-toggle"
            type="button"
            :aria-label="ui.cambiarTema"
            @click="tema = tema === 'light' ? 'dark' : 'light'"
          >
            <span aria-hidden="true">{{ tema === 'light' ? '☾' : '☼' }}</span>
            {{ tema === 'light' ? ui.temaOscuro : ui.temaClaro }}
          </button>
          <div class="topbar-socials" :aria-label="ui.redes">
            <a :href="perfil.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a :href="perfil.github" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>

      <div id="inicio" class="hero-content">
        <p class="eyebrow"><span class="status-dot"></span>{{ ui.saludo }}</p>
        <h1>{{ perfil.nombre }}</h1>
        <p class="role">{{ perfil.rol }}</p>
        <p class="availability-line">{{ perfil.disponibilidadBreve }}</p>

        <div id="sobre-mi" class="about">
          <p class="section-kicker">{{ ui.sobreMi }}</p>
          <p class="about-copy">{{ perfil.sobreMi }}</p>
        </div>
      </div>

      <span class="hero-mark" aria-hidden="true">FA</span>
    </header>

    <main>
      <div id="proyectos" class="projects">
        <section
          v-for="(grupo, index) in grupos"
          :key="grupo.titulo"
          class="project-group"
          :aria-labelledby="`grupo-${index}`"
        >
          <div class="group-heading">
            <div>
              <p class="group-index">{{ ui.categoria }}</p>
              <h2 :id="`grupo-${index}`">{{ grupo.titulo }}</h2>
            </div>
          </div>

          <div class="project-grid">
            <ProjectSection
              v-for="proyecto in grupo.proyectos"
              :key="proyecto.carpeta"
              :proyecto="proyecto"
              :idioma="idioma"
            />
          </div>
        </section>
      </div>

      <section class="current-section" :aria-labelledby="'current-title'">
        <div class="group-heading">
          <div>
            <p class="group-index">{{ ui.otrosRoles }}</p>
            <h2 id="current-title">{{ ui.actualidad.titulo }}</h2>
          </div>
        </div>
        <article class="current-card">
          <span class="current-icon" aria-hidden="true">↗</span>
          <div>
            <h3>{{ ui.actualidad.rol }}</h3>
            <p>{{ ui.actualidad.descripcion }}</p>
            <ul>
              <li v-for="habilidad in ui.actualidad.habilidades" :key="habilidad">{{ habilidad }}</li>
            </ul>
          </div>
        </article>
      </section>

      <section id="contacto" class="contact-section" aria-labelledby="contact-title">
        <div class="contact-copy">
          <p class="section-kicker">{{ ui.contactoKicker }}</p>
          <h2 id="contact-title">{{ ui.tituloContacto }}</h2>
          <p class="contact-intro">{{ ui.introContacto }}</p>
          <div class="contact-tabs" role="tablist" :aria-label="ui.opcionesContacto">
            <button
              v-for="opcion in ['trabajo', 'proyecto']"
              :key="opcion"
              type="button"
              role="tab"
              :id="`contact-tab-${opcion}`"
              aria-controls="contact-panel"
              :aria-selected="contactoActivo === opcion"
              :class="{ active: contactoActivo === opcion }"
              @click="contactoActivo = opcion"
            >{{ ui.contacto[opcion].titulo }}</button>
          </div>
          <Transition name="fade" mode="out-in">
            <div
              id="contact-panel"
              :key="contactoActivo"
              class="contact-option"
              role="tabpanel"
              :aria-labelledby="`contact-tab-${contactoActivo}`"
            >
              <p>{{ contacto.descripcion }}</p>
              <div class="email-row">
                <a class="email-address" :href="enlaceCorreo">{{ perfil.email }}</a>
                <button class="copy-email" type="button" @click="copiarEmail">{{ ui.copiarCorreo }}</button>
              </div>
              <p class="copy-status" role="status" aria-live="polite">{{ estadoCopia }}</p>
            </div>
          </Transition>
          <div class="footer-links" :aria-label="ui.perfiles">
            <a :href="perfil.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a :href="perfil.github" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section class="availability-panel" :aria-label="ui.disponibilidadIdiomas">
        <div>
          <h2>{{ ui.disponibilidad }}</h2>
          <p>{{ perfil.disponibilidad }}</p>
        </div>
        <div>
          <h2>{{ ui.idiomas }}</h2>
          <p>{{ perfil.idiomas }}</p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <p class="copyright">© {{ new Date().getFullYear() }} {{ perfil.nombre }}. {{ ui.derechos }}</p>
    </footer>
  </div>
</template>
