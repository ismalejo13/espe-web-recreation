# Comparativa Técnica y Visual: `version-completa` vs. `version-solo-html-css`

Informe técnico basado en la inspección directa del código fuente de ambas versiones del proyecto **`espe-web-recreation`**, ubicadas en `C:\Users\ialej\.gemini\antigravity\scratch\espe-web-recreation\`.

---

## 1. Resumen ejecutivo y tabla comparativa rápida

El proyecto contiene dos implementaciones paralelas de la página de inicio de la **Universidad de las Fuerzas Armadas ESPE** (`https://www.espe.edu.ec/`):

- **`version-completa/`**: Recreación **1:1** del portal en vivo utilizando HTML5 semántico, CSS3 y JavaScript vanilla (`app.js`). Reproduce la composición exacta de cada sección, activos multimedia reales (incluido video MP4 en el hero, logos PNG `@2x`, rueda ODS y banderas), carrusel en modo centro, filtros dinámicos en cliente, cambio de idioma ES/EN funcional, modales, panel de accesibilidad interactivo y chatbot simulado.
- **`version-solo-html-css/`**: Recreación **100% HTML5 + CSS3 sin una sola línea de JavaScript**. Sustituye el estado y la interactividad por mecanismos nativos del navegador (`:checked`, `<details>/<summary>`, `:hover` / `:focus-within`, `@keyframes` y CSS 3D `perspective`/`rotateX`), logrando una reducción de **46 912 bytes (−29,5%)** y **850 líneas (−18,7%)** en el total del proyecto, a costa de fidelidad visual 1:1 y lógica dinámica en cliente.

### Tabla comparativa rápida

| Criterio | `version-completa/` | `version-solo-html-css/` |
| --- | --- | --- |
| **Archivos totales** | **3** (`index.html`, `styles.css`, `app.js`) | **2** (`index.html`, `styles.css`) |
| **`index.html`** | 1 068 líneas · **65 625 bytes** | 1 122 líneas · **59 386 bytes** |
| **`styles.css`** | 2 550 líneas · **50 458 bytes** | 2 565 líneas · **52 629 bytes** |
| **`app.js`** | 919 líneas · **42 844 bytes** | No existe (0 líneas · **0 bytes**) |
| **Total del proyecto** | **4 537 líneas · 158 927 bytes** | **3 687 líneas · 112 015 bytes** |
| **Dependencias JS** | JavaScript vanilla local (`app.js`, sin librerías externas) | **Ninguna** (cero `<script>`, cero event handlers inline) |
| **Fidelidad visual 1:1 vs. `espe.edu.ec`** | **Alta (1:1)**: carrusel modo centro con video MP4, collage de 7 polígonos `clip-path`, 4 tarjetas Alumni inclinadas, 13 logos PNG `@2x`, rueda ODS, banderas ES/EN, franja de 135 px y píldora flotante de quejas | **Interpretativa / adaptada**: radio slider full-width solo con imágenes, collage 3×2 con `skewX(-8deg)`, 3 tarjetas Alumni rectas, 12 badges tipográficos, selector textual `ES / EN`, franja de métricas en tarjetas glassmorphism y sin píldora flotante de quejas |
| **Interactividad** | **Completa en cliente**: búsqueda y filtrado real de 19 programas y 4 eventos próximos, i18n ES/EN en vivo, modales, lightbox de YouTube, accesibilidad (`--font-scale` y clases `a11y-*`), chatbot con respuestas automáticas y formulario con feedback | **Nativa CSS/HTML**: menú móvil y búsqueda desplegable con checkbox hack, hero slider con radio buttons, filtro de eventos por categoría con radio buttons, popups/acordeones con `<details>/<summary>` y envío de formularios mediante `GET` hacia `espe.edu.ec` |
| **Rendimiento y carga** | Mayor peso de código (+46 912 B) + parseo/ejecución de JS + bucle `requestAnimationFrame` en `<canvas>` + descarga de video MP4 y 13 logos `@2x` | Menor peso (−29,5%), **cero costo de parseo/ejecución JS**, animaciones GPU con `@keyframes`/`transform`, sin video MP4 ni canvas 2D continuo |

