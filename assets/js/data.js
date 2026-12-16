/* Contenido editable de la web.
   IMPORTANTE: las plantillas marcadas con `ejemplo: true` son de muestra.
   Sustitúyelas por plantillas reales antes de publicar (Libro de Marca §3.2: sin prueba, no se publica). */

window.AURED = {
  contacto: {
    email: "hola@aured.studio", // provisional: se configurará con Resend (como KomaDeck)
    ciudad: "España"
  },

  // Portfolio: ya no vive aquí. Se edita desde /admin/ y se guarda en content/trabajos.json

  // Plantillas genéricas a la venta. Precios en euros SIN IVA (pendiente de confirmar IVA con el asesor).
  // Fuente: Tabla de precios Aured Studio (2026-12-15), basada en ThemeForest, Webflow, Framer y tarifas freelance en España.
  //
  // Venta online (Stripe Checkout): añade a una plantilla `archivo` con la ruta de su ZIP en el bucket
  // privado de Supabase Storage, p. ej. archivo: "nucleo/nucleo-1.0.zip". Solo las que tienen `archivo`
  // muestran «Comprar»; el resto sigue con «La quiero» (formulario de encargo). Ver docs/venta-plantillas.md.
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
