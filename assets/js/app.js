/* =====================================================================
   APP.JS — Construye la página a partir de config.js
   ⚠️  NO NECESITAS EDITAR ESTE ARCHIVO. Edita config.js.
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- Si config.js tiene un error, mostrar un aviso claro ---------- */
  if (typeof window.CONFIG !== "object" || !window.CONFIG) {
    document.body.innerHTML =
      '<div class="aviso-error"><strong>No se pudo leer config.js</strong>' +
      "Probablemente falta una coma, una comilla o una llave en el último cambio. " +
      "Abre config.js, revisa la línea que editaste y vuelve a guardar.</div>";
    return;
  }

  var C = window.CONFIG;
  var I = window.ICONOS || {};
  var marca = C.marca || {};
  var sec = C.secciones || {};

  /* ---------- Utilidades ---------- */
  function esc(t) {
    return String(t == null ? "" : t)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function icono(nombre) { return I[nombre] || I.enlace || ""; }
  function visibles(lista) {
    return (Array.isArray(lista) ? lista : []).filter(function (x) { return x && x.visible !== false; });
  }
  function externo(url) { return /^https?:\/\//i.test(url || ""); }
  function attrsEnlace(url) {
    return 'href="' + esc(url || "#") + '"' + (externo(url) ? ' target="_blank" rel="noopener"' : "");
  }
  function iniciales(n) {
    return String(n || "").split(/\s+/).filter(Boolean).slice(0, 2)
      .map(function (p) { return p.charAt(0).toUpperCase(); }).join("");
  }
  var NOMBRES_RED = {
    youtube: "YouTube", instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok",
    pinterest: "Pinterest", x: "X", threads: "Threads", spotify: "Spotify",
    linkedin: "LinkedIn", whatsapp: "WhatsApp", correo: "Correo", web: "Sitio web",
    applemusic: "Apple Music", youtubemusic: "YouTube Music", deezer: "Deezer", amazonmusic: "Amazon Music"
  };
  var COLORES = ["terracota", "ocre", "salmon", "arena", "oliva", "salvia", "cafe"];

  /* Fecha "2026-11-28" → "28 nov 2026" (sin desfase de zona horaria) */
  function leerFecha(f) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(f || "").trim());
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function haceCuanto(d) {
    var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    var dias = Math.round((hoy - d) / 86400000);
    if (dias < 0) return "";
    if (dias === 0) return "Hoy";
    if (dias === 1) return "Ayer";
    if (dias < 7) return "Hace " + dias + " días";
    if (dias < 14) return "Hace 1 semana";
    if (dias < 31) return "Hace " + Math.floor(dias / 7) + " semanas";
    return "";
  }

  /* Imagen con respaldo elegante si la ruta está mal escrita */
  function img(src, alt, extra) {
    return '<img src="' + esc(src) + '" alt="' + esc(alt || "") + '" loading="lazy" decoding="async" ' +
      (extra || "") + ' onerror="this.classList.add(\'img-fallo\');this.removeAttribute(\'src\')">';
  }

  /* ---------- Título y descripción de la pestaña ---------- */
  document.title = (marca.nombre || "Mi página") + (marca.frase ? " — " + marca.frase : "");
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", marca.descripcion || "");

  var redes = visibles(C.redes);

  /* =================================================================
     PORTADA
     ================================================================= */
  function logoHTML(clase) {
    return marca.logo
      ? '<span class="' + clase + '">' + img(marca.logo, "Logotipo de " + (marca.nombre || ""), 'loading="eager"') + "</span>"
      : '<span class="' + clase + ' ' + clase + '--texto">' + esc(iniciales(marca.nombre)) + "</span>";
  }

  function iconosRedes(clase) {
    return redes.map(function (r) {
      var nombre = r.nombre || NOMBRES_RED[r.red] || "Red social";
      return '<a class="' + clase + '" ' + attrsEnlace(r.enlace) + ' aria-label="' + esc(nombre) + '" title="' + esc(nombre) + '">' + icono(r.red) + "</a>";
    }).join("");
  }

  /* Logotipo "aliento": el nombre en mayúsculas, con la I como una línea que se eleva */
  function nombreHTML() {
    return '<span class="marca-palabra" aria-hidden="true">' +
      String(marca.nombre || "").split("").map(function (c) {
        if (c === " ") return '<span class="marca-espacio"></span>';
        if (c === "i" || c === "I") return '<span class="i-aliento"><span class="i-aliento__luz"></span></span>';
        return "<span>" + esc(c.toUpperCase()) + "</span>";
      }).join("") +
    "</span>";
  }

  (function portada() {
    var up = C.ultimaPublicacion || {};
    var hayUltima = sec.ultimaPublicacion !== false && up.titulo;
    var temas = String(marca.eslogan || "").split("·").map(function (t) { return t.trim(); }).filter(Boolean);
    var boton = marca.botonPrincipal || {};
    var forma = marca.formaFoto === "arco" ? "arco" : "recorte";
    var destacada = redes.filter(function (r) { return r.destacada; })[0] || redes[0];

    // Hojas decorativas (no son enlaces)
    var hoja = function (clase) {
      return '<svg class="hero__hojas ' + clase + '" viewBox="0 0 200 260" aria-hidden="true">' +
        '<path d="M100 255 C 96 180, 104 110, 120 20" fill="none" stroke="#596F50" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M101 200 C 60 190, 30 160, 22 120 C 60 128, 92 160, 101 200Z" fill="#596F50"/>' +
        '<path d="M104 150 C 140 140, 170 110, 178 70 C 140 80, 110 112, 104 150Z" fill="#879B83"/>' +
        '<path d="M108 100 C 80 90, 62 66, 58 36 C 86 46, 104 72, 108 100Z" fill="#879B83"/>' +
        '<path d="M115 55 C 132 46, 146 30, 150 8 C 130 16, 118 34, 115 55Z" fill="#596F50"/>' +
        "</svg>";
    };

    var conFoto = marca.mostrarFoto !== false;   // false = la portada empieza directo con el nombre

    var html =
      '<svg class="hero__curva" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">' +
        '<path d="M-20 560 C 300 610, 600 570, 700 400 S 820 40, 1240 50" fill="none" stroke="#C5AE8C" stroke-width="1.2"/></svg>' +
      '<div class="hero__grid' + (conFoto ? "" : " hero__grid--sin-foto") + '">' +
        (conFoto ? '<div class="hero__visual hero__visual--' + forma + ' reveal">' +
          '<span class="hero__circulo" aria-hidden="true"' + (COLORES.indexOf(marca.colorPortada) > -1 ? ' style="--color-portada: var(--' + marca.colorPortada + ')"' : "") + "></span>" +
          hoja("hero__hojas--atras") +
          '<div class="hero__foto">' + img(marca.fotoPrincipal || marca.fotoPerfil, marca.textoAlternativoPortada || ("Foto de " + (marca.nombre || "")), 'loading="eager" fetchpriority="high"') + "</div>" +
          hoja("hero__hojas--frente") +
          (hayUltima
            ? '<a class="hero__chip hero__chip--nuevo" href="#ultima">' +
                '<span class="hero__chip-img">' + img(up.imagen, "") + "</span>" +
                '<span class="hero__chip-txt"><small><i class="punto"></i>Nuevo</small><span>' + esc(up.titulo) + "</span></span>" +
              "</a>"
            : "") +
          (destacada
            ? '<a class="hero__chip hero__chip--red" ' + attrsEnlace(destacada.enlace) + ">" +
                '<span class="hero__chip-icono">' + icono(destacada.red) + "</span>" +
                '<span class="hero__chip-txt"><span>' + esc(destacada.nombre || NOMBRES_RED[destacada.red] || "Sígueme") + "</span><small>" + esc(destacada.usuario || "Sígueme") + "</small></span>" +
              "</a>"
            : "") +
        "</div>" : "") +
        '<div class="hero__texto">' +
          '<h1 class="hero__nombre reveal" aria-label="' + esc(marca.nombre) + '">' + nombreHTML() + "</h1>" +
          (marca.frase ? '<p class="hero__frase reveal">' + esc(marca.frase) + "</p>" : "") +
          (temas.length ? '<p class="hero__temas reveal">' + temas.map(function (t) { return esc(t) + "."; }).join(" ") + "</p>" : "") +
          (marca.descripcion ? '<p class="hero__desc reveal">' + esc(marca.descripcion) + "</p>" : "") +
          '<div class="hero__acciones reveal">' +
            (boton.texto ? '<a class="hero__boton" ' + attrsEnlace(boton.enlace || "#ultima") + ">" + esc(boton.texto) + '<span class="hero__boton-flecha">' + icono("derecha") + "</span></a>" : "") +
            (redes.length ? '<nav class="hero__redes" aria-label="Redes sociales">' + iconosRedes("btn-icono") + "</nav>" : "") +
          "</div>" +
        "</div>" +
      "</div>";
    document.getElementById("inicio").innerHTML = html;
  })();

  /* =================================================================
     ÚLTIMA PUBLICACIÓN
     ================================================================= */
  var numero = 0;
  function cabecera(titulo, id) {
    numero++;
    return '<header class="seccion__cab reveal"><span class="seccion__num">' + String(numero).padStart(2, "0") +
      '</span><h2 class="seccion__titulo" id="t-' + id + '">' + esc(titulo) + "</h2></header>";
  }
  function mostrar(id, html) {
    var el = document.getElementById(id);
    el.innerHTML = html;
    el.hidden = false;
    el.setAttribute("aria-labelledby", "t-" + id);
  }

  /* Fila de "Publicaciones anteriores" (debajo de la última publicación) */
  function recientesHTML() {
    var lista = visibles(C.recientes);
    if (!lista.length) return "";
    return '<div class="recientes reveal">' +
      '<h3 class="recientes__titulo">' + esc((C.titulos && C.titulos.recientes) || "Publicaciones anteriores") + "</h3>" +
      '<div class="recientes__fila">' +
      lista.map(function (p) {
        var plat = String(p.plataforma || "web").toLowerCase();
        var f = leerFecha(p.fecha);
        var corta = f ? f.toLocaleDateString("es", { day: "numeric", month: "short" }).replace(".", "") : "";
        var otras = visibles(p.tambienEn);
        return '<article class="reciente">' +
          '<a class="reciente__media" ' + attrsEnlace(p.enlace) + ' aria-label="' + esc("Ver en " + (NOMBRES_RED[plat] || plat) + ": " + p.titulo) + '">' +
            img(p.imagen, "") +
            (corta ? '<time class="reciente__fecha" datetime="' + esc(p.fecha) + '">' + esc(corta) + "</time>" : "") +
          "</a>" +
          '<p class="reciente__txt">' + esc(p.titulo) + "</p>" +
          '<div class="reciente__redes">' +
            [{ plataforma: plat, enlace: p.enlace }].concat(otras).map(function (o) {
              var q = String(o.plataforma || "web").toLowerCase();
              return '<a ' + attrsEnlace(o.enlace) + ' aria-label="' + esc((NOMBRES_RED[q] || q) + ": " + p.titulo) + '">' + icono(q) + "</a>";
            }).join("") +
          "</div>" +
        "</article>";
      }).join("") +
      "</div></div>";
  }

  var up = C.ultimaPublicacion || {};
  if (sec.ultimaPublicacion !== false && up.titulo) {
    var fecha = leerFecha(up.fecha);
    var plat = String(up.plataforma || "web").toLowerCase();
    var selloFecha = "", metaFecha = "";
    if (fecha) {
      var dia = fecha.getDate();
      var mes = fecha.toLocaleDateString("es", { month: "short" }).replace(".", "");
      var larga = fecha.toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
      var rel = haceCuanto(fecha);
      selloFecha =
        '<time class="destacada__fecha" datetime="' + esc(up.fecha) + '">' +
          '<span class="destacada__dia">' + dia + "</span>" +
          '<span class="destacada__mes">' + esc(mes) + " " + fecha.getFullYear() + "</span>" +
        "</time>";
      metaFecha =
        '<p class="destacada__meta">' + icono("calendario") + "<span>" + esc(larga) + (rel ? " · " + esc(rel) : "") + "</span></p>";
    }
    mostrar("ultima",
      cabecera((C.titulos && C.titulos.ultimaPublicacion) || "Lo más reciente", "ultima") +
      '<article class="destacada reveal">' +
        '<a class="destacada__media" ' + attrsEnlace(up.enlace) + ' aria-label="' + esc((up.textoBoton || "Ver publicación") + ": " + up.titulo) + '">' +
          img(up.imagen, up.titulo, up.posicionImagen ? 'style="object-position:' + esc(up.posicionImagen) + '"' : "") +
          '<span class="destacada__plataforma">' + icono(plat) + esc(NOMBRES_RED[plat] || plat) + "</span>" +
          (up.esVideo ? '<span class="destacada__play">' + I.play + "</span>" : "") +
        "</a>" +
        '<div class="destacada__cuerpo">' +
          '<div class="destacada__top"><span class="etiqueta"><i class="punto"></i>Última publicación</span>' + selloFecha + "</div>" +
          '<h3 class="destacada__titulo">' + esc(up.titulo) + "</h3>" +
          (up.descripcion ? '<p class="destacada__desc">' + esc(up.descripcion) + "</p>" : "") +
          metaFecha +
          '<a class="boton boton--ocre" ' + attrsEnlace(up.enlace) + ">" + esc(up.textoBoton || "Ver publicación") + icono("flecha") + "</a>" +
          (visibles(up.tambienEn).length
            ? '<div class="destacada__otras"><span>También en</span>' +
                visibles(up.tambienEn).map(function (o) {
                  var p = String(o.plataforma || "web").toLowerCase();
                  return '<a class="destacada__otra" ' + attrsEnlace(o.enlace) + ">" + icono(p) + esc(NOMBRES_RED[p] || p) + "</a>";
                }).join("") +
              "</div>"
            : "") +
        "</div>" +
      "</article>" +
      recientesHTML());
  }

  /* =================================================================
     REDES SOCIALES
     ================================================================= */
  if (sec.redes !== false && redes.length) {
    mostrar("redes",
      cabecera((C.titulos && C.titulos.redes) || "Encuéntranos en", "redes") +
      '<div class="redes">' +
      redes.map(function (r, i) {
        var color = COLORES.indexOf(r.color) > -1 ? r.color : COLORES[i % COLORES.length];
        var nombre = r.nombre || NOMBRES_RED[r.red] || "Enlace";
        return '<a class="red red--' + color + (r.destacada ? " red--destacada" : " red--normal") + ' reveal" ' + attrsEnlace(r.enlace) +
          ' style="--retraso:' + (i * 60) + 'ms">' +
          '<span class="red__icono">' + icono(r.red) + "</span>" +
          '<span class="red__txt"><strong>' + esc(nombre) + "</strong>" +
            (r.usuario ? "<span>" + esc(r.usuario) + "</span>" : "") +
            (r.descripcion ? "<em>" + esc(r.descripcion) + "</em>" : "") +
          "</span>" +
          '<span class="red__ir" aria-hidden="true">' + icono("flecha") + "</span>" +
        "</a>";
      }).join("") +
      "</div>");
  }

  /* Completa la última fila de tarjetas para que la cuadrícula no tenga huecos,
     sin importar cuántas redes haya (2 columnas en celular, 3 en pantallas grandes). */
  (function rellenarFilas() {
    var normales = document.querySelectorAll("#redes .red--normal");
    var n = normales.length;
    if (!n) return;
    if (n % 2 === 1) normales[n - 1].classList.add("red--fin-m");
    if (n % 3 === 1) normales[n - 1].classList.add("red--fin-d3");
    if (n % 3 === 2) { normales[n - 1].classList.add("red--fin-d2"); normales[n - 2].classList.add("red--fin-d2"); }
  })();

  /* =================================================================
     EXPLORA
     ================================================================= */
  var items = visibles(C.explora);
  if (sec.explora !== false && items.length) {
    mostrar("explora",
      cabecera((C.titulos && C.titulos.explora) || "Explora nuestro contenido", "explora") +
      '<div class="explora">' +
      items.map(function (it, i) {
        var t = ["grande", "ancha", "alta", "normal"].indexOf(it.tamano) > -1 ? it.tamano : "normal";
        return '<a class="tarjeta tarjeta--' + t + ' reveal" ' + attrsEnlace(it.enlace) + ' style="--retraso:' + (i * 70) + 'ms">' +
          img(it.imagen, "") +
          '<span class="tarjeta__info"><strong>' + esc(it.titulo) + "</strong>" +
            (it.descripcion ? "<span>" + esc(it.descripcion) + "</span>" : "") +
          "</span>" +
          '<span class="tarjeta__ir" aria-hidden="true">' + icono("flecha") + "</span>" +
        "</a>";
      }).join("") +
      "</div>");
  }

  /* =================================================================
     CONTACTO
     ================================================================= */
  var ct = C.contacto || {};
  var wa = ct.whatsapp || {};
  var co = ct.correo || {};
  var numWa = String(wa.numero || "").replace(/\D/g, "");
  var hayWa = wa.visible !== false && numWa;
  var hayCo = co.visible !== false && co.direccion;
  if (sec.contacto !== false && (hayWa || hayCo)) {
    var urlWa = "https://wa.me/" + numWa + (wa.mensaje ? "?text=" + encodeURIComponent(wa.mensaje) : "");
    mostrar("contacto",
      '<div class="contacto reveal">' +
        '<div class="contacto__texto">' +
          '<h2 class="contacto__titulo" id="t-contacto">' + esc(ct.titulo || "Hablemos") + "</h2>" +
          (ct.invitacion ? "<p>" + esc(ct.invitacion) + "</p>" : "") +
        "</div>" +
        '<div class="contacto__acciones">' +
          (hayWa ? '<a class="boton boton--claro" href="' + esc(urlWa) + '" target="_blank" rel="noopener">' + icono("whatsapp") + "Escribir por WhatsApp</a>" : "") +
          (hayCo
            ? '<div class="correo">' +
                '<a class="correo__link" href="mailto:' + esc(co.direccion) + '">' + icono("correo") + "<span>" + esc(co.direccion) + "</span></a>" +
                '<button class="correo__copiar" type="button" data-copiar="' + esc(co.direccion) + '" aria-label="Copiar correo">' + icono("copiar") + "</button>" +
              "</div>"
            : "") +
        "</div>" +
      "</div>");
  }

  /* =================================================================
     PIE DE PÁGINA
     ================================================================= */
  var pie = C.pie || {};
  document.getElementById("pie").innerHTML =
    '<div class="pie__in">' +
      logoHTML("pie__logo") +
      '<p class="pie__marca">' + esc(marca.nombre) + "</p>" +
      (pie.frase ? '<p class="pie__frase">' + esc(pie.frase) + "</p>" : "") +
      (redes.length ? '<nav class="pie__redes" aria-label="Redes sociales">' + iconosRedes("btn-icono btn-icono--pie") + "</nav>" : "") +
      '<div class="pie__base"><span>© ' + new Date().getFullYear() + " " + esc(marca.nombre) + ". " + esc(pie.derechos || "Todos los derechos reservados.") + "</span>" +
      '<a href="#inicio" class="pie__arriba">Volver arriba ' + icono("flechaArriba") + "</a></div>" +
    "</div>";

  /* =================================================================
     MENÚ (solo con las secciones visibles)
     ================================================================= */
  // Orden de las secciones según config.js
  var IDS = { redes: "redes", ultimaPublicacion: "ultima", explora: "explora", contacto: "contacto" };
  var ETIQUETAS = { redes: "Redes", ultima: "Nuevo", explora: "Explora", contacto: "Contacto" };
  var main = document.getElementById("contenido");
  var orden = (Array.isArray(C.orden) ? C.orden : []).map(function (k) { return IDS[k]; }).filter(Boolean);
  ["redes", "ultima", "explora", "contacto"].forEach(function (id) { if (orden.indexOf(id) < 0) orden.push(id); });
  orden.forEach(function (id) { main.appendChild(document.getElementById(id)); });
  // Numeración 01, 02, 03… según el orden final
  document.querySelectorAll(".seccion:not([hidden]) .seccion__num").forEach(function (el, i) {
    el.textContent = String(i + 1).padStart(2, "0");
  });

  var enlacesMenu = orden
    .filter(function (id) { return !document.getElementById(id).hidden; })
    .map(function (id) { return [id, ETIQUETAS[id]]; });

  document.getElementById("nav").innerHTML =
    '<nav class="nav__pill">' +
      '<a class="nav__inicio" href="#inicio" aria-label="Inicio">' + icono("inicio") + "</a>" +
      enlacesMenu.map(function (e) { return '<a class="nav__link" href="#' + e[0] + '" data-sec="' + e[0] + '">' + e[1] + "</a>"; }).join("") +
    "</nav>";

  /* =================================================================
     INTERACCIONES
     ================================================================= */
  // Copiar correo
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-copiar]");
    if (!b) return;
    var txt = b.getAttribute("data-copiar");
    var ok = function () {
      b.innerHTML = icono("check"); b.classList.add("copiado"); b.setAttribute("aria-label", "Correo copiado");
      setTimeout(function () { b.innerHTML = icono("copiar"); b.classList.remove("copiado"); b.setAttribute("aria-label", "Copiar correo"); }, 1800);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(txt).then(ok, function () { copiarRespaldo(txt) && ok(); });
    } else if (copiarRespaldo(txt)) { ok(); }
  });
  function copiarRespaldo(t) {
    var a = document.createElement("textarea");
    a.value = t; a.setAttribute("readonly", ""); a.style.position = "fixed"; a.style.opacity = "0";
    document.body.appendChild(a); a.select();
    var r = false; try { r = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(a); return r;
  }

  // Animaciones al desplazarse
  var reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");
  if (!reducir && "IntersectionObserver" in window) {
    document.documentElement.classList.add("animar");
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  // Menú: resaltar la sección actual y compactar al bajar
  var nav = document.getElementById("nav");
  var links = nav.querySelectorAll(".nav__link");
  function actualizarNav() {
    nav.classList.toggle("nav--scroll", window.scrollY > 40);
    var actual = "";
    enlacesMenu.forEach(function (e) {
      var el = document.getElementById(e[0]);
      if (el.getBoundingClientRect().top < window.innerHeight * 0.4) actual = e[0];
    });
    links.forEach(function (l) { l.classList.toggle("activo", l.getAttribute("data-sec") === actual); });
  }
  window.addEventListener("scroll", actualizarNav, { passive: true });
  actualizarNav();
})();