---

## 2. Arquitectura y stack técnico

### `version-completa/` — HTML5 + CSS3 + JavaScript vanilla

- **Separación clásica de capas**:
  - `index.html` (1 068 líneas): estructura semántica completa, atributos `data-i18n` / `data-i18n-html`, `data-open-modal`, `data-news-index`, `data-count-target` y 5 modales ocultos con `hidden` (`#globalSearchModal`, `#videoModal`, `#tourModal`, `#detailModal`, `#complaintsModal`).
  - `styles.css` (2 550 líneas): diseño fiel a los tokens de la web en vivo (`--espe-green`, `backdrop-filter`, `clip-path: polygon(...)`, rotaciones escalonadas, reglas `body.a11y-*` para accesibilidad y `@media (prefers-reduced-motion: reduce)`).
  - `app.js` (919 líneas): encapsulado en una IIFE `"use strict"`. Contiene catálogos locales en memoria (`CAMPUS_SLIDES`, `CAREERS` con 19 programas, `RESEARCH_INFO`, `NEWS_ITEMS`, `FEATURED_EVENT`, `UPCOMING_EVENTS` y diccionario bilingüe `I18N` ES/EN), además de controladores para scroll, carruseles, filtros, modales, `<canvas>` 3D, `IntersectionObserver` para contadores, Readabler, Asistente ESPE y Complianz.
- **Activos y fallbacks**: referencia medios reales alojados en `https://www.espe.edu.ec/wp-content/uploads/...` e incluye handlers `onerror` inline en las banderas y logos para degradar a texto o SVG inline si fallara la carga remota.

### `version-solo-html-css/` — 100% HTML5 + CSS3 sin JavaScript

- **Arquitectura declarativa y sin scripts**:
  - `index.html` (1 122 líneas): carece de cualquier etiqueta `<script>` o atributo `on*`. Ubica **tres checkboxes de estado global** al inicio del `<body>` (`#nav-drawer-toggle`, `#search-panel-toggle`, `#cookie-panel-toggle`), **tres radio buttons** en el hero (`#slide-1`, `#slide-2`, `#slide-3`) y **seis radio buttons** en eventos (`#ev-all`, `#ev-congreso`, `#ev-convocatoria`, `#ev-encuentro`, `#ev-feria`, `#ev-seminario`).
  - `styles.css` (2 565 líneas): define variables CSS (`--color-primary: #00723D`, `--color-secondary: #2DAD63`, `--radius-*`, `--shadow-*`), toda la lógica visual de estados (`:checked ~ ...`, `:hover`, `:focus-within`), los efectos de perspectiva (`skewX`, `perspective`, `rotateX`), el marquee infinito (`@keyframes certMarquee`) y reglas `@media (prefers-reduced-motion: reduce)` que además despliegan los badges en wrap estático.
- **Flujo de formularios**: en lugar de interceptar eventos `submit` con JS, los formularios (`header-search-form`, `academic-search-card`, `events-filter-bar`) apuntan mediante `action="https://www.espe.edu.ec/..." method="get" target="_blank" rel="noopener noreferrer"`.

---

## 3. Comparativa sección por sección

### 3.1. Header + menú + selector ES/EN

