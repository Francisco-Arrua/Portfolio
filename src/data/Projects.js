// Todo el contenido se edita acá.
// Para sumar fotos: guardá los archivos en src/assets/projects/<carpetaImagenes>/
// y escribí sus nombres en "imagenes", ej: ['inicio.png', 'carrito.png']
// WhatsApp: usa https://wa.me/<código de país y número>, sin + ni espacios.

export const perfil = {
  nombre: 'Francisco Arrua',
  rol: 'Desarrollador web · Soluciones digitales a medida',
  disponibilidadBreve: 'Abierto a roles en desarrollo, soporte técnico y coordinación operativa, además de proyectos web a medida.',
  sobreMi: 'Soy desarrollador web y trabajo de forma independiente en soluciones a medida. En proyectos freelance aprendí a dialogar con clientes, relevar requerimientos, acordar alcances y explicar decisiones técnicas sin tecnicismos. Coordino reuniones de avance, gestiono tiempos, presupuesto y recursos, y despliego aplicaciones en la nube con proveedores como Contabo.',
  disponibilidad: 'Busco empleo formal full-time, con preferencia por esquemas híbridos, en desarrollo, soporte técnico o coordinación operativa.',
  idiomas: 'Inglés B2 en lectura y escucha. Continúo desarrollando y practicando la expresión oral de manera autodidacta.',
  email: 'franci.arrua21@email.com',
  github: 'https://github.com/Francisco-Arrua',
  linkedin: 'https://www.linkedin.com/in/francisco-arrua-812162324/',
  whatsapp: 'https://wa.me/549112345678'
}

export const ui = {
  tituloPagina: 'Portfolio profesional',
  marca: 'PORTFOLIO PROFESIONAL',
  navegacion: 'Navegación principal',
  nav: { sobreMi: 'Sobre mí', proyectos: 'Proyectos', contacto: 'Contacto' },
  idioma: 'Idioma',
  cambiarTema: 'Cambiar tema de color',
  temaOscuro: '',
  temaClaro: '',
  redes: 'Perfiles profesionales',
  saludo: 'Hola, soy',
  sobreMi: 'SOBRE MÍ',
  categoria: 'CATEGORÍA',
  otrosRoles: 'EXPERIENCIA Y OTROS ROLES',
  contactoKicker: 'HABLEMOS',
  tituloContacto: '¿Cómo puedo ayudarte?',
  introContacto: 'Elegí el motivo de tu consulta para que podamos iniciar una conversación con el contexto adecuado.',
  opcionesContacto: 'Motivo de contacto',
  contacto: {
    trabajo: {
      titulo: 'Oportunidad laboral',
      descripcion: 'Si estás evaluando mi perfil para una posición full-time o híbrida en desarrollo, soporte técnico o coordinación operativa, podés escribirme para conversar.',
      asunto: 'Consulta por oportunidad laboral'
    },
    proyecto: {
      titulo: 'Proyecto web a medida',
      descripcion: 'Si necesitás una página web, un e-commerce o un sistema para tu negocio, contame qué querés resolver y coordinamos una charla para relevar el proyecto.',
      asunto: 'Consulta por proyecto web a medida'
    }
  },
  copiarCorreo: 'Copiar correo',
  correoCopiado: '¡Copiado!',
  errorCopiar: 'No se pudo copiar. Seleccioná el correo para copiarlo.',
  perfiles: 'Perfiles profesionales',
  disponibilidadIdiomas: 'Disponibilidad e idiomas',
  disponibilidad: 'Disponibilidad',
  idiomas: 'Idiomas',
  derechos: 'Todos los derechos reservados.',
  actualidad: {
    titulo: 'En la actualidad',
    rol: 'Encargado en un salón de eventos',
    descripcion: 'Además del desarrollo de software, trabajo como encargado en un salón de eventos. Esta experiencia me ayuda con habilidades blandas del trato con personas con responsabilidades operativas y atención directa al público.',
    habilidades: ['Coordinación operativa y organización del equipo', 'Manejo de caja y atención al público', 'Toma de decisiones y resolución de imprevistos bajo presión']
  }
}

export const grupos = [
  {
    titulo: 'Proyectos propios',
    proyectos: [
      {
        carpeta: 'ecommerce-pagos',
        carpetaImagenes: 'ecommerce1y2',
        titulo: 'E-commerce con pasarela de pagos',
        resumen: 'Integra la compra en línea con Mercado Pago y un panel de administración.',
        impacto: [
          'Procesamiento de pagos con Mercado Pago.',
          'Gestión de productos, categorías y pedidos.'
        ],
        nota: 'Demo en entorno local.',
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
        titulo: 'Sistema de gestión para gimnasios',
        resumen: 'Centraliza el acceso y la gestión de planes y pagos del gimnasio.',
        impacto: [
          'Control de acceso mediante molinete.',
          'Gestión de cuotas, planes y duración.',
          'Seguimiento de pagos.'
        ],
        nota: 'Datos reales anonimizados por privacidad.',
        etiquetas: ['Control de acceso', 'Gestión de cuotas'],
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
        titulo: 'E-commerce, primera versión',
        resumen: 'Catálogo web liviano para explorar productos y consultar por WhatsApp.',
        impacto: [
          'Presentación de productos de una tienda.',
          'Contacto directo con clientes por WhatsApp.',
          'Primera etapa del e-commerce con pagos.'
        ],
        etiquetas: ['Catálogo web', 'WhatsApp'],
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
    titulo: 'Experiencia en empresa',
    proyectos: [
      {
        carpeta: 'empleados',
        carpetaImagenes: 'peopleforce',
        titulo: 'Gestión de nuevos empleados',
        resumen: 'Automatiza el alta de nuevas incorporaciones y ordena el seguimiento del proceso.',
        impacto: [
          'Recibe y valida los datos enviados por nuevos empleados.',
          'Deriva excepciones para revisión y aprobación del supervisor.',
          'Registra el alta en PeopleForce y notifica a Recursos Humanos.'
        ],
        stack: ['Google Apps Script', 'Google Sheets', 'Python', 'PeopleForce API'],
        nota: 'El diagrama se mantiene como referencia por confidencialidad.',
        imagenes: ['flujo_alta_empleados_crombie_con_bifurcaciones.png']
      },
      {
        carpeta: 'juego-marketing',
        titulo: 'Juego para encuentros universitarios',
        resumen: 'Dinámica interactiva para fomentar la participación en encuentros universitarios.',
        impacto: [
          'Pensado para romper el hielo y facilitar la interacción con estudiantes.',
          'Utilizado en encuentros sociales universitarios del área de Marketing.',
          'Mi rol: desarrollo del juego para acompañar las acciones del equipo.'
        ],
        etiquetas: ['Marketing', 'Eventos universitarios'],
        placeholder: 'Juego interactivo desarrollado para el área de Marketing y utilizado en encuentros universitarios. Mi rol: desarrollo de la experiencia.',
        imagenes: []
      }
    ]
  }
]
