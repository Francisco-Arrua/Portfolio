// Todo el contenido se edita acá.
// Para sumar fotos: guardá los archivos en src/assets/projects/<carpetaImagenes>/
// y escribí sus nombres en "imagenes", ej: ['inicio.png', 'carrito.png']
// WhatsApp: usa https://wa.me/<código de país y número>, sin + ni espacios.

export const perfil = {
  nombre: 'Francisco Arrua',
  rol: 'Desarrollo web y sistemas a medida',
  sobreMi: 'Desarrollo aplicaciones a medida de forma independiente y estoy abierto a incorporarme a equipos en roles afines a mis habilidades. Combino ejecución técnica con experiencia real tratando con clientes: relevamiento, negociación, atención y coordinación de reuniones. Busco aportar soluciones concretas y asumir responsabilidades operativas, no limitarme a un único título.',
  email: 'franci.arrua21@email.com',
  github: 'https://github.com/Francisco-Arrua',
  linkedin: 'https://www.linkedin.com/in/francisco-arrua-812162324/',
  whatsapp: 'https://wa.me/549112345678'
}

export const grupos = [
  {
    titulo: 'Proyectos propios',
    proyectos: [
      {
        carpeta: 'ecommerce-pagos',
        carpetaImagenes: 'ecommerce1y2',
        titulo: 'E-commerce con pasarela de pagos',
        descripcion: 'Este sistema ecommerce permite a los clientes comprar a traves de Mercado Pago, y a los administradores gestionar productos, categorías y pedidos. El sistema fue desarrollado con React, Node.js y postgresql. *las imagenes son de la version corriendo en local y es la primera impresion que le muestro a mis clientes ',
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
        descripcion: 'Controla el ingreso por molinete y los pagos, y permite configurar planes con su costo y duración en días. *las imagenes contien datos reales que usamos para testear, por eso eliminamos nombres y dni.',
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
        descripcion: 'Fue la base que usé para luego desarrollar con pasarela de pagos. Esta primera vesión que fue la primera meta de un ecommerce real, sirve para solo mostrar el catálogo de una tienda y hablar por wsp con los clientes.',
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
        descripcion: 'Sistema para registrar los datos de los ingresos nuevos y exportarlos. De este proyecto nos comprometimos a no mostrar imagenes de dicho proyecto por confidencialidad pero el funcionamieto se basaba en estos pasos.',
        imagenes: ['flujo_alta_empleados_crombie_con_bifurcaciones.png']
      },
      {
        carpeta: 'juego-marketing',
        titulo: 'Juego para encuentros universitarios',
        descripcion: 'Juego hecho para el área de marketing, usado en encuentros sociales de universidades.',
        imagenes: []
      }
    ]
  }
]