| Aspecto | `version-completa/` | `version-solo-html-css/` |
| --- | --- | --- |
| **Estructura** | Dos niveles sticky (`#masthead`, 147 px: topbar verde de 51 px + nav frosted de 96 px). Añade clase `.is-scrolled` con JS cuando `scrollY > 40`. | Dos niveles sticky (`.site-header`: `.utility-bar` verde + `.main-nav-bar` translúcida con `backdrop-filter: blur(14px)`). |
| **Topbar** | Enlace-botón `ATENCIÓN, QUEJAS Y DENUNCIAS` (abre `#complaintsModal`), `ADMISIÓN`, `BIBLIOTECA`, `MI ESPE`, `ALUMNI`, `MEDIOS`, CTA `Postula Ahora`, 5 redes, **rueda ODS de 17 colores en SVG** y divisores verticales. | Enlaces `ADMISIÓN`, `BIBLIOTECA`, `MI ESPE`, `ALUMNI`, `MEDIOS`, CTA `Postula Ahora` y 5 redes. **No incluye** la rueda ODS ni el acceso a `Atención, quejas y denuncias`. |
| **Menú principal y dropdowns** | 7 ítems (`La Universidad`…`Contactos`). Los submenús `.dropdown-panel` despliegan las opciones del portal real. | 7 ítems con SVG chevron que rota `180deg` al hacer hover/focus. Los submenús `.dropdown-menu` funcionan 100% vía `.nav-item:hover` y `.nav-item:focus-within`. |
| **Buscador global** | Botón `#openGlobalSearch` que abre `#globalSearchModal` con filtrado en vivo sobre carreras, noticias y eventos. | `<label for="search-panel-toggle">` que muestra `.header-search-panel` bajo la barra de navegación usando `:checked` y envía la consulta `GET` a `espe.edu.ec`. |
| **Menú móvil** | `#mobileDrawer` offcanvas controlado por JS (`classList.toggle("is-open")`, cierre con `Escape` y backdrop). | `.mobile-drawer` controlado por `#nav-drawer-toggle:checked`, con acordeones internos nativos `<details>/<summary>`. |
| **Selector ES/EN** | **Funcional con banderas reales** (`Flag_of_Ecuador.svg.png` y `Flag_of_the_United_States.svg`). Traduce dinámicamente textos `[data-i18n]` y `[data-i18n-html]` usando el objeto `I18N` y actualiza `document.documentElement.lang`. | **Visual/estático textual** (`ES / EN`) dentro de `.lang-switch`, con ambos enlaces apuntando a `#top`. No cambia el idioma de la página. |

### 3.2. Hero (carrusel modo centro con video real vs. radio slider CSS)

- **`version-completa/`**:
  - Carrusel en **modo centro** (`.hero-slide` ocupa `width: 79%; left: 10.5%`), dejando ver lateralmente las diapositivas `.is-prev` y `.is-next` con `filter: brightness(0.86)` y áreas clicables `.hero-peek-hit`.
  - Slide 0 reproduce **video real MP4 en autoplay** (`Matriz-Banner.mp4`, `muted loop playsinline`) con imagen `poster` y fallback `<img>`.
  - Tarjeta de vidrio clara (`.hero-glass-card`, `rgba(242, 245, 243, 0.76)`) cuyo texto (`eyebrow`, `title`, `Explorar matriz/sede`) se actualiza dinámicamente desde `CAMPUS_SLIDES`.
  - **Autoplay cada 6 segundos** (respetando `prefers-reduced-motion`) y barra inferior de progreso segmentada (`.hero-progress-seg`).
  - El botón **«Tour virtual 360º»** abre `#tourModal` con la imagen y descripción del campus activo.
- **`version-solo-html-css/`**:
  - **Radio slider CSS de ancho completo** con tres `<input type="radio" name="hero-slide">` (`#slide-1`, `#slide-2`, `#slide-3`) y transiciones de `opacity`, `visibility` y `transform: scale(1)`.
  - **Sin video MP4**: utiliza imágenes estáticas dentro de `.hero-media-fallback` con gradientes verdes de respaldo.
  - Tarjeta glassmorphism oscura (`.hero-glass-card`, `rgba(7, 7, 7, 0.54)`) incrustada en cada slide.
  - **Sin autoplay**: el cambio de diapositiva es manual mediante `.hero-tab` (`<label for="slide-N">`), sin barra de progreso temporal.
  - El botón «Tour virtual 360º» enlaza externamente a `https://www.espe.edu.ec/`.

### 3.3. Buscador académico

- **`version-completa/`**:
  - Cuatro `<select>` (`Nivel` con Grado/Posgrado, `Tipo`, `Modalidad`, `Campus`) + botón `Buscar`.
  - **Filtrado instantáneo en cliente** sobre el catálogo `CAREERS` (19 programas) al cambiar cualquier selector o enviar el formulario.
  - Renderiza dinámicamente `#searchResultsPanel` con contador de coincidencias, tarjetas de carrera, botón **«Limpiar filtros»** y modal de detalle (`openDetailModal`) con duración, modalidad, campus y descripción.
  - Los enlaces de oferta académica y footer con `data-preset-nivel` / `data-preset-modalidad` preconfiguran y ejecutan la búsqueda.
