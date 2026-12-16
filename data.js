/* ============================================================
   AVENTUREROS TIERRA DULCE — CONTENIDO DEL SITIO
   Todo el texto de la página vive en este archivo: edítalo y
   recarga. Si falta un dato, deja "[COMPLETAR]": la página lo
   muestra resaltado. Nunca se inventan datos.
   ============================================================ */

window.CLUB_DATA = {

  /* ---------- IDENTIDAD ---------- */
  identidad: {
    nombreClub: "Aventureros Tierra Dulce",
    ciudad: "Milagro",
    provincia: "Guayas",
    pais: "Ecuador",
    fundacion: 2016,
    lema: "Aventureros un día, aventureros toda la vida.",
    lemaFinal: "UN SOLO PUÑO GOLPEA MÁS FUERTE"
  },

  /* ---------- SEO ---------- */
  seo: {
    titulo: "Aventureros Tierra Dulce | Club de Motos Milagro Ecuador",
    descripcion: "Club de motos Aventureros Tierra Dulce de Milagro, Guayas, Ecuador. Fundado en 2016. Hermandad, ruta y respeto.",
    urlSitio: "https://aventurerostierradulce.netlify.app", // [COMPLETAR] dominio final
    sitioNombre: "Aventureros Tierra Dulce"
  },

  /* ---------- REDES (solo destino de los iconos, nunca texto visible) ---------- */
  redes: {
    tiktok: {
      url: "https://www.tiktok.com/@aventurerostierradulce?is_from_webapp=1&sender_device=pc",
      ariaLabel: "TikTok Aventureros Tierra Dulce"
    },
    facebook: {
      url: "https://www.facebook.com/share/1PJhfHDaK7/?mibextid=wwXIfr",
      ariaLabel: "Facebook Aventureros Tierra Dulce"
    }
  },

  /* ---------- HERO ---------- */
  hero: {
    logo: "assets/logo-claro.png",
    titulo: "AVENTUREROS TIERRA DULCE",
    subtitulo: "Milagro — Ecuador | Fundado en 2016",
    frase: "Aventureros un día, aventureros toda la vida."
  },

  /* ---------- CINTA (marquee) ---------- */
  cinta: {
    texto: "UN SOLO PUÑO GOLPEA MÁS FUERTE"
  },

  /* ---------- MILAGRO ---------- */
  milagro: {
    etiqueta: "Nuestra Tierra",
    titulo: "Milagro, la Tierra Dulce",
    parrafos: [
      "Somos de Milagro, cantón de la provincia del Guayas, en el litoral ecuatoriano.",
      "A esta ciudad la llaman la Tierra Dulce por la caña de azúcar: el cañaveral que la rodea, el aroma del azúcar morena y la tradición del bloque que nace de ese cultivo."
    ],
    datos: [
      { etiqueta: "Cantón", valor: "Milagro" },
      { etiqueta: "Provincia", valor: "Guayas" },
      { etiqueta: "País", valor: "Ecuador" }
    ]
  },

  /* ---------- MAPA (interactivo: clic en el pin amplía) ---------- */
  mapa: {
    etiquetaPin: "Milagro",
    tituloExpandido: "Aquí rodamos",
    textoExpandido: "Milagro, en pleno corazón cañero del Guayas. De aquí salimos y a aquí volvemos.",
    instruccion: "Presiona el punto para ubicarnos"
  },

  /* ---------- PRESIDENTES: solo el pasado y el actual ---------- */
  presidentes: {
    etiqueta: "Dirección",
    titulo: "Presidencia",
    historial: [
      {
        nombre: "Kenny Carbo",
        cargo: "Presidente Anterior"
      },
      {
        nombre: "Rommel Jiménez",
        cargo: "Presidente Actual"
      }
    ]
  },

  /* ---------- EL CLUB HOY ---------- */
  clubHoy: {
    etiqueta: "Hoy",
    titulo: "El Club Hoy",
    intro: "Tres palabras sostienen a Aventureros Tierra Dulce.",
    columnas: [
      {
        titulo: "Hermandad",
        texto: "Uno para todos, todos para uno: en la ruta y fuera de ella. El club es la familia que se elige y se cuida."
      },
      {
        titulo: "Ruta",
        texto: "Kilómetro a kilómetro, con paciencia y cabeza fría. Cada salida se planifica, se respeta y se disfruta."
      },
      {
        titulo: "Respeto",
        texto: "Por el compañero, por el que va detrás, por la gente de cada pueblo y por la Tierra Dulce que nos vio nacer."
      }
    ],
    lemaFinal: "UN SOLO PUÑO GOLPEA MÁS FUERTE"
  },

  /* ---------- FOOTER ---------- */
  footer: {
    lineaCopyright: "© Aventureros Tierra Dulce — Milagro, Ecuador. Fundado en 2016."
  },

  /* ---------- 404 ---------- */
  pagina404: {
    titulo: "404 — Fuera de ruta",
    mensaje: "Parece que te perdiste en la ruta.",
    boton: "Volver al inicio"
  }
};
