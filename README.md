# Aventureros Tierra Dulce — sitio estático

Club de motos de Milagro, Guayas, Ecuador. Fundado en 2016.
Sitio 100% estático: solo HTML, CSS y JavaScript. Sin backend, sin base
de datos, sin login, sin formularios, sin cookies, sin rastreadores.

## Cómo usar

- **Verlo localmente:** abre `index.html` en el navegador (doble clic).
  El mapa de Ecuador va incrustado dentro del HTML (no usa `fetch`), así
  que se ve siempre, incluso abriendo el archivo directamente.
- **Publicar:** arrastra esta carpeta completa a Netlify, o súbela a
  GitHub Pages o Vercel. Los archivos `_headers`, `netlify.toml` y
  `vercel.json` ya incluyen la configuración de seguridad y HTTPS.

## Editar el contenido

Todo el texto vive en **`data.js`**. Abre ese archivo y edita lo que
necesites: no hay que tocar el HTML ni el CSS.

- Si un dato aún no lo tienes, deja `[COMPLETAR]`: la página lo muestra
  resaltado en azul. Nada se inventa.
- **Presidencia:** Kenny Carbo (anterior) y Rommel Jiménez (actual).
  No hay fechas ni tarjetas de repuesto: solo el pasado y el actual.
- **Mapa:** va INLINE dentro de `index.html` (sección Milagro), con las
  24 provincias y el pin de Milagro; al presionarlo se expande y muestra
  el panel «Aquí rodamos». También hay una copia en
  `assets/mapa-ecuador.svg` por si quieres editarlo aparte.
- **Logo:** `assets/logo-claro.png` es el logo oficial en versión clara
  (crema y azul) para el fondo oscuro; gira en 3D muy lento en el hero
  y es el que se ve siempre, con o sin WebGL. Los favicones llevan base
  oscura con esquinas redondeadas.

## Diseño

- Tema oscuro tipo club de motos: asfalto #0D0E11, paneles #141820,
  acentos en azul (el azul del logo), líneas de velocidad diagonales en
  el hero, cinta corriendo con el lema y franja tipo carretera antes
  del lema final.
- El mapa de Ecuador es interactivo: Guayas resaltado, pin en Milagro
  con halo, clic/tap/teclado para expandir.
- Sin imágenes de relleno: solo el logo oficial y el mapa SVG.

## Mapa del sitio

```
index.html        Página única del club (mapa de Ecuador incluido)
404.html          Página de error con "Volver al inicio"
data.js           TODO el contenido editable
src/style.css     Estilos (fuente editable)
src/style.min.css Estilos minificados (los que carga la página)
src/app.js        Lógica (logo 3D, cinta, mapa, data.js)
src/app.min.js    Lógica minificada (la que carga la página)
vendor/three.min.js  Three.js (local, no CDN)
assets/           logo-claro.png, favicones oscuros, og-image, mapa
fonts/            Playfair Display + Archivo (locales)
_headers          Cabeceras de seguridad (Netlify)
netlify.toml      Redirección HTTPS (Netlify)
vercel.json       Cabeceras de seguridad (Vercel)
robots.txt        Rastreadores
sitemap.xml       Mapa del sitio
```

## Notas

- Los enlaces a TikTok y Facebook viven solo como destino de los
  botones de icono; nunca se muestran como texto.
- Al cambiar el dominio final, actualiza `urlSitio` en `data.js`,
  la URL del sitemap y el redirect de `netlify.toml`.
- Las fotos de rodadas/rutas se agregan después: la sección no existe
  todavía a propósito (petición del club).