- **`version-solo-html-css/`**:
  - Cuatro `<select>` con etiquetas `<label>` visibles (`Nivel` solo incluye `Grado`, más `Tipo`, `Modalidad` y `Campus`) + botón `Buscar`.
  - **Sin resultados dinámicos en la misma página**: el formulario envía los parámetros por `GET` a `https://www.espe.edu.ec/oferta-academica/` en una pestaña nueva.
  - Incluye etiquetas rápidas (`.quick-study-tags`: Ingeniería en Software, Mecatrónica, Medicina, Biotecnología, Tecnologías Geoespaciales) que anclan a `#oferta-academica`.

### 3.4. Investigación e Innovación

- **`version-completa/`**: 3 tarjetas (`.research-card`) con **fotografías reales** (`ESPE-EdificionInvestigacion.jpg`, `IMG_6273-scaled-e1776805657675.webp`, `lab-mec-sid9.jpg`). Los enlaces en cursiva (`data-research-id`) abren `#detailModal` con imagen ampliada y descripción extendida desde `RESEARCH_INFO`.
- **`version-solo-html-css/`**: 3 tarjetas minimalistas con **iconos SVG vectoriales** en recuadro verde suave y franja superior de degradado (`.research-card::before`). Los enlaces dirigen externamente a `https://investigacion.espe.edu.ec/`.

### 3.5. Oferta académica + collage inclinado + YouTube

- **Barra de categorías**:
  - `version-completa/`: fila horizontal de 6 enlaces transparentes con iconos SVG y divisores verticales; `Carreras de grado`, `Programas de posgrado` y `Formación dual` aplican filtros en vivo al buscador.
  - `version-solo-html-css/`: 6 píldoras redondeadas (`.offer-pill`) con navegación por ancla `#oferta-buscador`.
- **Collage inclinado**:
  - `version-completa/`: **2 filas asimétricas de 7 mosaicos** (3 arriba + 4 abajo) recortados exactamente con `clip-path: polygon(...)` (`.collage-tile--r1-1` a `.collage-tile--r2-4`) para reproducir los ángulos de la web en vivo.
  - `version-solo-html-css/`: **cuadrícula CSS 3×2 de 6 mosaicos** inclinados mediante `transform: skewX(-8deg)` en `.collage-cell` y contra-inclinados con `transform: skewX(8deg) scale(1.16)` en `.collage-cell img`.
- **Video de YouTube**:
  - `version-completa/`: botón SVG rojo de YouTube (`#openVideoModal`) sobre el tercer mosaico de la fila 1 que abre un **lightbox modal** (`#videoModal`) e inyecta el `<iframe>` `https://www.youtube.com/embed/mtgqapCyI-0?autoplay=1` (limpiando `src` al cerrar para detener el audio).
  - `version-solo-html-css/`: disparador central flotante `.collage-video-trigger` con efecto vidrio sobre todo el collage que enlaza directamente a `https://www.youtube.com/watch?v=mtgqapCyI-0` en nueva pestaña.

### 3.6. Historias de éxito Alumni ESPE

- **`version-completa/`**: **4 tarjetas** (Diego Méndez, Jessenia López, Viviana Cristina Párraga Villamar, Alejandro Olmedo Velarde) dispuestas con **rotación y desplazamiento vertical escalonado** (`.alumni-card--1` a `--4`: `-1.6deg`, `1.1deg`, `-1.2deg`, `1.4deg`), que se enderezan (`rotate(0deg) translateY(-8px) scale(1.015)`) al pasar el cursor.
- **`version-solo-html-css/`**: **3 tarjetas rectas** en cuadrícula de 3 columnas (Diego Méndez, Jessenia López, Alejandro Olmedo; omite a Viviana Cristina Párraga Villamar), con avatares circulares, citas en `<blockquote>`, insignia temática y elevación vertical simple en `:hover`.

### 3.7. Noticias

