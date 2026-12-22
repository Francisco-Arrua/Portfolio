// Todo el contenido se edita acá.
// Para sumar fotos: copiá los archivos a public/proyectos/<carpeta>/
// y escribí sus nombres en "imagenes", ej: ['inicio.png', 'carrito.png']

export const perfil = {
  nombre: 'Tu Nombre',
  rol: 'Desarrollador/a de software',
  intro: 'Acá están los proyectos en los que trabajé, propios y dentro de una empresa.',
  email: 'tu@email.com',
  github: 'https://github.com/tu-usuario',
  linkedin: 'https://linkedin.com/in/tu-usuario'
}

export const grupos = [
  {
    titulo: 'Proyectos propios',
    proyectos: [
      {
        carpeta: 'ecommerce-pagos',
        titulo: 'E-commerce con pasarela de pagos',
        descripcion: 'Tienda online con pagos integrados. Es la evolución de un e-commerce que desarrollé antes.',
        imagenes: []
      },
      {
        carpeta: 'gimnasio',
        titulo: 'Sistema de gestión para gimnasios',
        descripcion: 'Controla el ingreso por molinete y los pagos, y permite configurar planes con su costo y duración en días.',
        imagenes: []
      },
      {
        carpeta: 'ecommerce-base',
        titulo: 'E-commerce, primera versión',
        descripcion: 'La base del e-commerce actual. En esta etapa todavía no tenía pasarela de pagos.',
        imagenes: []
      }
    ]
  },
  {
    titulo: 'Experiencia en empresa',
    proyectos: [
      {
        carpeta: 'empleados',
        titulo: 'Gestión de nuevos empleados',
        descripcion: 'Sistema para registrar los datos de los ingresos nuevos y exportarlos.',
        imagenes: []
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
