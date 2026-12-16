/* Contenido editable de la web.
   IMPORTANTE: las plantillas marcadas con `ejemplo: true` son de muestra.
   Sustitúyelas por plantillas reales antes de publicar (Libro de Marca §3.2: sin prueba, no se publica). */

window.AURED = {
  contacto: {
    email: "hola@aured.studio", // provisional: se configurará con Resend (como KomaDeck)
    ciudad: "España"
  },

  // Portfolio — webs creadas por Aured
  proyectos: [
    { slug: "komadeck", titulo: "KomaDeck", cliente: "Plataforma para artistas", tipo: "plataforma",
      resumen: "Comisiones de arte a artistas verificados, con pago retenido hasta aprobar cada hito y marca de agua en cada obra.",
      tags: ["Plataforma web", "Pagos por hitos"], anio: "2026", url: "https://www.komadeck.art", dominio: "komadeck.art", imagen: "assets/img/komadeck.webp" },
    { slug: "rupestore", titulo: "RuPÉ Store", cliente: "Tienda de ropa deportiva", tipo: "tienda",
      resumen: "Catálogo por categorías, tarjeta Cliente VIP y pedidos coordinados por WhatsApp.",
      tags: ["Tienda online"], anio: "2026", url: "https://rupestore-1.onrender.com/", dominio: "rupestore-1.onrender.com", imagen: "assets/img/rupestore.webp" },
    { slug: "crn", titulo: "CRN", cliente: "Comunidad gamer", tipo: "plataforma",
      resumen: "Comunidad con cuentas, ranking y torneos. Cada perfil se vincula con Discord, Steam, Epic Games, GOG y Twitch.",
      tags: ["Plataforma web", "Comunidad"], anio: "2026", estado: "Lanzamiento en 2027", imagen: "assets/img/crn.webp" },
    { slug: "finapocket", titulo: "FinaPocket", cliente: "Producto propio", tipo: "app",
      resumen: "App de finanzas personales y familiares. Diseño, desarrollo y producto.",
      tags: ["App", "Producto"], anio: "2026", estado: "En desarrollo", url: "#finapocket" }
  ],

  // Plantillas genéricas a la venta. Precios en euros SIN IVA (pendiente de confirmar IVA con el asesor).
  // Fuente: Tabla de precios Aured Studio (2026-12-15), basada en ThemeForest, Webflow, Framer y tarifas freelance en España.
  plantillas: [
    { slug: "nucleo", nombre: "Núcleo", categoria: "corporativa", precio: 59,
      resumen: "Web corporativa de 5 páginas para pymes y autónomos.",
      incluye: ["5 páginas editables", "Modo claro y oscuro", "Formulario de contacto", "SEO técnico base"], ejemplo: true },
    { slug: "vitrina", nombre: "Vitrina", categoria: "portfolio", precio: 59,
      resumen: "Portfolio para creativos, fotógrafos y estudios.",
      incluye: ["Galería filtrable", "Fichas de proyecto", "Página «Sobre mí»", "Carga optimizada de imágenes"], ejemplo: true },
    { slug: "lanza", nombre: "Lanza", categoria: "landing", precio: 35,
      resumen: "Landing page de un objetivo para productos y servicios.",
      incluye: ["1 página por secciones", "Lista de espera", "Preguntas frecuentes", "Analítica sin cookies"], ejemplo: true },
    { slug: "mesa", nombre: "Mesa", categoria: "negocio", precio: 79,
      resumen: "Web para restaurantes y cafeterías con carta y reservas.",
      incluye: ["Carta editable", "Horarios y mapa", "Enlace a reservas", "Optimizada para móvil"], ejemplo: true },
    { slug: "consulta", nombre: "Consulta", categoria: "negocio", precio: 79,
      resumen: "Web para profesionales de salud, bienestar y asesorías.",
      incluye: ["Servicios y tarifas", "Equipo", "Solicitud de cita", "Textos legales base"], ejemplo: true },
    { slug: "escaparate", nombre: "Escaparate", categoria: "tienda", precio: 99,
      resumen: "Tienda online pequeña, lista para conectar pagos.",
      incluye: ["Catálogo y ficha de producto", "Carrito", "Pagos con Stripe", "Gestión sencilla"], ejemplo: true }
  ]
};