- **`version-completa/`**: 3 tarjetas (`.news-card`) interactivas (`tabindex="0"`, `role="button"`) con fecha `17 Dic 2026`, títulos y fotografías reales de diciembre 2026 (`cooperacion-espe-yachay`, `agenda_educativa_digital_2026_2030`, `simulacion_clinica_medicina`). Al hacer clic o presionar `Enter`/`Espacio` abren el lector `#detailModal`. El enlace `Ver todas las noticias +` (`#openAllNewsBtn`) abre un modal compilado con todas las noticias.
- **`version-solo-html-css/`**: 3 tarjetas estáticas con badge morado (`.badge-news`, `#6B21A8`), extracto visible, fechas marzo–abril 2026 y fotografías de archivo (`Estudiantes`, `Calendario-Academico`, `DJI_20260224144746_0100_D`). Los enlaces `Leer noticia →` y `Ver todas las noticias →` redirigen externamente a `espe.edu.ec`.

### 3.8. Eventos

- **`version-completa/`**:
  - **Layout dividido de 2 columnas** igual que la web en vivo: a la izquierda tarjeta **DESTACADO** (`Novena Navideña`), a la derecha carrusel **«Próximos eventos»** que muestra 2 tarjetas simultáneas de un arreglo de 4 (`UPCOMING_EVENTS`) con flechas `#eventsPrev` / `#eventsNext`.
  - **Filtrado en vivo** al escribir en `#eventSearchInput` o cambiar `#eventTypeFilter` / `#eventCampusFilter`, además de modal de detalle por evento.
- **`version-solo-html-css/`**:
  - Cuadrícula uniforme de 2 columnas con **5 tarjetas estáticas** (Congreso, Convocatoria, Feria, Seminario, Encuentro).
  - La barra superior `.events-filter-bar` envía una consulta `GET` a `espe.edu.ec`.
  - **Filtrado instantáneo 100% CSS por categoría** mediante 6 radio buttons (`#ev-all`…`#ev-seminario`) y pestañas `<label class="ev-pill">`, ocultando tarjetas no coincidentes con `display: none`. No hay búsqueda por texto en tiempo real ni carrusel de flechas ni modal de detalle.

### 3.9. Certificaciones y Acreditaciones

- **`version-completa/`**: marquee infinito (`@keyframes certsScroll`, `38s linear infinite`) con **13 logos PNG `@2x` reales** (ACBSP, IQNET, EUR-ACE, SCImago, QS World University Rankings, THE, QS Stars, Acreditadora de Chile, IAF, ENAC, COMAEM, AENOR ISO 21001, AENOR ISO 9001), duplicados en el DOM para bucle continuo sin salto.
- **`version-solo-html-css/`**: marquee infinito (`@keyframes certMarquee`, `36s linear infinite`) con **12 tarjetas tipográficas CSS** (`.cert-badge`: `.cert-code` + `.cert-desc`), duplicadas en dos grupos `.marquee-group` y con degradado lateral vía `mask-image`. Pausa en `:hover` y **reorganización estática en `flex-wrap`** bajo `prefers-reduced-motion: reduce`.

### 3.10. Franja de métricas 3D (`<canvas>` vs. CSS 3D `perspective`/`rotateX`)

| Aspecto | `version-completa/` | `version-solo-html-css/` |
| --- | --- | --- |
| **Motor gráfico** | **`<canvas id="perspectiveGridCanvas">`** 2D animado cuadro a cuadro mediante `requestAnimationFrame` en `app.js`. | **CSS 3D puro** en `.impact-perspective-bg` (`perspective: 680px`) e `.impact-grid-plane` (`transform: rotateX(62deg)` + `animation: gridScroll 14s linear infinite`). |
| **Efectos visuales** | Gradiente oscuro, 42 haces verticales sutiles sobre el horizonte, resplandor radial central, líneas de fuga convergentes y 8 líneas horizontales en avance exponencial (`Math.pow(t, 1.9)`). | Cuadrícula verde translúcida (`linear-gradient` de 56×56 px) proyectada en plano inclinado con brillo de horizonte `.impact-horizon-glow`. |
| **Altura y diseño** | Franja compacta de **135 px** con 4 cifras limpias sobre el lienzo. | Sección amplia (`padding-block: 88px`) con encabezado («ESPE en Cifras») y **4 tarjetas glassmorphism** (`.counter-card`). |
| **Animación de números** | **Contadores animados** con `IntersectionObserver` y curva ease-out cúbica durante `1100 ms` (`47`, `33K+`, `100+`, `Top 5`). | **Valores estáticos** renderizados directamente en HTML (`47`, `33K+`, `100+`, `Top 5`). |

