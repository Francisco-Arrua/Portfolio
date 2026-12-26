export const perfil = {
  nombre: 'Francisco Arrua',
  rol: 'Web Developer · Custom Digital Solutions',
  disponibilidadBreve: 'Open to opportunities in web development, technical support and operations coordination, as well as custom web projects.',
  sobreMi: 'I am a web developer who works independently to build custom solutions. Through freelance projects, I have learned to work directly with clients, gather requirements, agree on scope and explain technical decisions in clear, accessible language. I coordinate meetings to share progress, gather feedback and keep each project aligned with its goals. I also manage my time, budget and resources, and deploy cloud applications using services such as Contabo.',
  disponibilidad: 'I am looking for a full-time role and am open to hybrid positions in development, technical support or operations coordination.',
  idiomas: 'English: B2 level in reading and listening. I continue to develop and practise my speaking skills independently.',
  email: 'franci.arrua21@email.com',
  github: 'https://github.com/Francisco-Arrua',
  linkedin: 'https://www.linkedin.com/in/francisco-arrua-812162324/',
  whatsapp: 'https://wa.me/549112345678'
}

export const ui = {
  tituloPagina: 'Professional portfolio',
  marca: 'PROFESSIONAL PORTFOLIO',
  navegacion: 'Main navigation',
  nav: { sobreMi: 'About', proyectos: 'Projects', contacto: 'Contact' },
  idioma: 'Language',
  cambiarTema: 'Change color theme',
  temaOscuro: 'Dark',
  temaClaro: 'Light',
  redes: 'Professional profiles',
  saludo: "Hello, I'm",
  sobreMi: 'ABOUT ME',
  categoria: 'CATEGORY',
  otrosRoles: 'EXPERIENCE & OTHER ROLES',
  contactoKicker: "LET'S TALK",
  tituloContacto: 'How can I help?',
  introContacto: 'Choose a reason for getting in touch so we can start the conversation with the right context.',
  opcionesContacto: 'Reason for contact',
  contacto: {
    trabajo: {
      titulo: 'Career opportunity',
      descripcion: 'If you are considering my profile for a full-time or hybrid role in development, technical support or operations coordination, get in touch and we can talk.',
      asunto: 'Career opportunity enquiry'
    },
    proyecto: {
      titulo: 'Custom web project',
      descripcion: 'If you need a website, an e-commerce store or a system for your business, tell me what you would like to solve and we can arrange a discovery call.',
      asunto: 'Custom web project enquiry'
    }
  },
  copiarCorreo: 'Copy email',
  correoCopiado: 'Copied!',
  errorCopiar: 'Could not copy. Select the email address to copy it.',
  perfiles: 'Professional profiles',
  disponibilidadIdiomas: 'Availability and languages',
  disponibilidad: 'Availability',
  idiomas: 'Languages',
  derechos: 'All rights reserved.',
  actualidad: {
    titulo: 'Current work',
    rol: 'Events venue supervisor',
    descripcion: 'Alongside software development, I work as a supervisor at an events venue. This experience complements my technical profile with operational responsibilities and direct customer service.',
    habilidades: ['Operations coordination and team organisation', 'Cash handling and customer service', 'Decision-making and problem-solving under pressure']
  }
}

export const grupos = [
  {
    titulo: 'Personal projects',
    proyectos: [
      {
        carpeta: 'ecommerce-pagos',
        carpetaImagenes: 'ecommerce1y2',
        titulo: 'E-commerce with payment gateway',
        resumen: 'Brings online purchases together with Mercado Pago and an administration panel.',
        impacto: [
          'Payment processing through Mercado Pago.',
          'Product, category and order management.'
        ],
        nota: 'Demo runs in a local environment.',
        stack: ['React', 'Node.js', 'PostgreSQL'],
        imagenes: [
          'Captura de pantalla 2026-12-22 184022.png',
          'Captura de pantalla 2026-12-22 184029.png',
          'Captura de pantalla 2026-12-22 184040.png',
          'Captura de pantalla 2026-12-22 184057.png',
          'Captura de pantalla 2026-12-22 184117.png',
          'Captura de pantalla 2026-12-22 184131.png'
        ]
      },
      {
        carpeta: 'gimnasio',
        carpetaImagenes: 'rafit',
        titulo: 'Gym management system',
        resumen: 'Centralises gym access and the management of memberships and payments.',
        impacto: [
          'Access control through a turnstile.',
          'Membership fee, plan and duration management.',
          'Payment tracking.'
        ],
        nota: 'Real data has been anonymised for privacy.',
        etiquetas: ['Access control', 'Membership management'],
        imagenes: [
          'Captura de pantalla 2026-12-22 183403.png',
          'Captura de pantalla 2026-12-22 183407.png',
          'Captura de pantalla 2026-12-22 183412.png',
          'Captura de pantalla 2026-12-22 183440.png',
          'Captura de pantalla 2026-12-22 183449.png'
        ]
      },
      {
        carpeta: 'ecommerce-base',
        carpetaImagenes: 'ecommerce1y2',
        titulo: 'E-commerce, first version',
        resumen: 'A lightweight web catalogue for browsing products and contacting the business via WhatsApp.',
        impacto: [
          'Online product presentation for a store.',
          'Direct customer contact through WhatsApp.',
          'First stage of the payment-enabled e-commerce project.'
        ],
        etiquetas: ['Web catalogue', 'WhatsApp'],
        imagenes: [
          'Captura de pantalla 2026-12-22 183952.png',
          'Captura de pantalla 2026-12-22 183959.png',
          'Captura de pantalla 2026-12-22 184003.png',
          'Captura de pantalla 2026-12-22 184012.png'
        ]
      }
    ]
  },
  {
    titulo: 'Professional experience',
    proyectos: [
      {
        carpeta: 'empleados',
        carpetaImagenes: 'peopleforce',
        titulo: 'New employee onboarding',
        resumen: 'Automates new-hire onboarding and streamlines process tracking.',
        impacto: [
          'Receives and validates information submitted by new employees.',
          'Routes exceptions for supervisor review and approval.',
          'Records new hires in PeopleForce and notifies Human Resources.'
        ],
        stack: ['Google Apps Script', 'Google Sheets', 'Python', 'PeopleForce API'],
        nota: 'The diagram is included as a reference, with confidential details omitted.',
        imagenes: ['flujo_alta_empleados_crombie_con_bifurcaciones.png']
      },
      {
        carpeta: 'juego-marketing',
        titulo: 'Game for university events',
        resumen: 'An interactive activity designed to encourage participation at university events.',
        impacto: [
          'Designed to break the ice and help students connect.',
          'Used at social events organised by the Marketing team.',
          'My role: developing the game to support the team’s initiatives.'
        ],
        etiquetas: ['Marketing', 'University events'],
        placeholder: 'An interactive game developed for the Marketing team and used at university events. My role: building the experience.',
        imagenes: []
      }
    ]
  }
]
