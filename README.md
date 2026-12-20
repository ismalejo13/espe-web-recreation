# ESPE Web Recreation

Dos recreaciones de la portada de la [Universidad de las Fuerzas Armadas ESPE](https://www.espe.edu.ec/) con la identidad visual institucional (`#00723D`, `#2DAD63`, tipografía `Helvetica / sans-serif`, contenedor `1170px`):

## Estructura del proyecto

- **`version-completa/`** (`index.html`, `styles.css`, `app.js`): Recreación interactiva con HTML, CSS y JavaScript puro. Incluye slider Hero, selector de idioma ES/EN, buscador de oferta académica, modal de video de YouTube, carrusel de Alumni, filtros de eventos en vivo, grilla 3D en `<canvas>`, barra de accesibilidad (*Readabler*), chatbot simulado (*Asistente ESPE*) y banner de cookies (*Complianz*).
- **`version-solo-html-css/`** (`index.html`, `styles.css`): Recreación visual equivalente construida **estrictamente sin JavaScript** (0 archivos `.js`, 0 `<script>`, 0 manejadores `on*=`). Utiliza radio inputs (`:checked`), `:hover`/`:focus-within`, `<details>/<summary>`, `@keyframes` y perspectiva 3D en CSS.

## Cómo abrirlas localmente

No requieren servidor ni dependencias. Abre cualquiera de estos archivos directamente en tu navegador:

- `version-completa/index.html`
- `version-solo-html-css/index.html`