### 3.11. Footer

- **`version-completa/`**: 5 columnas (logo blanco vertical + Recursos + Sedes + Oferta Académica + Enlaces Externos) sobre fondo `#005B30` con fotografía aérea `MATRIZ-SANGOLQUI-1.jpg` en escala de grises (`opacity: 0.14`). Incluye enlaces interactivos que cambian el slide del hero (`data-goto-campus`), prefiltran el buscador (`data-preset-*`), botón `Política de cookies` (`#footerCookieLink`) que abre Complianz y 6 redes sociales (incluido **TikTok**).
- **`version-solo-html-css/`**: 5 columnas sobre degradado verde oscuro (`#043b20 → #032615`) con dirección física y PBX en la columna de marca, mayor densidad de enlaces institucionales (SENESCYT, CES, CACES, Ministerio de Defensa, Red CEDIA), botón `Sugerencias` que enlaza a `espe.edu.ec` y 4 redes sociales (Facebook, X, Instagram, YouTube).

### 3.12. Overlays flotantes (`Readabler`, `Asistente ESPE`, `Atención, quejas y denuncias`, `Complianz`)

| Overlay | `version-completa/` | `version-solo-html-css/` |
| --- | --- | --- |
| **Readabler (Accesibilidad)** | Botón circular `#readablerBtn` + panel `#readablerPanel` **totalmente funcional**: escala tipográfica real (`A-`/`A+` entre `0.85` y `1.25` vía `--font-scale`), `Alto contraste`, `Escala de grises`, `Fuente legible`, `Resaltar enlaces` y `Restablecer ajustes`. | Widget `<details class="floating-widget floating-readabler">` que despliega una **guía informativa estática** sobre atajos de teclado (`Tab`, `Ctrl +/-`) y soporte WCAG 2.1 / `prefers-reduced-motion`. No altera estilos en vivo. |
| **Asistente ESPE (Chatbot)** | Botón circular `#chatbotBtn` + panel interactivo `#chatbotPanel` con **chat bidireccional simulado**: chips rápidos, formulario de entrada libre y respuestas automáticas por palabras clave (`postul`, `carrera`, `sede`, etc.) con retardo de `320 ms`. | Widget `<details class="floating-widget floating-assistant">` con **3 preguntas frecuentes en acordeón** (`<details>` anidados) y botón CTA hacia `#oferta-buscador`. No permite escribir consultas libres. |
| **Atención, quejas y denuncias** | **Presente**: enlace en topbar, botón en menú móvil y **píldora flotante inferior central** (`#fabComplaintsWrap`) que aparece con JS al superar `scrollY > 420`. Abre `#complaintsModal` con formulario validado y mensaje de confirmación simulado. | **No incluido** como overlay flotante ni como modal en `index.html`. |
| **Complianz (Cookies)** | Pestaña fija inferior derecha (`#complianzTab`) + diálogo `#complianzDialog` con botones `Aceptar`, `Denegar`, `Ver preferencias` y apertura también desde el footer (`#footerCookieLink`). | Pestaña fija inferior central (`.cookie-tab-btn`) vinculada a `#cookie-panel-toggle` que abre `.cookie-panel` con checkboxes nativos (Funcionales deshabilitado y activo, Preferencias e Estadísticas) y botón `<label>` «Guardar y cerrar». Puramente informativo (sin persistencia real). |

---

## 4. Técnicas clave sin JavaScript usadas en `version-solo-html-css`

A continuación se documentan las cinco técnicas principales verificadas directamente en `version-solo-html-css/index.html` y `version-solo-html-css/styles.css`.

### 4.1. Pseudo-clase `:checked` (Checkbox & Radio Hack)

