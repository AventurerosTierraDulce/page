/* ============================================================
   AVENTUREROS TIERRA DULCE — LÓGICA DE LA PÁGINA (v3 OSCURO)
   Sin frameworks. Sin innerHTML con datos externos: todo el
   contenido viene de data.js (local, de tu propiedad).
   Logo 3D (Three.js local) girando muy lento, SIEMPRE visible
   (img de respaldo + canvas solo cuando la textura carga).
   Mapa de Ecuador ya viene INLINE en el HTML: aquí solo se le
   añade la interacción del pin de Milagro.
   ============================================================ */
(function () {
  "use strict";

  var REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var D = window.CLUB_DATA || {};

  /* ---------- 1. HTTPS forzado ---------- */
  (function forzarHTTPS() {
    var h = window.location;
    if (h.protocol === "http:" &&
        h.hostname !== "localhost" && h.hostname !== "127.0.0.1" &&
        h.hostname.indexOf("192.168.") !== 0 && h.protocol !== "file:") {
      h.replace(h.href.replace("http://", "https://"));
    }
  })();

  /* ---------- 2. Utilidades seguras (sin innerHTML) ---------- */
  var SVG_NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent) {
    var n = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (k === "class") n.className = attrs[k];
        else if (k === "text") n.textContent = attrs[k];
        else n.setAttribute(k, attrs[k]);
      }
    }
    if (parent) parent.appendChild(n);
    return n;
  }
  function svgEl(tag, attrs) {
    var n = document.createElementNS(SVG_NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  var PENDIENTE = /\[?COMPLETAR\]?/i;
  function esPendiente(t) { return typeof t === "string" && PENDIENTE.test(t); }
  function marcar(nodo, texto) {
    nodo.textContent = texto;
    if (esPendiente(texto)) nodo.setAttribute("data-pendiente", "true");
    return nodo;
  }
  function iniciales(nombre) {
    var limpio = String(nombre).replace(/\[?COMPLETAR\]?\??/gi, "").trim();
    if (!limpio) return "· ·";
    var partes = limpio.split(/\s+/);
    return ((partes[0][0] || "") + (partes.length > 1 ? " " + partes[partes.length - 1][0] : "")).toUpperCase();
  }

  /* ---------- 3. Iconos sociales (SVG oficiales, solo icono) ---------- */
  var TIKTOK_PATH = "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z";
  var FACEBOOK_PATH = "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z";

  function crearBotonSocial(red, path) {
    var a = el("a", {
      class: "sociales__btn",
      href: red.url,
      target: "_blank",
      rel: "noopener noreferrer external",
      "aria-label": red.ariaLabel,
      title: red.ariaLabel
    });
    var svg = svgEl("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" });
    svg.appendChild(svgEl("path", { d: path }));
    a.appendChild(svg);
    return a;
  }
  function tiktokBtn() {
    return D.redes && D.redes.tiktok ? crearBotonSocial(D.redes.tiktok, TIKTOK_PATH) : document.createComment("sin tiktok");
  }
  function facebookBtn() {
    return D.redes && D.redes.facebook ? crearBotonSocial(D.redes.facebook, FACEBOOK_PATH) : document.createComment("sin facebook");
  }

  /* ---------- 4. Logo 3D: SIEMPRE visible ----------
     La <img> de respaldo está en el HTML desde el inicio; el canvas
     3D se superpone solo cuando la textura del logo cargó de verdad. */
  function montarLogo3D(contenedor, logoURL) {
    if (REDUCED_MOTION || typeof window.THREE === "undefined") return false;

    var escena = new THREE.Scene();
    var cam = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    cam.position.set(0, 0, 6.4);

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch (e) { return false; }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    var material = new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide });
    var mesh = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 3.3), material);
    escena.add(mesh);

    var listo = false;
    var raf = 0;
    new THREE.TextureLoader().load(
      logoURL,
      function (t) {
        // solo ahora montamos el canvas: la imagen existe de verdad
        material.map = t;
        material.needsUpdate = true;
        listo = true;
        contenedor.appendChild(renderer.domElement);
        ajustar();
        raf = requestAnimationFrame(cuadro);
      },
      undefined,
      function () { /* error: quedamos solo con la <img> */ }
    );

    function ajustar() {
      var w = contenedor.clientWidth, h = contenedor.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    }
    window.addEventListener("resize", ajustar, { passive: true });

    // giro base muy lento: 1 vuelta cada ~36 s + seguimiento suave al cursor
    var objetivo = { x: 0.38, y: 0.2 }, actual = { x: 0, y: 0 };
    contenedor.addEventListener("pointermove", function (ev) {
      var r = contenedor.getBoundingClientRect();
      objetivo.y = ((ev.clientX - r.left) / r.width - 0.5) * 1.4;
      objetivo.x = ((ev.clientY - r.top) / r.height - 0.5) * 0.8;
    });
    contenedor.addEventListener("pointerleave", function () { objetivo.x = 0.38; objetivo.y = 0.2; });

    function cuadro(t) {
      raf = requestAnimationFrame(cuadro);
      var lento = (t / 36000) * Math.PI * 2;   // 1 vuelta / 36 s
      actual.y += (objetivo.y - actual.y) * 0.04;
      actual.x += (objetivo.x - actual.x) * 0.04;
      mesh.rotation.y = lento + actual.y;
      mesh.rotation.x = actual.x;
      renderer.render(escena, cam);
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (listo) raf = requestAnimationFrame(cuadro);
    });
    return true;
  }

  /* ---------- 5. HERO ---------- */
  function montarHero() {
    var h = D.hero || {};
    var logoBox = document.getElementById("hero-logo");
    if (logoBox && h.logo) {
      // la <img> clara SIEMPRE presente (respaldo infalible)
      el("img", {
        src: h.logo,
        alt: "Logo del club Aventureros Tierra Dulce girando lentamente",
        class: "hero__logo-fallback"
      }, logoBox);
      // el 3D encima solo si Three.js + textura funcionan
      montarLogo3D(logoBox, h.logo);
    }
    var t = document.querySelector(".hero h1"); if (t && h.titulo) t.textContent = h.titulo;
    var s = document.querySelector(".hero__sub"); if (s && h.subtitulo) s.textContent = h.subtitulo;
    var f = document.querySelector(".hero__frase"); if (f && h.frase) f.textContent = h.frase;

    var socialesHero = document.getElementById("sociales-hero");
    if (socialesHero) {
      socialesHero.appendChild(tiktokBtn());
      socialesHero.appendChild(facebookBtn());
    }
  }

  /* ---------- 6. Cinta (marquee) ---------- */
  function montarCinta() {
    var c = D.cinta || {};
    var pista = document.querySelector(".cinta__pista");
    if (!pista || !c.texto) return;
    // 6 repeticiones para el bucle continuo (-50% en CSS)
    for (var i = 0; i < 6; i++) {
      el("span", { class: "cinta__item", text: c.texto }, pista);
    }
  }

  /* ---------- 7. Milagro (texto + datos) ---------- */
  function montarMilagro() {
    var m = D.milagro || {};
    var caja = document.querySelector(".milagro__texto");
    if (caja && m.parrafos) {
      m.parrafos.forEach(function (p) {
        var n = el("p");
        marcar(n, p);
        caja.appendChild(n);
      });
    }
    var dl = document.getElementById("milagro-datos");
    if (dl && m.datos) {
      m.datos.forEach(function (d) {
        var row = el("div", { class: "milagro__dato" }, dl);
        el("dt", { text: d.etiqueta }, row);
        var dd = el("dd", { text: d.valor }, row);
        if (esPendiente(d.valor)) dd.setAttribute("data-pendiente", "true");
      });
    }
    var e = document.querySelector(".milagro .etiqueta"); if (e && m.etiqueta) e.textContent = m.etiqueta;
    var t = document.querySelector(".milagro h2"); if (t && m.titulo) t.textContent = m.titulo;
  }

  /* ---------- 8. Mapa interactivo (el SVG ya está INLINE en el HTML) ---------- */
  function montarMapa() {
    var M = D.mapa || {};
    var raiz = document.getElementById("mapa");
    if (!raiz) return;
    var caja = document.getElementById("mapa-caja");
    var panel = document.getElementById("mapa-panel");
    var ayu = document.querySelector(".mapa__ayuda");

    var svg = caja.querySelector("svg");
    if (!svg) return; // el mapa viene inline: si no está, no hay nada que hacer

    var pin = svg.querySelector(".pin-milagro");

    function alternar(expandido) {
      raiz.classList.toggle("mapa--expandida", expandido);
      caja.setAttribute("aria-expanded", expandido ? "true" : "false");
      if (panel) panel.classList.toggle("visible", expandido);
    }

    if (pin) {
      pin.addEventListener("click", function (ev) {
        ev.stopPropagation();
        alternar(caja.getAttribute("aria-expanded") !== "true");
      });
      pin.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          alternar(caja.getAttribute("aria-expanded") !== "true");
        }
      });
    }
    // clic fuera del pin: contraer
    document.addEventListener("click", function (ev) {
      if (caja.getAttribute("aria-expanded") === "true" && !pin.contains(ev.target)) {
        alternar(false);
      }
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && caja.getAttribute("aria-expanded") === "true") alternar(false);
    });

    if (panel) {
      var h3 = panel.querySelector("h3");
      var p = panel.querySelector("p");
      if (h3 && M.tituloExpandido) marcar(h3, M.tituloExpandido);
      if (p && M.textoExpandido) marcar(p, M.textoExpandido);
    }
    if (ayu && M.instruccion) ayu.textContent = M.instruccion;
  }

  /* ---------- 9. Presidencia: pasado y actual ---------- */
  function montarPresidentes() {
    var p = D.presidentes || {};
    var grid = document.getElementById("presidentes-grid");
    if (!grid || !p.historial) return;
    var e = document.querySelector(".presidencia .etiqueta"); if (e && p.etiqueta) e.textContent = p.etiqueta;
    var t = document.querySelector(".presidencia h2"); if (t && p.titulo) t.textContent = p.titulo;

    p.historial.forEach(function (pres) {
      var esActual = String(pres.cargo).indexOf("Actual") > -1;
      var card = el("article", {
        class: "presidente" + (esActual ? " presidente--actual" : "")
      }, grid);

      var ini = el("div", { class: "presidente__inicial", "aria-hidden": "true" }, card);
      ini.textContent = iniciales(pres.nombre);

      var nom = el("h3", { class: "presidente__nombre" }, card);
      marcar(nom, pres.nombre || "[COMPLETAR]");

      var cargo = el("span", { class: "presidente__cargo" }, card);
      marcar(cargo, pres.cargo || "Presidente");
    });
  }

  /* ---------- 10. El Club Hoy ---------- */
  function montarClubHoy() {
    var c = D.clubHoy || {};
    var e = document.querySelector(".clubhoy .etiqueta"); if (e && c.etiqueta) e.textContent = c.etiqueta;
    var t = document.querySelector(".clubhoy h2"); if (t && c.titulo) t.textContent = c.titulo;
    var intro = document.querySelector(".clubhoy__intro"); if (intro && c.intro) intro.textContent = c.intro;

    var grid = document.getElementById("clubhoy-grid");
    if (grid && c.columnas) {
      c.columnas.forEach(function (col, i) {
        var p = el("div", { class: "pilar" }, grid);
        el("p", { class: "pilar__num", text: ("0" + (i + 1)).slice(-2) }, p);
        var h = el("h3", {}, p);
        marcar(h, col.titulo || "[COMPLETAR]");
        var tx = el("p", {}, p);
        marcar(tx, col.texto || "[COMPLETAR]");
      });
    }
    var lema = document.querySelector(".lema-final h3");
    if (lema && c.lemaFinal) lema.textContent = c.lemaFinal;
  }

  /* ---------- 11. Footer ---------- */
  function montarFooter() {
    var f = D.footer || {};
    var cp = document.querySelector(".footer__copy");
    if (cp && f.lineaCopyright) cp.textContent = f.lineaCopyright;
    var sociales = document.getElementById("sociales-footer");
    if (sociales) {
      sociales.appendChild(tiktokBtn());
      sociales.appendChild(facebookBtn());
    }
  }

  /* ---------- Arranque ---------- */
  function init() {
    montarHero();
    montarCinta();
    montarMilagro();
    montarMapa();
    montarPresidentes();
    montarClubHoy();
    montarFooter();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
