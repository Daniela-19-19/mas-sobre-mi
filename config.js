/* =====================================================================
   ✏️  CONFIG.JS — EL ÚNICO ARCHIVO QUE NECESITAS EDITAR
   =====================================================================

   Aquí está TODO el contenido de tu página: textos, fotos, enlaces,
   redes sociales, última publicación y contacto.

   REGLAS DE ORO (para no romper nada):
   1. Cambia solo lo que está ENTRE COMILLAS  "así"  o los  true / false.
   2. No borres las comas  ,  al final de cada línea.
   3. Si un texto lleva comillas dentro, usa comillas simples: 'así'.
   4. Guarda el archivo y recarga la página para ver los cambios.

   👉 Todo lo marcado con  ✏️ EJEMPLO  son datos de muestra:
      reemplázalos por los tuyos. Ningún enlace de ejemplo es real.

   👉 true  = mostrar      false = ocultar
   ===================================================================== */

window.CONFIG = {

  /* -------------------------------------------------------------------
     1. INFORMACIÓN GENERAL DE LA MARCA
     ------------------------------------------------------------------- */
  marca: {
    nombre: "Daniela",                    // ✏️ EJEMPLO: tu nombre artístico o ministerio
    eslogan: "Covers · Alabanza · Adoración", // ✏️ EJEMPLO: temas, separados por ·
    descripcion: "Covers de alabanza y adoración, y tiempos de adoración en vivo desde la iglesia y en eventos. Música para buscar a Dios en cualquier lugar.", // ✏️ EJEMPLO
    frase: "Donde la voz se convierte en oración",     // ✏️ EJEMPLO: tu frase o versículo (Salmo 96:1)

    // LOGOTIPO: ruta a tu imagen (PNG, SVG o JPG, idealmente cuadrada).
    // Si lo dejas vacío ("") se mostrarán tus iniciales automáticamente.
    logo: "assets/img/logo.svg",                     // ✏️ EJEMPLO

    // COLOR DEL CÍRCULO GRANDE detrás de tu foto.
    // Opciones: terracota, ocre, salmon, arena, oliva, salvia, cafe
    colorPortada: "salmon",

    // MOSTRAR LA FOTO EN LA PORTADA: true = foto con círculo y etiquetas;
    // false = la página empieza directo con tu nombre y los textos.
    mostrarFoto: false,

    // FOTO PRINCIPAL DE LA PORTADA (vertical, mínimo 1000×1300 px).
    // Se ve mejor RECORTADA (PNG con fondo transparente): tú sobre el
    // círculo de color, como en una revista. Puedes quitar el fondo gratis
    // en remove.bg o con "Quitar fondo" de Canva.
    fotoPrincipal: "assets/img/portada-principal.jpg",
    textoAlternativoPortada: "Daniela sonriendo con los ojos cerrados, con chaqueta de jean, sentada frente a una pared con dibujos de estantes, libros y un reloj", // describe la foto (para accesibilidad)

    // FORMA DE LA FOTO:
    //   "recorte" → para PNG sin fondo (tu figura sobre el círculo)
    //   "arco"    → para una foto normal (se muestra dentro de un arco)
    formaFoto: "arco",

    // BOTÓN PRINCIPAL de la portada. "#ultima" lleva a tu publicación más reciente;
    // también puedes pegar un enlace (por ejemplo, tu canal de YouTube).
    // Escribe texto: "" para no mostrar el botón.
    botonPrincipal: {
      texto: "Ver mi último video",
      enlace: "#ultima",
    },

    // TU FOTO DE PERFIL (cuadrada). Se usa si no pones foto principal.
    fotoPerfil: "assets/img/portada-principal.jpg",
  },

  /* -------------------------------------------------------------------
     2. MOSTRAR / OCULTAR SECCIONES COMPLETAS
     ------------------------------------------------------------------- */
  secciones: {
    redes: true,               // Tarjetas de redes sociales y plataformas de música
    ultimaPublicacion: true,   // Tarjeta del video más reciente
    explora: true,             // Cuadrícula "Explora el contenido"
    contacto: false,           // WhatsApp y correo
  },

  // ORDEN en que aparecen las secciones debajo de la portada.
  // Cambia el orden de las palabras para reorganizar la página
  // (el menú y los números 01, 02… se ajustan solos).
  orden: ["ultimaPublicacion", "redes", "explora", "contacto"],

  /* -------------------------------------------------------------------
     3. ÚLTIMA PUBLICACIÓN DESTACADA
     Actualízala a mano cada vez que publiques algo nuevo.
     (La página NO se conecta sola a tus redes: tú decides qué se muestra.)
     ------------------------------------------------------------------- */
  ultimaPublicacion: {
    imagen: "assets/img/publicaciones/2026-12-19.jpg",   // miniatura
    posicionImagen: "50% 30%",        // qué parte de la foto se ve: "50% 0%" = arriba, "50% 50%" = centro
    titulo: "Una generación que elige amarle",
    descripcion: "En medio de tantas voces, qué bonito es ser parte de una generación que todavía elige amarle, servirle y exaltar su nombre ❤️‍🔥",
    fecha: "2026-12-19",              // formato AÑO-MES-DÍA, por ejemplo "2026-12-05"
    plataforma: "instagram",          // youtube, spotify, applemusic, youtubemusic, deezer, amazonmusic, instagram, tiktok, facebook, web
    esVideo: false,                   // true muestra un botón de "play" (la foto de Instagram ya trae uno)
    enlace: "https://www.instagram.com/reel/DhKCukZA02Y/",  // enlace directo a la publicación
    textoBoton: "Ver ahora",

    // Botones pequeños "También en": la misma publicación en otras redes.
    // Para quitar uno: visible: false. Para agregar: copia una línea.
    tambienEn: [
      { visible: true, plataforma: "tiktok",    enlace: "https://www.tiktok.com/@daniela.music.a/video/7721239194588204295" },
      { visible: true, plataforma: "facebook",  enlace: "https://www.facebook.com/share/r/1HzaVuQpxs/" },
    ],
  },

  /* -------------------------------------------------------------------
     3b. PUBLICACIONES ANTERIORES (fila debajo de la última publicación)
     Cuando publiques algo nuevo: pasa la "ultimaPublicacion" a esta
     lista (arriba del todo) y pon la nueva en "ultimaPublicacion".
     Imágenes: vertical o cuadrada, en assets/img/publicaciones/
     ------------------------------------------------------------------- */
  recientes: [
    {
      visible: true,
      titulo: "Ninguno se compara con estar en su presencia",
      fecha: "2026-12-16",
      imagen: "assets/img/publicaciones/2026-12-16.jpg",
      plataforma: "instagram",
      enlace: "https://www.instagram.com/reel/DhBPkuRPsy-/",
      tambienEn: [
        { visible: true, plataforma: "tiktok",   enlace: "https://www.tiktok.com/@daniela.music.a/video/7719971144622673153" },
        { visible: true, plataforma: "facebook", enlace: "https://www.facebook.com/share/r/1FipF1u76P/" },
      ],
    },
    {
      visible: true,
      titulo: "Un poquito de Barranquilla… 🛩️",
      fecha: "2026-12-14",
      imagen: "assets/img/publicaciones/2026-12-14.jpg",
      plataforma: "instagram",
      enlace: "https://www.instagram.com/p/Dg78kM1FkXI/",
      tambienEn: [
        { visible: true, plataforma: "tiktok",   enlace: "https://www.tiktok.com/@daniela.music.a/photo/7719207491816410386" },
        { visible: true, plataforma: "facebook", enlace: "https://www.facebook.com/share/p/1AVmKVkfHz/" },
      ],
    },
    {
      visible: true,
      titulo: "Donde mi corazón encuentra su descanso",
      fecha: "2026-12-10",
      imagen: "assets/img/publicaciones/2026-12-10.jpg",
      plataforma: "instagram",
      enlace: "https://www.instagram.com/reel/DgyYNwoPpFa/",
      tambienEn: [
        { visible: true, plataforma: "tiktok",   enlace: "https://www.tiktok.com/@daniela.music.a/video/7717830068159909138" },
        { visible: true, plataforma: "facebook", enlace: "https://www.facebook.com/share/r/1KZ2RzXo6t/" },
      ],
    },
    {
      visible: true,
      titulo: "Él vive",
      fecha: "2026-11-30",
      imagen: "assets/img/ultimo-video.jpg",
      plataforma: "youtube",
      enlace: "https://youtu.be/eJDCsOGYoKo",
      tambienEn: [
        { visible: true, plataforma: "instagram", enlace: "https://www.instagram.com/reel/DgY3hFBgkm5/" },
        { visible: true, plataforma: "tiktok",    enlace: "https://www.tiktok.com/@daniela.music.a/video/7714152603348733202" },
        { visible: true, plataforma: "facebook",  enlace: "https://www.facebook.com/share/r/1CjeLFv5gz/" },
      ],
    },
  ],

  /* -------------------------------------------------------------------
     4. REDES SOCIALES Y PLATAFORMAS DE MÚSICA
     El orden de la lista es el orden en la página.
     Para AGREGAR una red: copia un bloque { ... }, pégalo debajo
     del último y cambia sus datos. Para OCULTARLA: visible: false.

     Redes con icono incluido (escribe el nombre en "red"):
     Música: spotify, applemusic, youtubemusic, deezer, amazonmusic
     Redes:  youtube, instagram, facebook, tiktok, threads, x,
             pinterest, linkedin, whatsapp, correo, web

     "color" (opcional): terracota, ocre, salmon, arena, oliva, salvia, cafe
     "destacada": true hace que la tarjeta ocupe todo el ancho.
     ------------------------------------------------------------------- */
  redes: [
    {
      visible: true,
      red: "youtube",
      nombre: "YouTube",
      usuario: "@bydanielamusic",
      descripcion: "Covers y tiempos de adoración en vivo",   // ✏️ EJEMPLO
      enlace: "https://www.youtube.com/@bydanielamusic",
      color: "terracota",
      destacada: true,
    },
    {
      visible: false,   // ← cambia a true si publicas en esta plataforma
      red: "spotify",
      nombre: "Spotify",
      usuario: "TU NOMBRE ARTÍSTICO",                        // ✏️ EJEMPLO
      descripcion: "Todas las canciones",                   // ✏️ EJEMPLO
      enlace: "https://open.spotify.com/artist/TU_ID",       // ✏️ EJEMPLO
      color: "oliva",
    },
    {
      visible: true,
      red: "instagram",
      nombre: "Instagram",
      usuario: "@daniela.a_9",
      descripcion: "Ensayos y momentos en la iglesia",       // ✏️ EJEMPLO
      enlace: "https://www.instagram.com/daniela.a_9",
      color: "salmon",
    },
    {
      visible: true,
      red: "tiktok",
      nombre: "TikTok",
      usuario: "@daniela.music.a",
      descripcion: "Covers cortos y fragmentos en vivo",     // ✏️ EJEMPLO
      enlace: "https://www.tiktok.com/@daniela.music.a",
      color: "cafe",
    },
    {
      visible: true,
      red: "facebook",
      nombre: "Facebook",
      usuario: "Daniela Albarracín",
      descripcion: "Transmisiones de servicios y eventos",   // ✏️ EJEMPLO
      enlace: "https://www.facebook.com/daniela.albarracin.790",
      color: "salvia",
    },
    {
      visible: false,   // ← cambia a true si publicas en esta plataforma
      red: "applemusic",
      nombre: "Apple Music",
      usuario: "TU NOMBRE ARTÍSTICO",                        // ✏️ EJEMPLO
      descripcion: "Escucha en Apple Music",                // ✏️ EJEMPLO
      enlace: "https://music.apple.com/artist/TU_ID",        // ✏️ EJEMPLO
      color: "ocre",
    },
    {
      visible: false,   // ← cambia a true para mostrarla
      red: "youtubemusic",
      nombre: "YouTube Music",
      usuario: "TU NOMBRE ARTÍSTICO",
      descripcion: "Escucha en YouTube Music",
      enlace: "https://music.youtube.com/channel/TU_ID",
      color: "arena",
    },
    {
      visible: false,   // ← cambia a true para mostrarla
      red: "deezer",
      nombre: "Deezer",
      usuario: "TU NOMBRE ARTÍSTICO",
      descripcion: "Escucha en Deezer",
      enlace: "https://www.deezer.com/artist/TU_ID",
      color: "salvia",
    },
  ],

  /* -------------------------------------------------------------------
     5. EXPLORA EL CONTENIDO (cuadrícula de tarjetas con imagen)
     "tamano" controla la forma de la tarjeta:
        "grande" (2×2)  ·  "ancha" (2×1)  ·  "alta" (1×2)  ·  "normal" (1×1)
     Para agregar una categoría, copia un bloque { ... } completo.
     ------------------------------------------------------------------- */
  explora: [
    {
      visible: true,
      titulo: "Covers",                                     // ✏️ EJEMPLO
      descripcion: "Alabanzas que nos marcaron, en nuestra voz", // ✏️ EJEMPLO
      imagen: "assets/img/ejemplos/covers.svg",             // ✏️ EJEMPLO
      enlace: "https://www.youtube.com/@bydanielamusic/videos", // ✏️ EJEMPLO
      tamano: "grande",
    },
    {
      visible: true,
      titulo: "Adoración en vivo",
      descripcion: "Tiempos de adoración desde la iglesia",
      imagen: "assets/img/ejemplos/en-vivo.svg",
      enlace: "https://www.youtube.com/@bydanielamusic/streams",
      tamano: "alta",
    },
    {
      visible: true,
      titulo: "Acústicos",
      descripcion: "Voz y guitarra",
      imagen: "assets/img/ejemplos/acusticos.svg",
      enlace: "https://www.youtube.com/@bydanielamusic/videos",
      tamano: "normal",
    },
    {
      visible: true,
      titulo: "Eventos",
      descripcion: "Congresos, vigilias y encuentros",
      imagen: "assets/img/ejemplos/eventos.svg",
      enlace: "https://www.instagram.com/daniela.a_9",
      tamano: "normal",
    },
    {
      visible: true,
      titulo: "Listas de alabanza",
      descripcion: "Para orar, adorar o acompañar tu día",
      imagen: "assets/img/ejemplos/listas.svg",
      enlace: "https://www.youtube.com/@bydanielamusic/playlists",
      tamano: "ancha",
    },
  ],

  /* -------------------------------------------------------------------
     6. CONTACTO
     WhatsApp: número con código de país, SOLO números, sin +, espacios
     ni guiones. Ej. Colombia (57) + celular 3001234567 → "573001234567"
     ------------------------------------------------------------------- */
  contacto: {
    titulo: "Hablemos",
    invitacion: "¿Quieres que te acompañemos en la alabanza de tu iglesia, congreso o evento? Escríbenos.", // ✏️ EJEMPLO
    whatsapp: {
      visible: true,
      numero: "570000000000",                               // ✏️ EJEMPLO — reemplázalo por tu número
      mensaje: "Hola, vi tu página y quisiera invitarte a ministrar en un evento.", // mensaje que aparece ya escrito
    },
    correo: {
      visible: true,
      direccion: "tu-correo@ejemplo.com",                   // ✏️ EJEMPLO
    },
  },

  /* -------------------------------------------------------------------
     7. PIE DE PÁGINA
     El año del © se actualiza solo.
     ------------------------------------------------------------------- */
  pie: {
    frase: "Todo lo que respira alabe al Señor. — Salmo 150:6", // ✏️ EJEMPLO
    derechos: "Todos los derechos reservados.",
  },

  /* -------------------------------------------------------------------
     8. TÍTULOS DE LAS SECCIONES (opcional cambiarlos)
     ------------------------------------------------------------------- */
  titulos: {
    ultimaPublicacion: "Lo más reciente",
    redes: "Sígueme",
    explora: "Explora el contenido",
  },

};