Oculta `<input>` fuera del flujo visual (`.state-toggle`, `.hero-radio`, `.ev-radio`) y controla el estado de elementos hermanos con el combinador general `~`:

- **Buscador desplegable y menú móvil** (`styles.css`, líneas 444, 534 y 539):
  ```css
  #search-panel-toggle:checked ~ .site-header .header-search-panel {
    display: block;
  }
  #nav-drawer-toggle:checked ~ .drawer-backdrop {
    opacity: 1;
    visibility: visible;
  }
  #nav-drawer-toggle:checked ~ .mobile-drawer {
    transform: translateX(0);
  }
  ```
- **Panel de cookies Complianz** (`styles.css`, línea 2318):
  ```css
  #cookie-panel-toggle:checked ~ .floating-cookie-wrap .cookie-panel {
    display: block;
  }
  ```
- **Hero Radio Slider** (`styles.css`, líneas 691–698 y 887–901):
  ```css
  #slide-1:checked ~ .hero-slides .hero-slide-1,
  #slide-2:checked ~ .hero-slides .hero-slide-2,
  #slide-3:checked ~ .hero-slides .hero-slide-3 {
    opacity: 1;
    visibility: visible;
    transform: scale(1);
    z-index: 2;
  }
  ```
- **Filtrado instantáneo de eventos por categoría** (`styles.css`, líneas 1684–1690):
  ```css
  #ev-congreso:checked ~ .events-grid .event-card:not(.ev-item-congreso),
  #ev-convocatoria:checked ~ .events-grid .event-card:not(.ev-item-convocatoria),
  #ev-encuentro:checked ~ .events-grid .event-card:not(.ev-item-encuentro),
  #ev-feria:checked ~ .events-grid .event-card:not(.ev-item-feria),
  #ev-seminario:checked ~ .events-grid .event-card:not(.ev-item-seminario) {
    display: none;
  }
  ```

### 4.2. Pseudo-clases `:hover` y `:focus-within`

Garantizan menús desplegables accesibles tanto con ratón como con teclado (`Tab`), sin depender de eventos `mouseenter`/`focus`:

- **Submenús de navegación principal y rotación de chevron** (`styles.css`, líneas 338–347 y 372–377):
  ```css
  .nav-item:hover > .nav-link .chevron,
  .nav-item:focus-within > .nav-link .chevron {
    transform: rotate(180deg);
  }
  .nav-item:hover > .dropdown-menu,
  .nav-item:focus-within > .dropdown-menu {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
  ```
- **Pausa de marquee al interactuar** (`styles.css`, línea 1791):
  ```css
  .marquee-viewport:hover .marquee-track {
    animation-play-state: paused;
  }
  ```

### 4.3. Elementos nativos `<details>` / `<summary>`

Proporcionan apertura/cierre interactivo, navegación por teclado y semántica accesible de fábrica en tres componentes clave:

1. **Acordeones del menú móvil** (`index.html`, líneas 226–264; estilizados en `styles.css`, líneas 587–611 con `.drawer-nav details[open] summary::after { content: "−"; }`).
2. **Popup flotante de accesibilidad Readabler** (`index.html`, líneas 1030–1051: `<details class="floating-widget floating-readabler">`).
3. **Popup flotante del Asistente ESPE y sus 3 FAQ anidadas** (`index.html`, líneas 1087–1120: `<details class="floating-widget floating-assistant">` con `.faq-list details` en su interior).

### 4.4. Animaciones declarativas `@keyframes`

Reemplazan los temporizadores (`setInterval`) y animaciones por cuadro (`requestAnimationFrame`) de JS:

- **`@keyframes bobDown`** (`styles.css`, línea 932): rebote vertical continuo del indicador `.scroll-down-anchor` (`animation: bobDown 2.2s ease-in-out infinite`).
- **`@keyframes certMarquee`** (`styles.css`, línea 1835): desplazamiento horizontal infinito `translateX(0) → translateX(-50%)` en `.marquee-track` (`36s linear infinite`).
- **`@keyframes gridScroll`** (`styles.css`, línea 1882): avance infinito del fondo de la cuadrícula 3D (`background-position: 0 0 → 0 56px` en `14s linear infinite`).
- Además, el bloque `@media (prefers-reduced-motion: reduce)` (`styles.css`, líneas 2536–2565) neutraliza todas las animaciones y transiciones y convierte el marquee en una cuadrícula envolvente legible.

### 4.5. Perspectiva CSS 3D (`perspective` / `rotateX`)

Sustituye por completo al `<canvas>` 2D de `version-completa/` en la franja de métricas (`styles.css`, líneas 1851–1872):

```css
.impact-perspective-bg {
  position: absolute;
  inset: 0;
  perspective: 680px;
  overflow: hidden;
  pointer-events: none;
}

.impact-grid-plane {
  position: absolute;
  left: -30%;
  right: -30%;
  top: -15%;
  bottom: -45%;
  background-image:
    linear-gradient(to right, rgba(45, 173, 99, 0.28) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(45, 173, 99, 0.28) 1px, transparent 1px);
  background-size: 56px 56px;
  transform: rotateX(62deg);
  transform-origin: center center;
  animation: gridScroll 14s linear infinite;
}
```

Combinado con `.impact-horizon-glow` (gradiente radial y lineal oscuro), produce un piso en fuga iluminado acelerado por hardware sin ejecutar scripts.

---

## 5. Cuándo usar cada versión

### Cuándo elegir `version-completa/`

- **Ventajas**:
  - Máxima fidelidad visual **1:1** frente a `https://www.espe.edu.ec/` (carrusel modo centro con video real, collage `clip-path`, 4 tarjetas Alumni inclinadas, 13 logos PNG `@2x`, rueda ODS, franja de 135 px y píldora flotante de quejas).
  - Experiencia interactiva real en cliente: filtrado de carreras y eventos sin recargar, búsqueda global, i18n ES/EN en vivo, lightbox de YouTube, modales de lectura, herramientas activas de accesibilidad (`A-`/`A+`, contraste, grises) y chatbot interactivo.
- **Limitaciones**:
  - Mayor peso de código (**158 927 bytes** en 3 archivos) y mayor consumo de CPU/GPU por `<canvas>` continuo y video MP4 en autoplay.
  - Los datos (carreras, noticias, eventos, chatbot y formulario de quejas) son simulados en `app.js` y requieren conectarse a una API o CMS para producción real.
- **Casos de uso recomendados**:
  - Demos comerciales, prototipos de alta fidelidad y presentaciones ante directivos o clientes.
  - Base de partida para integrar un backend real (WordPress headless, REST API, framework SPA/SSR).
  - Pruebas de usabilidad (UX) donde se requiera interacción realista de filtros, modales e idioma.

### Cuándo elegir `version-solo-html-css/`

- **Ventajas**:
  - **Cero JavaScript**: máxima simplicidad, seguridad (sin superficie de ataque JS), compatibilidad total con entornos restrictivos (bloqueadores de scripts, correos/visores estáticos, sandboxes académicos).
  - **29,5% más ligera** en código (**112 015 bytes** frente a 158 927 bytes) y **850 líneas menos**, sin parseo ni ejecución de scripts.
  - Excelente base educativa para estudiar patrones modernos de HTML semántico y CSS puro (`:checked`, `<details>`, `:focus-within`, `@keyframes`, `perspective`/`rotateX`).
- **Limitaciones**:
  - Sin filtrado real por texto ni combinable entre múltiples `<select>`, sin cambio de idioma ES/EN funcional, sin lightbox de video, sin controles activos de accesibilidad, sin contadores animados, sin píldora de quejas ni chatbot conversacional.
  - Fidelidad visual aproximada en lugar de 1:1 en hero, collage, Alumni, certificaciones y franja de métricas.
- **Casos de uso recomendados**:
  - Entregas académicas, talleres o retos de maquetación donde se prohíba JavaScript.
  - Páginas de aterrizaje ultrarrápidas, sitios estáticos de alta disponibilidad o entornos con JS deshabilitado.
  - Modo de **degradación elegante / fallback `<noscript>`** o referencia de arquitectura ligera antes de añadir mejora progresiva (*progressive enhancement*).
