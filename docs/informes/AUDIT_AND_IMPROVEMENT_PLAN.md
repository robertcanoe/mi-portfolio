# Auditoría técnica y plan de mejoras — mi-portfolio (robertcanoe.dev)

> Fecha de la auditoría: 16-12-2026 · Rama base auditada: `main` @ `294501e` (tras el PR #20).
> Documento pensado para que otra persona o modelo (p. ej. Claude Sonnet) pueda ejecutar el plan sin repetir la investigación.
> **Estado**: las mejoras de las secciones 5–7 están implementadas y fusionadas en `main` con el PR #21 (ver [§13](#13-estado-de-ejecución-y-resultados)). Las secciones 1–12 describen el estado y el plan **previos a la implementación** y se conservan tal cual para que se pueda repetir la auditoría.
> Todo lo marcado como **verificado** se ha comprobado ejecutando el código (build, navegador real con Playwright, axe-core, Lighthouse, Docker o peticiones a producción). Lo que no se ha podido comprobar se indica expresamente.

---

## Índice

1. [Resumen del estado actual](#1-resumen-del-estado-actual)
2. [Tecnologías y arquitectura detectadas](#2-tecnologías-y-arquitectura-detectadas)
3. [Revisión de la documentación Markdown existente](#3-revisión-de-la-documentación-markdown-existente)
4. [Problemas encontrados](#4-problemas-encontrados)
5. [Mejoras propuestas y prioridades](#5-mejoras-propuestas-y-prioridades)
6. [Archivos que será necesario modificar](#6-archivos-que-será-necesario-modificar)
7. [Orden recomendado de implementación (PRs)](#7-orden-recomendado-de-implementación-prs)
8. [Dependencias entre tareas](#8-dependencias-entre-tareas)
9. [Pruebas que habrá que ejecutar](#9-pruebas-que-habrá-que-ejecutar)
10. [Criterios para considerar cada tarea terminada](#10-criterios-para-considerar-cada-tarea-terminada)
11. [Decisiones pendientes del propietario](#11-decisiones-pendientes-del-propietario)
12. [Anexo: comandos y script de validación](#12-anexo-comandos-y-script-de-validación)
13. [Estado de ejecución y resultados](#13-estado-de-ejecución-y-resultados)

---

## 1. Resumen del estado actual

Portfolio personal de una sola página (Hero, Formación y Experiencia, Proyectos, Sobre mí) construido con **Astro 7.5.2 + Tailwind CSS 3.4**, animaciones con **GSAP 3.15**, desplegado en **Vercel** con el adaptador `@astrojs/vercel` en modo `output: 'server'`.

**Lo que funciona bien (verificado):**

- `pnpm install --frozen-lockfile` y `pnpm build` terminan sin errores.
- `astro check` (ejecutado en una copia, ver §9): 0 errores, 0 avisos, 3 *hints* (imports sin usar).
- Sin errores de consola ni peticiones fallidas en navegador (escritorio y móvil, tema claro y oscuro).
- Sin desbordamiento horizontal en móvil (375 px).
- Lighthouse local (build de producción servido sin compresión): **móvil 95 / 95 / 100 / 100** y **escritorio 100 / 95 / 100 / 100** (rendimiento / accesibilidad / buenas prácticas / SEO).
- Dependabot bien configurado tras los PR #8, #19 y #20 (`package-ecosystem: "npm"` es el valor correcto para pnpm).

**Lo que hay que corregir (resumen):**

- **Información profesional desactualizada**: el puesto actual figura como "Programador de Sistemas SCADA"; el Hero dice "Desarrollador Full-Stack · Software OT"; el JSON-LD dice `jobTitle: "Desarrollador web"`; "Sobre mí" no menciona el empleo actual ("Acabo de finalizar el ciclo…"). Verificado también en producción.
- **Errata en el menú principal**: "Experiecia" (visible en producción).
- **El efecto del menú al hacer scroll no funciona en producción**: el minificador CSS genera una declaración inválida y el menú queda transparente encima del contenido (ilegible). En `astro dev` sí funciona.
- **Sin JavaScript, el contenido principal es invisible** (13 de 13 bloques con `opacity: 0`) y el `<h1>` sale vacío en el HTML; el `<script>` del efecto de escritura se renderiza **dentro del `<h1>`**.
- **No se respeta `prefers-reduced-motion`.**
- **Soft-404**: cualquier URL inexistente responde `302 → /` (verificado en producción).
- **SSR innecesario**: la página se genera en una función serverless en cada visita (`x-vercel-cache: MISS`, `max-age=0`), aunque el contenido es estático.
- **Accesibilidad**: contraste insuficiente (4 botones y textos azules/grises), `aria-label` que sustituyen el texto visible del menú, 15 textos alternativos redundantes.
- **`og:image` es un SVG** (no admitido por LinkedIn, X o Facebook): al compartir el portfolio no aparece imagen.
- **Docker roto**: `node:20` es incompatible con Astro 7 y `npm install -g pnpm` instala pnpm 12, que rechaza el lockfile (verificado con Docker).
- **Código muerto o roto**: `AnimatedSection.astro` (HTTP 500 si se usa), dependencia `framer-motion` (requiere React, que no existe), `src/styles/global.css` (rompe el build si se importa), imagen duplicada.
- **Integración `@astrojs/tailwind` fuera de soporte** con Astro 7 (su `peerDependencies` es `astro ^3 || ^4 || ^5`).
- **31 alertas de Dependabot abiertas**, todas en herramientas de compilación (no afectan al sitio publicado; ver §4.6).
- **El CV en PDF está desactualizado** (anterior al puesto actual) y publica datos de contacto personales.

---

## 2. Tecnologías y arquitectura detectadas

### 2.1 Dependencias (package.json en `294501e`)

| Paquete | Rango | Instalado | Uso real | Observaciones |
|---|---|---|---|---|
| `astro` | ^7.5.2 | 7.5.2 | Framework | Requiere Node ≥ 22.23.4 (el CLI aborta con versiones inferiores). |
| `@astrojs/vercel` | ^11.0.22 | 11.0.22 | Adaptador SSR | Existe la 12.0.2 (mayor). Arrastra `@vercel/nft → @mapbox/node-pre-gyp → tar` y `@vercel/routing-utils → path-to-regexp@6.1.0`. |
| `@fontsource-variable/onest` | ^5.3.2 | 5.3.2 | Tipografía | Importada dos veces (Layout e index). |
| `gsap` | ^3.15.1 | 3.15.1 | Animaciones (FadeIn, HoverScale) | ~45 KB gzip con ScrollTrigger. |
| `framer-motion` | ^12.43.0 | 12.43.0 | **Ninguno** | Solo lo importa `AnimatedSection.astro`, que no se usa y no funcionaría (requiere React). |
| `@astrojs/tailwind` (dev) | ^6.0.2 | 6.0.2 | Integración Tailwind | **Fuera de soporte**: peer `astro ^3 \|\| ^4 \|\| ^5`. |
| `tailwindcss` (dev) | ^3.4.19 | 3.4.19 | Estilos | Tailwind 4 es la versión actual (4.3.x); la migración no es urgente. |

Cadena de build: Vite 8.4 (Rolldown) + **Lightning CSS 1.33** como minificador de CSS. Gestor de paquetes: pnpm 10 (lockfile v9). Sin campo `packageManager` ni `engines`.

### 2.2 Estructura

```
astro.config.mjs        site, integración tailwind, output 'server', adaptador vercel
tailwind.config.js      darkMode: 'class', sin extensiones de tema
src/layouts/Layout.astro    <head> (SEO, OG, JSON-LD), ClientRouter, fondo, estilos globales inline
src/pages/index.astro       única página real
src/pages/404.astro         Astro.redirect("/")  → soft-404
src/pages/sitemap.xml.ts    endpoint del sitemap (1 URL, lastmod fijo 2026-05-12)
src/components/             Header, ThemeToggle, Hero, Experience, Projects, AboutMe, Footer,
                            SectionContainer, TitleSection, AnimatedSection (muerto),
                            animations/{FadeIn, HoverScale, TypeWriter}, icons/{Sun, Moon}
src/styles/global.css       NO importado (y roto: usa `bg-background`, que no existe)
public/                     CV en PDF, imágenes, logos SVG, iconos, robots.txt, manifest
dockerfile, docker-compose.yml, .dockerignore   entorno de desarrollo con Docker
.github/dependabot.yml      actualizaciones semanales agrupadas
```

### 2.3 Arquitectura y comportamiento

- **Renderizado**: `output: 'server'` → todas las rutas (`/`, `/404`, `/sitemap.xml` y cualquier otra) se enrutan a la función `_render` de Vercel. No hay datos dinámicos ni APIs externas: todo el contenido está escrito en los componentes. **Verificado en producción**: `/` responde `cache-control: public, max-age=0, must-revalidate` y `x-vercel-cache: MISS`.
- **Estado y lógica**: no hay estado de aplicación; los datos (experiencia, proyectos, habilidades) son arrays constantes en cada componente. El único estado de cliente es el tema (clase `dark` en `<html>` + `localStorage`).
- **Scripts de cliente**: `ClientRouter` (transiciones de vista), `FadeIn` (GSAP + ScrollTrigger, se inicializa en `astro:page-load`), `HoverScale` (GSAP), `TypeWriter` (vanilla, `astro:page-load`), `ThemeToggle` (inline).
- **Integraciones externas**: ninguna en tiempo de ejecución. Enlaces a LinkedIn, GitHub, `mailto:` y a las demos de los proyectos.
- **Gestión de errores**: no hay lógica que pueda fallar en servidor salvo el render; el 404 redirige a `/`.
- **Peso de JS en cliente** (gzip): GSAP 27,1 KB + ScrollTrigger/FadeIn 17,6 KB + ClientRouter 5,9 KB + HoverScale 0,3 KB ≈ **51 KB**. CSS ≈ 6,5 KB gzip.
- **CI**: no hay workflows propios, pero **Vercel publica un *status* de build en cada commit y PR** (verificado en el PR #20), así que ya actúa como CI de compilación. La rama `main` **no está protegida**.

---

## 3. Revisión de la documentación Markdown existente

**No existe ningún archivo Markdown en este repositorio**: se ha buscado en el árbol de trabajo (incluidos ficheros ignorados), en todas las ramas remotas y en todo el historial de Git. Tampoco hay `README.md` ni `LICENSE`.

Consecuencias y validación de la "documentación" que sí existe:

| Fuente | Contenido | Validación |
|---|---|---|
| Comentarios de `.github/dependabot.yml` | Explican el uso de `"npm"` para pnpm, el agrupado y la exclusión de versiones mayores. | **Correctos**. Implicación a documentar: las versiones mayores (Astro 8, Tailwind 4, TypeScript 7…) nunca llegarán por Dependabot; hay que revisarlas a mano. |
| Comentarios de `dockerfile` | "No hace falta EXPOSE…", "usar `--network=host` en `docker run`". | **Obsoletos/incorrectos**: el problema real es que falta `--host` en `astro dev`; `--network=host` era un rodeo. La imagen además no arranca (ver P1-9). |
| Mensajes de commit | Historial de cambios de contenido y dependencias. | Coherentes con el código. El commit `2ad8aad` (autor: el propietario) documenta el puesto en Indra Group y sus 4 viñetas: **son la fuente válida** para el contenido profesional. |
| Contexto aportado por el propietario (16-12-2026) | Arreglo de Dependabot, PR #7 cerrado, errata "Experiecia" pendiente, 31 avisos restantes en herramientas de compilación. | **Verificado y correcto.** |
| CV en PDF (`public/assets/docs/CV-RobertoCanoEstevez.pdf`) | Experiencia, formación y habilidades. | **Desactualizado**: se presenta como "Estudiante de Grado Superior… busco nuevos retos" y no incluye el puesto actual. Además publica un teléfono personal (no se reproduce aquí). |

**Mejoras importantes no contempladas en ningún documento**: falta un README (el repositorio es público y lo verán reclutadores), no hay instrucciones de desarrollo/despliegue, ni registro de decisiones (por qué SSR, por qué GSAP…). Se añadirá un README en el PR-11.

---

## 4. Problemas encontrados

Identificadores usados en el resto del documento. "Verificado" = reproducido.

### 4.1 Contenido profesional
- **C1** Puesto actual incorrecto en `Experience.astro` ("Programador de Sistemas SCADA" → debe ser "Ingeniero de Sistemas SCADA"). Verificado en producción.
- **C2** Subtítulo del Hero "Desarrollador Full-Stack · Software OT" y badge "Indra Group" sin indicar el puesto.
- **C3** `Layout.astro`: JSON-LD `jobTitle: "Desarrollador web"`; descripción por defecto "habilidades en desarrollo web".
- **C4** `index.astro`: título "Portfolio de Roberto Cano Estevez" y descripción "desarrollador web…".
- **C5** `AboutMe.astro`: "Acabo de finalizar el ciclo de DAW…", no menciona el empleo actual; "aportar valor desde el primer día" y "seguir creciendo como desarrollador" son frases de búsqueda de empleo.
- **C6** Errata "Experiecia" en `Header.astro` (línea 6).
- **C7** Tarjeta del proyecto Museo: dice "colecciones, eventos y visitas", pero la web del museo no tiene sección de eventos (secciones reales: inicio, sobre nosotros, galería, reseñas, contacto) y las etiquetas omiten Next.js (usa Next.js 15.5 + React 19 + Tailwind 4).
- **C8** CV PDF desactualizado y con teléfono personal público (acción del propietario).
- **C9** Nombre escrito "Estevez" (sin tilde) en metadatos, manifest y JSON-LD, mientras el contenido visible, el CV y la identidad de Git usan "Estévez".
- **C10** *(hallazgo tardío, detectado en la revisión visual final; **presente hoy en producción**)* Espacios perdidos en "Sobre mí" (`AboutMe.astro`): el HTML publicado contiene `Gran Capitán</span>y he completado prácticas en<span …>Deuser…` y `industriales:<span …>SCADA…`, de modo que se lee "Gran Capitány he completado prácticas enDeuser…" y "industriales:SCADA". Causa verificada con un caso mínimo: el compilador de **Astro 7.5** elimina el espacio cuando va junto a un salto de línea al lado de una etiqueta en línea (`texto⏎<span>` pasa a `texto<span>`); **Astro 5.18 lo conserva** (no se probó Astro 6). La web pasó de Astro 5 a Astro 7 entre mayo y julio de 2026. Un escaneo del HTML generado (§12) no encuentra más casos: las demás coincidencias son iconos e insignias dentro de contenedores flex con `gap`.

### 4.2 Errores funcionales
- **F1** Efecto del menú al hacer scroll inexistente en producción. Causa (verificada): Lightning CSS fusiona `animation` + `animation-timeline: scroll()` en `animation:.5s linear both blur scroll()`, que Chrome descarta por inválido (`animation-timeline` solo puede resetearse desde el shorthand). Resultado: menú transparente superpuesto al texto. En `astro dev` (sin minificar) sí funciona.
- **F2** Los `@keyframes` del menú dependen de `prefers-color-scheme` (tema del sistema), pero el sitio usa tema por clase (`.dark`): con el tema elegido distinto al del sistema, la píldora usaría los colores del otro tema.
- **F3** Sin JS (o si GSAP no carga) todo el contenido con `FadeIn` queda invisible (`style="opacity: 0"` inline). Verificado: Hero en blanco.
- **F4** Soft-404: `Astro.redirect("/")` devuelve 302 para cualquier ruta. Verificado en producción.
- **F5** `pnpm preview` no funciona con el adaptador de Vercel ("Preview server process exited before becoming ready").
- **F6** Docker: `node:20` incompatible (7 paquetes exigen Node ≥ 22.23.4); `npm install -g pnpm` instala pnpm 12.29 cuya política `minimumReleaseAge` rechaza el lockfile; `docker-compose` mapea el puerto pero `astro dev` no escucha en `0.0.0.0` (falta `--host`); `.dockerignore` no excluye `.astro/` ni `.vercel/`. Verificado con Docker 29.
- **F7** "Ver demo" de BrewScada apunta al mismo repositorio que "Código" (no hay demo).

### 4.3 Accesibilidad
- **A1** Contraste insuficiente (WCAG 1.4.3): blanco sobre `blue-500` = 3,68:1 en "Contáctame" y en los tres "Ver demo"; texto `blue-500` sobre el fondo del Hero = 3,2–3,3:1 (subtítulo, LinkedIn, GitHub, Ver CV); fechas de experiencia `gray-400` = 2,43:1 (claro) y `gray-500` = 4,16:1 (oscuro). Medido con axe-core y muestreando el color real del fondo.
- **A2** `aria-label` con *slugs* ("experiencia", "sobre-mi") que sustituyen el texto visible del menú (axe: `label-content-name-mismatch`, WCAG 2.5.3).
- **A3** `prefers-reduced-motion` ignorado (GSAP, efecto de escritura, `animate-pulse`, escalado al pasar el ratón).
- **A4** Efecto de escritura: `<h1>` vacío en el HTML (solo el cursor "|"), `aria-live="polite"` anuncia el texto letra a letra, `aria-label` sobre un `<span>` (no admitido en rol genérico).
- **A5** 15 logos de habilidades con `alt` igual al texto visible de al lado (axe: `image-redundant-alt`).
- **A6** Botón de tema con patrón mixto (`aria-pressed` + etiqueta que cambia); el script de tema está en `<body>` (posible parpadeo de tema).
- **A7** `<time>` sin `datetime` y con contenido que no es una fecha válida (HTML inválido).
- **A8** En móvil la columna de experiencia usa ~210 de 375 px por el `mx-12` fijo.

### 4.4 SEO y redes sociales
- **S1** `og:image`/`twitter:image` = `/icons/favicon.svg`: formato no admitido por LinkedIn, X y Facebook.
- **S2** Soft-404 (F4).
- **S3** `<h1>` vacío en el HTML inicial (A4) y `<script>` dentro del `<h1>`.
- **S4** `viewport` sin `initial-scale=1`; un único `theme-color` oscuro también en tema claro; `apple-touch-icon` no enlazado (está en `/icons/`, no en la raíz); el manifest solo declara el SVG aunque existen PNG de 192 y 512 px.
- **S5** `lastmod` del sitemap fijo en 2026-05-12.

### 4.5 Rendimiento
- **R1** SSR por visita sin necesidad (latencia de función, arranques en frío, sin caché CDN del HTML).
- **R2** LCP móvil 2,6 s (Lighthouse), dominado por **2,1 s de retardo de render** porque el párrafo del Hero empieza con `opacity: 0` y aparece con `delay: 1.5`.
- **R3** ~52 KiB de JS sin usar (GSAP + ScrollTrigger); `ClientRouter` (5,9 KB gzip) no aporta nada en un sitio de una página.
- **R4** Imágenes de proyectos de 1.399–1.920 px para mostrarse a ~400 px (Lighthouse: 45 KiB extra en móvil, 193 KiB en escritorio). Están en `loading="lazy"`, así que no afectan al LCP.

### 4.6 Seguridad
- **SEC1** Cabeceras: en producción solo hay `strict-transport-security`. Faltan `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`/`frame-ancestors`, `Permissions-Policy` y CSP.
- **SEC2** 31 alertas de Dependabot (pnpm audit: 32; 8 moderadas, 24 altas, 0 críticas). **Todas en herramientas de compilación** y verificadas como no explotables en el sitio publicado:
  - `tar` (22): vía `@astrojs/vercel → @vercel/nft → @mapbox/node-pre-gyp` (exige `^7.4.0`; el arreglo está en 8.x). **Verificado que `tar` no llega a cargarse durante el build.**
  - `path-to-regexp` (1): `@vercel/routing-utils@6.6.2` fija exactamente 6.1.0; procesa rutas propias en el build.
  - `semver` (1): 7.8.1 vía `node-pre-gyp`.
  - `postcss` (4): 8.5.8 y 8.5.15 vía `@astrojs/tailwind`/`tailwindcss` (arreglado en 8.5.23+; ya existe 8.5.35 en el árbol).
  - `css-what` (3): vía `astro → svgo@4.1.0` (exige `^7`; el arreglo está en 8.1.0). Sin arreglo upstream.
  - Eliminando el adaptador (PR-05) desaparecen `tar`, `path-to-regexp` y `semver` (24 alertas); sustituyendo `@astrojs/tailwind` (PR-06) se deduplica `postcss` (4 alertas). Quedarían las 3 de `css-what` hasta que `svgo` se actualice.
- **SEC3** Código muerto que fallaría al usarse (`AnimatedSection.astro`, `global.css`).
- **SEC4** Rama `main` sin protección: se puede fusionar aunque el build de Vercel falle (configuración de GitHub).
- **SEC5** El CV publica un teléfono personal indexable (decisión del propietario).

### 4.7 Mantenibilidad
- **M1** `@astrojs/tailwind` fuera de soporte con Astro 7.
- **M2** Dependencia sin uso (`framer-motion`), componentes muertos, imagen duplicada (`/roberto_optimizada.webp` = `/assets/images/profile/roberto_optimizada.webp`), imports sin usar en `index.astro`, `SectionContainer` renderiza `class="… undefined"`.
- **M3** Marcado duplicado de tarjetas de proyecto (dos plantillas casi idénticas).
- **M4** Sin `packageManager`: cada entorno usa una versión distinta de pnpm (causa directa del fallo de Docker).
- **M5** Sin README.

---

## 5. Mejoras propuestas y prioridades

Formato: **Problema** · **Zona** · **Motivo** · **Solución** · **Beneficio** · **Riesgo**. La columna "PR" indica dónde se implementa (ver §7).

### P0 — Críticas

| ID | Problema | Zona | Motivo | Solución | Beneficio | Riesgo | PR |
|---|---|---|---|---|---|---|---|
| P0-1 | Puesto y descripción profesional desactualizados (C1–C5) | `Experience.astro`, `Hero.astro`, `AboutMe.astro`, `Layout.astro`, `index.astro` | Es el objetivo principal del sitio; producción muestra un puesto que no es el actual | Usar "Ingeniero de Sistemas SCADA en Indra Group" en experiencia, Hero (subtítulo + badge "Actualmente en Indra Group"), JSON-LD (`jobTitle`, `worksFor`), título y descripciones; reescribir "Sobre mí" **solo con hechos documentados** (viñetas del commit `2ad8aad`, CV y componentes) | Imagen profesional correcta y coherente | Bajo (solo texto) | 01 |
| P0-2 | Errata "Experiecia" (C6) | `Header.astro` | Visible en todas las visitas | Corregir a "Experiencia" | Profesionalidad | Nulo | 01 |
| P0-3 | Menú ilegible al hacer scroll en producción (F1, F2) | `Layout.astro` (estilos globales) | Fallo visible solo en producción | Reescribir con propiedades *longhand* dentro de `@supports (animation-timeline: scroll())` y colores mediante variables CSS dependientes de `.dark` | Recupera el diseño previsto, correcto en ambos temas | Bajo (CSS aislado; en navegadores sin soporte el menú queda como ahora) | 02 |

### P1 — Importantes

| ID | Problema | Zona | Motivo | Solución | Beneficio | Riesgo | PR |
|---|---|---|---|---|---|---|---|
| P1-1 | Contenido invisible sin JS (F3) | `FadeIn.astro`, `Layout.astro` | Robustez, SEO, bloqueadores de scripts | Ocultar solo con CSS `html.js [data-fade-in]{opacity:0}` (clase `js` añadida en `<head>`), con salvaguarda de 3 s que muestra todo si las animaciones no se inicializan | El contenido siempre es accesible | Bajo | 03 |
| P1-2 | `prefers-reduced-motion` ignorado (A3) | Animaciones | WCAG 2.3.3 / buenas prácticas | No ocultar ni animar con movimiento reducido; `motion-safe:animate-pulse` | Accesibilidad | Bajo | 03, 04 |
| P1-3 | `<h1>` vacío, `aria-live` letra a letra, script dentro del `<h1>` (A4, S3) | `TypeWriter.astro` | SEO y lectores de pantalla | Texto completo renderizado en servidor (`sr-only` + copia animada `aria-hidden`), sin `aria-live`; scripts de animación centralizados en `src/scripts/animations.ts` cargado al final del `<body>` | `<h1>` correcto para buscadores, redes y lectores | Bajo | 03 |
| P1-4 | `ClientRouter` sin utilidad y acoplado a `astro:page-load` (R3) | `Layout.astro` + scripts | 5,9 KB gzip de JS; complica los scripts | Eliminarlo; los scripts se inicializan al cargar el módulo | Menos JS y menos casos raros | Bajo (no hay navegación entre páginas) | 03 |
| P1-5 | Contrastes insuficientes (A1) | `Hero.astro`, `Projects.astro`, `Experience.astro` | WCAG 1.4.3 AA | `blue-500`→`blue-600` (fondos de botón y textos en claro), fechas `gray-500`/`dark:gray-400` | AA en todo el sitio | Bajo (azules algo más oscuros) | 04 |
| P1-6 | `aria-label` del menú (A2) | `Header.astro` | WCAG 2.5.3 | Eliminar los `aria-label`; `aria-label="Navegación principal"` en `<nav>` | Nombres accesibles correctos | Nulo | 01 |
| P1-7 | SSR innecesario + soft-404 + `preview` roto (R1, F4, F5) | `astro.config.mjs`, `package.json`, `404.astro` | Rendimiento, SEO, DX | Salida estática (sin adaptador), página 404 real con `noindex` | HTML servido desde CDN, 404 correctos, `pnpm preview` funcional, −24 alertas | **Medio**: cambia el despliegue (Vercel servirá `dist/`). Mitigación: revisar el *preview deployment* del PR antes de fusionar | 05 |
| P1-8 | Cabeceras de seguridad (SEC1) | `vercel.json` (nuevo) | Defensa en profundidad | `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`; caché inmutable para `/_astro/*` | Mejor postura de seguridad | Bajo | 05 |
| P1-9 | Docker roto (F6) | `dockerfile`, `docker-compose.yml`, `.dockerignore`, `package.json` | El entorno documentado no arranca | `node:22-slim`, Corepack + `packageManager: "pnpm@10.28.0"`, `--frozen-lockfile`, `astro dev --host`, volúmenes coherentes | Entorno reproducible | Bajo (no afecta a producción) | 08 |
| P1-10 | `og:image` en SVG (S1) | `Layout.astro`, `public/og-image.png` (nuevo) | Vistas previas al compartir en LinkedIn | PNG 1200×630 con nombre y puesto + metadatos de tamaño y `alt` | Vista previa profesional al compartir | Bajo | 09 |
| P1-11 | CV desactualizado (C8) | `public/assets/docs/CV-RobertoCanoEstevez.pdf` | Contradice la web | **Acción del propietario**: regenerar desde Google Docs con el puesto actual y valorar quitar el teléfono | Coherencia | — | — |
| P1-12 | Espacios perdidos en "Sobre mí" (C10) | `AboutMe.astro` | Astro 7 elimina el espacio junto a un salto de línea al lado de una etiqueta en línea; hoy se lee "Capitány he completado prácticas enDeuser…" | Espacio en la misma línea que la etiqueta o `{" "}`; paréntesis en lugar de rayas en la frase de sistemas industriales; aviso en el componente y en el README | Texto correcto en la sección que declara el puesto actual | Nulo | 12 |

### P2 — Recomendables

| ID | Problema | Zona | Motivo | Solución | Beneficio | Riesgo | PR |
|---|---|---|---|---|---|---|---|
| P2-1 | `@astrojs/tailwind` fuera de soporte (M1) | `astro.config.mjs`, `package.json`, `postcss.config.mjs`, `src/styles/global.css` | Integración sin soporte para Astro 7 | Configuración PostCSS directa (Tailwind 3 se mantiene) + `global.css` con las directivas y los estilos globales | Cadena soportada; deduplica `postcss` (−4 alertas) | Bajo (validar CSS y capturas) | 06 |
| P2-2 | Código muerto/roto (M2, SEC3) | varios | Mantenibilidad | Borrar `AnimatedSection.astro` y `framer-motion`, imagen duplicada, imports sin usar; `class:list` en `SectionContainer` | Menos superficie y ruido | Nulo | 07 (global.css en 06) |
| P2-3 | "Ver demo" engañoso (F7) | `Projects.astro` | Honestidad/UX | Campos `demo?` y `repo?`; el botón "Ver demo" solo si hay demo | UX clara | Nulo | 04 |
| P2-4 | Experiencia estrecha en móvil (A8) | `Experience.astro` | Legibilidad | `mx-12` → `sm:mx-12` | +~100 px de ancho útil en móvil | Nulo | 04 |
| P2-5 | `alt` redundantes (A5) | `AboutMe.astro` | Ruido para lectores | `alt=""` en los logos (el nombre ya es texto visible) | Accesibilidad | Nulo | 04 |
| P2-6 | Script de tema en `<body>` y patrón ARIA mixto (A6) | `ThemeToggle.astro`, `Layout.astro` | Evitar parpadeo; ARIA coherente | Inicialización en `<head>`; botón con etiqueta fija "Tema oscuro" + `aria-pressed`; `color-scheme` según la clase | Sin parpadeo, semántica correcta | Bajo | 03 |
| P2-7 | `<time>` inválido (A7) | `Experience.astro` | HTML válido | Usar `<p>` para el rango de fechas | Validez | Nulo | 04 |
| P2-8 | Tarjeta del Museo inexacta (C7) | `Projects.astro` | Exactitud | Descripción según las secciones reales y etiquetas `Next.js, React, TypeScript, Tailwind CSS` | Exactitud | Nulo | 01 |
| P2-9 | CSP inexistente (SEC1) | `astro.config.mjs` | Defensa en profundidad | `security.csp: true` (Astro genera *hashes* de scripts y estilos) | Mitiga inyecciones | Medio-bajo (probar consola sin violaciones) | 10 |
| P2-10 | Metadatos menores (S4, S5, C9) | `Layout.astro`, `site.webmanifest`, `sitemap.xml.ts` | SEO/consistencia | `initial-scale=1`, `theme-color` por tema, `apple-touch-icon`, iconos PNG en manifest, "Estévez" en metadatos, `lastmod` actualizado | Pulido profesional | Nulo | 01, 09 |
| P2-11 | Imágenes sobredimensionadas (R4) | `Projects.astro`, `src/assets/` | Datos móviles | `astro:assets` (`<Image>` con `widths`/`sizes`) | −45 a −190 KiB por visita completa | Bajo-medio | Pendiente (opcional) |
| P2-12 | `main` sin protección (SEC4) | Ajustes de GitHub | Evitar fusionar builds rotos (incl. Dependabot) | **Acción del propietario**: regla de rama que exija el *status* "Vercel" | Calidad | — | — |
| P2-13 | Sin `packageManager` (M4) | `package.json` | Reproducibilidad | `"packageManager": "pnpm@10.28.0"` | Misma versión en local, Docker y Vercel | Bajo | 08 |
| P2-14 | Sin README (M5) | `README.md` | Documentación | README con stack, scripts, estructura, despliegue y mantenimiento | Mantenibilidad e imagen | Nulo | 11 |
| P2-15 | LCP condicionado por retardos de animación (R2) | `Hero.astro` | Core Web Vitals | Reducir `delay` del párrafo del Hero (1,5 s) | LCP < 2,5 s | Decisión de diseño | Pendiente (decisión) |

### P3 — Opcionales

| ID | Propuesta | Motivo | Riesgo |
|---|---|---|---|
| P3-1 | Extraer `ProjectCard.astro` (M3) | Evitar plantillas duplicadas | Bajo |
| P3-2 | Sustituir GSAP por `IntersectionObserver` + transiciones CSS | −45 KB gzip de JS | Medio; **no recomendado ahora** (GSAP funciona y es un cambio de tecnología) |
| P3-3 | Migrar a Tailwind 4 (`@tailwindcss/vite`) | Versión actual | Medio (cambios de utilidades y *preflight*); hacerlo con comparación de capturas |
| P3-4 | Enlace "Saltar al contenido" | Accesibilidad de teclado | Nulo |
| P3-5 | Quitar el subrayado de textos que no son enlaces en "Sobre mí" | Evitar confusión | Nulo |
| P3-6 | Retardo acumulado por índice en Experiencia (`index * 0.4`) hace que los últimos elementos tarden en aparecer | UX | Nulo |
| P3-7 | Añadir idiomas (documentados en el CV) | Contenido nuevo | Decisión del propietario |
| P3-8 | `LICENSE`/atribución si el diseño parte de una plantilla de terceros | Legal | Decisión del propietario |
| P3-9 | Actualizar `engines.node` | Documentar el requisito de Node | Bajo; ojo: Vercel usa `engines` para elegir la versión de Node |
| P3-10 | Activar la renovación automática de `museoetnologico.es` (renovado el 16-12-2026, pendiente de DNS) y comprobar el enlace "Ver demo" del Museo cuando propague | Evitar enlaces a dominios caducados | — |

---

## 6. Archivos que será necesario modificar

| Archivo | PRs | Cambio |
|---|---|---|
| `src/components/Header.astro` | 01 | Errata, `aria-label` |
| `src/components/Hero.astro` | 01, 04, 07 | Subtítulo/badge/párrafo; contraste y `motion-safe`; ruta de la foto |
| `src/components/Experience.astro` | 01, 04 | Puesto; contraste, `<p>` en fechas, márgenes móviles, `motion-safe` |
| `src/components/AboutMe.astro` | 01, 04, 12 | Texto; `alt=""` en logos; espacios del texto |
| `src/components/Projects.astro` | 01, 04 | Tarjeta del Museo; `demo`/`repo`, contraste |
| `src/layouts/Layout.astro` | 01, 02, 03, 06, 09 | Descripciones/JSON-LD; CSS del menú; script de `<head>`, sin ClientRouter; import de `global.css`; metadatos OG |
| `src/pages/index.astro` | 01, 07 | Título/descripción; imports sin usar |
| `src/pages/sitemap.xml.ts` | 01 | `lastmod` |
| `src/components/ThemeToggle.astro` | 03 | Script de clic y ARIA |
| `src/components/animations/{FadeIn,HoverScale,TypeWriter}.astro` | 03 | Sin scripts propios; marcado accesible |
| `src/scripts/animations.ts` (nuevo) | 03 | Inicialización centralizada |
| `astro.config.mjs` | 05, 06, 10 | Sin adaptador/`output`; sin integración tailwind; CSP |
| `package.json`, `pnpm-lock.yaml` | 05, 06, 07, 08 | Dependencias y `packageManager` |
| `src/pages/404.astro` | 05 | Página 404 real |
| `vercel.json` (nuevo) | 05 | Cabeceras |
| `postcss.config.mjs` (nuevo), `src/styles/global.css` | 06 | PostCSS + estilos globales |
| `src/components/AnimatedSection.astro`, `public/roberto_optimizada.webp` | 07 | Eliminar |
| `src/components/SectionContainer.astro`, `src/components/Footer.astro` | 07 | `class:list`, puntuación |
| `dockerfile`, `docker-compose.yml`, `.dockerignore` | 08 | Entorno Docker |
| `public/og-image.png` (nuevo), `public/icons/site.webmanifest` | 09 | Imagen social, iconos |
| `README.md` (nuevo), este documento | 11, 12 | Documentación y resultados |

---

## 7. Orden recomendado de implementación (PRs)

Cada PR es una rama local pequeña y revisable. Se apilan en este orden (cada una parte de la anterior) porque varios tocan `Layout.astro`; así no hay conflictos. Nombres de rama: `audit/NN-descripcion`.

| PR | Rama | Contenido | Prioridades |
|---|---|---|---|
| 00 | `audit/00-plan` | Este documento | — |
| 01 | `audit/01-info-profesional` | Puesto actual en todo el sitio, errata del menú, `aria-label`, descripciones, JSON-LD, tarjeta del Museo, `lastmod` | P0-1, P0-2, P1-6, P2-8 |
| 02 | `audit/02-menu-scroll` | Efecto del menú robusto y ligado al tema por clase | P0-3 |
| 03 | `audit/03-animaciones-progresivas` | Clase `js` + salvaguarda, movimiento reducido, TypeWriter accesible, scripts centralizados, sin ClientRouter, tema en `<head>` | P1-1, P1-2, P1-3, P1-4, P2-6 |
| 04 | `audit/04-accesibilidad-responsive` | Contrastes, `motion-safe`, `alt`, `<p>` en fechas, márgenes móviles, botones demo/código | P1-5, P2-3, P2-4, P2-5, P2-7 |
| 05 | `audit/05-sitio-estatico` | Salida estática sin adaptador, 404 real, `vercel.json` con cabeceras | P1-7, P1-8 |
| 06 | `audit/06-tailwind-postcss` | Sustituir `@astrojs/tailwind` por PostCSS; `global.css` | P2-1 |
| 07 | `audit/07-limpieza` | Código muerto, `framer-motion`, imagen duplicada, imports, `SectionContainer`, Footer | P2-2 |
| 08 | `audit/08-docker` | Docker + `packageManager` | P1-9, P2-13 |
| 09 | `audit/09-seo-social` | `og-image.png`, metadatos, iconos, manifest, "Estévez" | P1-10, P2-10 |
| 10 | `audit/10-csp` | CSP con *hashes* de Astro | P2-9 |
| 11 | `audit/11-docs` | README y resultados en este documento | P2-14 |
| 12 | `audit/12-espacios-sobre-mi` | Espacios perdidos en "Sobre mí" (hallazgo tardío, C10): espacios explícitos, puntuación y aviso para editores; nota en el README y en este documento | P1-12 |
| 13 | `audit/13-decisiones` | Decisiones del propietario registradas en §13.5 | — |

Fuera del código (propietario): P1-11 (CV), P2-12 (protección de rama), P3-10 (dominio del Museo), decisiones del §11.

---

## 8. Dependencias entre tareas

- **01 antes que todo**: es la petición explícita y solo cambia texto.
- **02 → 06**: el CSS del menú vive en `Layout.astro` hasta que el PR-06 lo mueve a `global.css`.
- **03 → 04**: el PR-04 añade `motion-safe:` y ajusta clases en componentes que el PR-03 reestructura.
- **03 → 10**: la CSP exige que no haya estilos inline (`style="opacity: 0"` se elimina en el 03) y que los scripts estén identificados.
- **05 → 07**: eliminar el adaptador cambia el lockfile; el PR-07 vuelve a podar dependencias.
- **05 → 10**: la CSP se valida sobre la salida estática.
- **06 → 07**: `global.css` deja de ser código muerto en el 06 (se reutiliza); el 07 no debe borrarlo.
- **01..10 → 11**: el README describe el estado final.
- **08** es independiente del resto salvo por `package.json` (añadir `packageManager`).

---

## 9. Pruebas que habrá que ejecutar

> El repositorio **no tiene linter ni pruebas automáticas** (ni ESLint/Prettier, ni Vitest/Playwright, ni workflows de GitHub). Las comprobaciones de esta lista se hicieron con herramientas externas que **no se han añadido al proyecto** para no introducir dependencias; el único control automático es el *status* de build de Vercel.

Requisitos: Node ≥ 22.23.4, pnpm 10 (`corepack enable`), navegador Chromium (Playwright). En cada PR:

1. **Instalación reproducible**: `pnpm install --frozen-lockfile`.
2. **Build**: `pnpm build` sin errores ni avisos nuevos.
3. **Tipos**: `astro check` (requiere `@astrojs/check` y **TypeScript 6**; con TypeScript 7 no funciona). Para no añadir dependencias al proyecto, ejecutarlo en una copia temporal: `git archive HEAD | tar -x -C /tmp/copia && cd /tmp/copia && pnpm install && pnpm add -D @astrojs/check typescript@6 && pnpm exec astro check`. Esperado: 0 errores.
4. **Navegador** (script del §12): escritorio 1280×800 y móvil 375×740, temas claro/oscuro, tema elegido distinto al del sistema, sin JS y con movimiento reducido. Esperado: 0 errores de consola, 0 peticiones fallidas, `<h1>` con "Roberto Cano Estévez" **también sin JS**, 0 bloques invisibles sin JS, sin desbordamiento horizontal.
5. **axe-core** con todo el contenido visible: 0 violaciones `serious`/`critical` (A1, A2) y 0 `image-redundant-alt`.
6. **Menú al hacer scroll** (tras el PR-02): `document.querySelector('#header-nav').getAnimations().length === 1` en el **build de producción** y fondo distinto de transparente tras 600 px de scroll, en ambos temas.
7. **Rutas** (tras el PR-05): `/` 200, `/sitemap.xml` 200 con `<loc>https://robertcanoe.dev/</loc>`, `/robots.txt` 200, `/no-existe` **404** con la página 404 (con `pnpm preview`).
8. **Lighthouse** (móvil y escritorio) contra el build: no empeorar ninguna categoría respecto a la línea base (§1).
9. **Docker** (PR-08): `docker compose up --build` y `curl -I http://localhost:4321/` → 200.
10. **Producción** (después de fusionar, propietario): revisar el *preview deployment* de Vercel de cada PR; tras el PR-05/10, `curl -I https://robertcanoe.dev/no-existe` → 404 y presencia de las cabeceras de seguridad.
11. **Espacios** (tras el PR-12): `node scan-espacios.mjs dist/index.html` y `dist/404.html` sin coincidencias (script en el §12) y leer el texto renderizado de "Sobre mí" (`innerText`): ninguna palabra pegada a un enlace o a un énfasis.

---

## 10. Criterios para considerar cada tarea terminada

Generales para **todos** los PRs: build y `astro check` sin errores; 0 errores de consola; capturas revisadas en claro/oscuro y escritorio/móvil; ningún cambio visual no descrito en el PR; commit con mensaje descriptivo.

| PR | Criterio específico de "terminado" |
|---|---|
| 01 | `grep -rn "Programador de Sistemas\|Desarrollador web\|Experiecia\|Full-Stack · Software OT" src/` sin resultados; el puesto "Ingeniero de Sistemas SCADA" aparece en Hero, Experiencia, Sobre mí, JSON-LD y descripciones; no se ha añadido ninguna responsabilidad, tecnología o fecha que no esté documentada. |
| 02 | En el build de producción el menú tiene 1 animación activa y tras el scroll muestra la píldora (claro: gris con borde; oscuro: translúcido con sombra) también cuando el tema elegido no coincide con el del sistema. |
| 03 | Sin JS: Hero, Experiencia y Proyectos visibles y `<h1>` con el nombre. Con movimiento reducido: todo visible sin animación. Con JS normal: mismas animaciones que antes. Ningún `<script>` dentro de `<h1>`. Sin `ClientRouter`. Sin parpadeo de tema al cargar con el tema contrario al del sistema. |
| 04 | axe: 0 `color-contrast`, 0 `image-redundant-alt`; BrewScada sin botón "Ver demo"; columna de experiencia en móvil ≥ 280 px de ancho. |
| 05 | No hay función serverless (`dist/` estático); `/no-existe` → 404; `pnpm preview` funciona; `vercel.json` válido; el *preview deployment* de Vercel muestra el sitio y responde 404 en rutas inexistentes. |
| 06 | Sin `@astrojs/tailwind`; CSS generado equivalente (mismas reglas de utilidades); capturas idénticas a las del PR anterior; `pnpm audit` sin `postcss`. |
| 07 | Sin `framer-motion` ni `AnimatedSection`; `astro check` sin *hints* de imports sin usar; sin `undefined` en el HTML; una sola copia de la foto de perfil. |
| 08 | `docker compose up --build` arranca y sirve en `http://localhost:4321`. |
| 09 | `og:image` absoluta a un PNG 1200×630 que existe; `og:image:width/height/alt`; manifest con PNG 192/512; validación de metadatos sin errores. |
| 10 | Navegación completa (tema, animaciones, enlaces) sin violaciones CSP en consola; `<meta http-equiv="content-security-policy">` presente. |
| 11 | README fiel al estado final; este documento con la tabla de ejecución actualizada. |
| 12 | El escaneo de espacios (§12) no devuelve coincidencias en `dist/index.html` ni en `dist/404.html`, y el texto renderizado de "Sobre mí" no tiene palabras pegadas a etiquetas. |

---

## 11. Decisiones pendientes del propietario

1. **CV en PDF**: regenerarlo con el puesto actual (no se puede editar desde el código) y decidir si mantener el teléfono en un PDF público.
2. **Fecha de inicio** del puesto de Ingeniero: se mantiene "Junio 2026" (documentada en el commit `24be4f8`). Si el cambio de "Programador" a "Ingeniero" tuvo otra fecha, indicarla.
3. **Retardos de animación del Hero** (P2-15): acortarlos mejora el LCP pero cambia el ritmo de la entrada.
4. **Protección de `main`** (P2-12) exigiendo el *status* de Vercel.
5. **Dominio del Museo**: confirmar que `museoetnologico.es` vuelve a resolver tras la propagación DNS y activar la renovación automática.
6. **Merge y despliegue**: los PRs se entregan como ramas locales; nada se ha publicado ni fusionado. *(Estado actual: fusionado en `main`; ver §13.5 y §13.7.)*

---

## 12. Anexo: comandos y script de validación

```bash
# Instalar y compilar
pnpm install --frozen-lockfile && pnpm build

# Servir el resultado
pnpm preview            # tras el PR-05 (salida estática en dist/)

# Comprobaciones rápidas
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:4321/no-existe     # 404 tras el PR-05
curl -s http://localhost:4321/ | grep -c "Ingeniero de Sistemas SCADA"     # >= 1 tras el PR-01
```

Script mínimo de navegador (requiere `playwright` y `axe-core` instalados **fuera** del proyecto, p. ej. en una carpeta temporal):

```js
// uso: node check.mjs http://localhost:4321/
import { chromium } from "playwright";
import fs from "node:fs";
import { createRequire } from "node:module";
const axeSrc = fs.readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const url = process.argv[2];
const b = await chromium.launch();
for (const [name, opts] of Object.entries({
  claro: { colorScheme: "light" }, oscuro: { colorScheme: "dark" },
  sinJS: { javaScriptEnabled: false }, reducido: { reducedMotion: "reduce" },
  movil: { viewport: { width: 375, height: 740 }, isMobile: true },
})) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, ...opts });
  const p = await ctx.newPage(); const errores = [];
  p.on("console", (m) => m.type() === "error" && errores.push(m.text()));
  p.on("pageerror", (e) => errores.push(String(e)));
  await p.goto(url); await p.waitForTimeout(4500);
  const r = await p.evaluate(() => ({
    h1: document.querySelector("h1")?.innerText.trim(),
    scriptEnH1: !!document.querySelector("h1 script"),
    invisibles: [...document.querySelectorAll("[data-fade-in]")].filter((e) => getComputedStyle(e).opacity === "0").length,
    overflow: document.documentElement.scrollWidth - innerWidth,
  }));
  await p.evaluate(() => scrollTo(0, 700)); await p.waitForTimeout(600);
  r.animacionesMenu = await p.evaluate(() => document.querySelector("#header-nav")?.getAnimations().length);
  if (opts.javaScriptEnabled !== false) {
    await p.addStyleTag({ content: "[data-fade-in]{opacity:1!important;transform:none!important}" });
    await p.addScriptTag({ content: axeSrc });
    r.axe = await p.evaluate(async () => (await axe.run()).violations.map((v) => `${v.impact} ${v.id} (${v.nodes.length})`));
  }
  console.log(name, JSON.stringify({ ...r, errores }));
  await ctx.close();
}
await b.close();
```

Para contrastes sobre fondos con degradado, axe marca los nodos como "incompletos": muestrear el color real del fondo (captura de pantalla) y calcular la relación con la fórmula WCAG.

Escaneo de espacios perdidos junto a etiquetas en línea (PR-12). Control negativo: sobre el HTML publicado antes del PR-12 devuelve 4 coincidencias (las del texto de "Sobre mí" y la insignia anterior del Hero); sobre el árbol corregido, 0.

```js
// Busca espacios perdidos junto a etiquetas en línea (Astro 7 los elimina si van con un salto de línea).
// Uso: node scan-espacios.mjs dist/index.html
import { readFileSync } from "node:fs";
const INLINE = "a|span|strong|em|b|i|u|code|time|abbr|mark|small|sup|sub|svg|img|kbd|label|button|br";
const html = readFileSync(process.argv[2], "utf8");
const body = html.match(/<body[\s\S]*<\/body>/)[0].replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
const re = new RegExp(`([\\p{L}\\p{N}¿¡,.;:)])(<(?:${INLINE})\\b[^>]*>)|(</(?:${INLINE})>)([\\p{L}\\p{N}(¿¡])`, "gu");
let n = 0;
for (const m of body.matchAll(re)) {
  const ctx = body.slice(Math.max(0, m.index - 35), m.index + m[0].length + 35).replace(/\s+/g, " ");
  if (/<\/svg>|<\/span>Actual/.test(ctx)) continue; // iconos e insignias dentro de contenedores flex con gap
  n++; console.log("·", ctx.slice(0, 150));
}
console.log(`${process.argv[2]}: ${n} coincidencias`);
process.exitCode = n ? 1 : 0;
```

---

## 13. Estado de ejecución y resultados

> Se completó en el PR-11 (16-12-2026). Las secciones 1–12 describen la auditoría y el plan **previos a la implementación**; esta sección recoge lo que realmente se hizo, las desviaciones y lo que no se ha podido comprobar.
> El trabajo se hizo en ramas locales apiladas `audit/NN-…` (cada una parte de la anterior) y se entregó como un único PR (#21, rama `claude/sharp-galileo-chy3mm`), fusionado en `main` el 16-12-2026 con un *merge commit* (`71cf0c4`). Resultado de la fusión: [§13.7](#137-fusión-y-verificación-en-producción).

### 13.1 Ramas, commits y validación

Validación en Chromium con Playwright (compilación de producción servida en local) salvo que se indique otra cosa.

| PR | Rama · commit | Cambios | Resultado de la validación |
|---|---|---|---|
| 00 | `audit/00-plan` · `83bd737` | este documento | — |
| 01 | `audit/01-info-profesional` · `69b55fd` | 8 archivos (+37 −33) | Build OK. Título, descripción y JSON-LD con "Ingeniero de Sistemas SCADA" y `worksFor` Indra Group. El `grep` de textos obsoletos en `src/` (criterio del §10) no devuelve nada. Desaparece el aviso de axe `label-content-name-mismatch`. |
| 02 | `audit/02-menu-scroll` · `4fea806` | 1 archivo (+53 −27) | En producción el menú tiene 1 animación activa; tras el scroll muestra la píldora (gris con borde en claro, translúcida con sombra en oscuro) también cuando el tema elegido difiere del del sistema. El bloque de reserva (`@supports not`) se simuló en ambos temas. |
| 03 | `audit/03-animaciones-progresivas` · `c46ff32` | 6 archivos (+270 −210); nuevo `src/scripts/animations.ts` | El `<h1>` contiene "Roberto Cano Estévez" ya en el HTML y sin `<script>` dentro. Sin JS: 0/13 bloques invisibles (antes 13/13). Movimiento reducido: 0/13 (antes 7/13). Con JS normal: escritura h1 → subtítulo, 13/13 visibles tras el scroll, escala al pasar el ratón. Con JS lento (4,5 s) o GSAP bloqueado: a los 3 s se muestra todo, sin errores. El tema solo se guarda al pulsar el botón y persiste al recargar. |
| 04 | `audit/04-accesibilidad-responsive` · `2b4c5b5` | 4 archivos (+68 −56) | axe: 0 violaciones en todos los escenarios. Contraste sobre el fondo real (muestreo de píxeles) de 104 textos a 375, 768 y 1280 px: mínimo 4,57 (claro) y 5,17 (oscuro), 0 fallos. Columna de experiencia en móvil: de 210 a 290 px, sin desbordamiento. BrewScada solo tiene "Código"; los demás, "Ver demo" y "Código". |
| 05 | `audit/05-sitio-estatico` · `34d3672` | 6 archivos (+102 −1000) | `dist/` con `index.html`, `404.html` y `sitemap.xml`; sin función serverless. `pnpm preview`: `/` 200 y `/no-existe` 404. `pnpm audit`: de 32 a 7 avisos. `vercel.json` es JSON válido (**no verificado en Vercel**). |
| 06 | `audit/06-tailwind-postcss` · `e127e6f` | 6 archivos (+44 −162) | La salida del build es **idéntica byte a byte** a la del PR-05. Instalación sin avisos de *peer dependencies*. `pnpm audit`: de 7 a 3. |
| 07 | `audit/07-limpieza` · `e88f361` | 6 archivos (+4 −59) | La salida solo cambia en `index.html` y `404.html` (3 clases `undefined` y el texto del pie). `astro check`: 0 errores, 0 avisos, 0 *hints*. |
| 08 | `audit/08-docker` · `4315c28` | 4 archivos (+19 −14) | Imagen construida (Node 22, pnpm 10.28.0 por Corepack). `docker run -p`: 200. `docker compose up`: 200, los cambios en `src/` se ven en caliente y `public/` se sirve. Imágenes de prueba eliminadas. **Docker Desktop (Windows/macOS) no verificado.** |
| 09 | `audit/09-seo-social` · `2923181` | 4 archivos (+98 −6); nuevos `public/og-image.png` y `scripts/og-image.html` | Las URL de iconos, manifest, `og:image` e imagen del JSON-LD devuelven 200 con el tipo correcto; manifest y JSON-LD válidos. **Vistas previas en redes sociales no verificadas.** |
| 10 | `audit/10-csp` · `0f09e54` | 2 archivos (+35 −17) | 0 violaciones CSP (evento `securitypolicyviolation`) en claro, oscuro, móvil, movimiento reducido y 404, con scroll, hover, cambio de tema y recarga. Control negativo: se bloquean un script inline inyectado (`script-src-elem`) y una imagen externa (`img-src`). Cada script inline tiene su *hash* en la política. |
| 11 | `audit/11-docs` · último commit de la rama | `README.md` (nuevo) y este documento | Árbol final: `pnpm install --frozen-lockfile` y `pnpm build` correctos; `astro check` 0/0/0; validación en navegador sin errores de consola ni peticiones fallidas; `pnpm audit` con 3 avisos moderados. |
| 12 | `audit/12-espacios-sobre-mi` · último commit de la rama | `AboutMe.astro`, `README.md` y este documento | Build y `astro check` 0/0/0; validación en navegador idéntica (0 errores, 0 violaciones axe). El texto renderizado de "Sobre mí" se lee bien ("…trabajo como Ingeniero de Sistemas SCADA en Indra Group…", "…Gran Capitán y realicé prácticas en Deuser Indra Group…"). Escaneo de espacios: 0 coincidencias en `index.html` y `404.html`. |
| 13 | `audit/13-decisiones` · último commit de la rama | este documento | Solo documentación: decisiones del propietario del 16-12-2026 (§13.5). |

Código y configuración de toda la pila respecto a `main` (`294501e`), sin contar `README.md` ni este documento: 29 archivos, +713 −1564 líneas; sin `pnpm-lock.yaml`, 28 archivos, +629 −407.

### 13.2 Desviaciones respecto al plan

1. **PR-01**: "Estévez" (P2-10) se aplicó ya en el PR-01 (título, metadatos, JSON-LD y pie en el PR-07); el `site.webmanifest` se corrigió en el PR-09.
2. **PR-02**: se añadió un bloque `@supports not (animation-timeline: scroll())` que deja la píldora fija en navegadores sin animaciones por scroll (con el CSS minificado original la declaración era inválida y el menú quedaba transparente). Solo se ha simulado en Chromium.
3. **PR-03**: en lugar de `sr-only` más una copia `aria-hidden` (P1-3), el texto completo está en el HTML dentro de `.tw-typed` y el script solo lo divide en parte escrita y resto (`.tw-rest`); el cursor es un pseudoelemento CSS. El resultado accesible es el mismo (el `<h1>` siempre contiene el texto completo). La etiqueta fija del botón de tema es "Modo oscuro" (el plan decía "Tema oscuro"). Extras no planificados: el botón de tema se oculta sin JS (no funcionaría), una regla `@media print` que muestra los bloques y una guarda para no cargar GSAP en páginas sin elementos animados (la 404).
4. **PR-04**: los grises pasan a `gray-600` y el azul de enlaces en oscuro a `blue-400`, no a `gray-500`/`blue-500` como decía el plan: el muestreo sobre el fondo real dio 4,42–4,50 con `gray-500` y 4,49 con `blue-500` en oscuro, justo por debajo de 4,5.
5. **PR-06**: los estilos globales **se quedan en `Layout.astro`** (`<style is:global>`) en vez de moverse a `global.css`, para que la salida sea idéntica y el cambio mínimo. `global.css` contiene solo las 3 directivas `@tailwind` (su contenido anterior era código muerto que rompía el build).
6. **PR-07**: **no se ha eliminado** `public/roberto_optimizada.webp` (3 KB): podría estar enlazada desde fuera (perfiles, caches, CV). Decisión del propietario (§13.5).
7. **PR-10**: `security.csp` no hashea los `<script is:inline>`, así que el script del `<head>` se guarda en una constante y su SHA-256 se registra con `Astro.csp.insertScriptHash` (Web Crypto). Se añadieron directivas explícitas (`default-src 'self'`, `img-src 'self'`, `font-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`). Al ser un sitio estático la CSP se entrega por `<meta>`, donde `frame-ancestors`, `report-uri` y `sandbox` no funcionan: por eso el anti-incrustación va en `X-Frame-Options` (`vercel.json`). El build muestra el aviso de Astro "Shiki … not compatible with CSP": es inocuo (el sitio no usa Markdown ni `<Code>`).
8. **PR-12 (hallazgo tardío)**: la revisión visual de la captura final mostró que "Sobre mí" perdía espacios (C10). No lo habían detectado ni la auditoría inicial ni las comprobaciones automáticas (axe, Lighthouse y la CSP no miran los espacios) y **ya ocurre en producción**; se corrigió en un PR aparte y pequeño. La versión del PR-01 tenía además la frase de sistemas industriales con rayas que, sin el espacio, quedaba "industriales —SCADA, … S7 —, conectando"; se sustituyeron por paréntesis.
9. **No implementado**: P2-11 (optimizar imágenes de proyectos con `astro:assets`, opcional), P2-15 (retardos del Hero: decisión de diseño) y los P3. P1-11 (CV) y P2-12 (protección de `main`) no se pueden hacer desde el código.

### 13.3 Antes y después

| Aspecto | Antes (`294501e`) | Después (`audit/11-docs`) |
|---|---|---|
| Puesto actual | "Programador de Sistemas SCADA", Hero "Desarrollador Full-Stack · Software OT", JSON-LD "Desarrollador web" | "Ingeniero de Sistemas SCADA" en Hero (subtítulo e insignia "Actualmente en Indra Group"), Experiencia, Sobre mí, título, descripciones y JSON-LD (`jobTitle`, `worksFor`) |
| Menú del scroll en producción | transparente e ilegible sobre el contenido | píldora correcta en claro y oscuro |
| Sin JavaScript | 13/13 bloques invisibles; `<h1>` vacío con un `<script>` dentro | 0/13 invisibles; `<h1>` con el nombre |
| Movimiento reducido | 7/13 bloques invisibles | 0/13 |
| URL inexistente | `302 → /` (soft-404) | 404 real con `noindex` |
| Despliegue | función serverless por visita | HTML estático |
| JS de cliente (medido con `gzip -9`) | 50,8 KB (`ClientRouter`, GSAP, ScrollTrigger) | 46,4 KB (GSAP y ScrollTrigger cargados bajo demanda) |
| `pnpm audit` | 32 avisos (8 moderados, 24 altos) | 3 moderados (`css-what` vía `astro > svgo`, solo en compilación) |
| `astro check` | 0 errores, 0 avisos, 3 *hints* | 0, 0, 0 |
| axe-core | contraste, `label-content-name-mismatch`, `image-redundant-alt` | 0 violaciones |
| Lighthouse local, sin compresión (rendimiento / accesibilidad / buenas prácticas / SEO) | móvil 95 / 95 / 100 / 100; escritorio 100 / 95 / 100 / 100 | móvil 97 / 100 / 100 / 100 (LCP 2,5 s, TBT 10 ms, CLS 0,005); escritorio 100 / 100 / 100 / 100 |
| Cabeceras | solo `strict-transport-security` | `vercel.json` con 4 cabeceras y caché inmutable de `/_astro/*`, más CSP por `<meta>` (verificado en producción, §13.7) |
| `og:image` | SVG (no admitido por las redes) | PNG 1200×630 (251 KB) con tamaño y `alt` |
| Docker | no arrancaba | arranca y sirve en `http://localhost:4321` (verificado en Linux) |
| Dependencias | `@astrojs/vercel`, `@astrojs/tailwind` y `framer-motion` | las tres eliminadas; `postcss` y `autoprefixer` como dependencias de desarrollo |
| Documentación | sin README | `README.md` verificado contra el estado real |
| Texto de "Sobre mí" | 3 espacios perdidos en producción ("Gran Capitány he completado prácticas enDeuser…", "industriales:SCADA") | texto correcto; escaneo del HTML sin coincidencias |

El LCP móvil sigue condicionado por el retardo de 1,5 s del párrafo del Hero (P2-15, pendiente).

### 13.4 No verificado y limitaciones

- **Navegadores**: solo Chromium. No se han probado Firefox, Safari/WebKit ni móviles reales (animación del menú por scroll, `@supports`, `color-scheme`, GSAP).
- **Preview de Vercel de la rama**: está protegido por el inicio de sesión de Vercel y no se pudo abrir desde la sesión; se comprobó directamente la producción justo después de fusionar (§13.7). Los ajustes del proyecto de Vercel que no se ven desde fuera (directorio de salida, versión de Node) no se han revisado, aunque el build y el despliegue terminaron bien.
- **Redes sociales**: no se han visto las vistas previas de LinkedIn, X o Facebook (hay que usar sus depuradores tras el despliegue).
- **Docker Desktop** en Windows y macOS: en Linux funciona; allí el montaje del código puede necesitar sondeo de archivos para el *hot reload*.
- **Lectores de pantalla** (NVDA, VoiceOver, TalkBack): solo se ha pasado axe-core, que no cubre todo.
- **Lighthouse**: medido con un servidor local sin compresión ni CDN; no equivale a producción.
- **Fecha de inicio** del puesto ("Junio 2026"): se mantiene la que ya figuraba, no se puede comprobar desde el código.
- **Revisión de contenido**: no se ha pasado un corrector ortográfico automático; el texto se revisó leyendo los componentes y el texto renderizado (también el de la página 404). El defecto de los espacios (C10) pasó desapercibido hasta la revisión visual final, así que conviene una última lectura del *preview* antes de fusionar.

### 13.5 Pendiente y decisiones del propietario

**Decidido por el propietario (16-12-2026)**

- **CV en PDF** (P1-11): se deja como está. No se aplica.
- **Protección de `main`** (P2-12): no se activa por ahora. Es opcional (exigir el *status* de Vercel antes de fusionar).
- **Fecha "Junio 2026"** del puesto actual: se mantiene. La fijó el propietario en el commit `24be4f8` (julio de 2026); no se ha podido comprobar que sea la fecha en que empezó con el título de Ingeniero.
- **Retardos del Hero** (P2-15), **imagen duplicada** `public/roberto_optimizada.webp` y **optimización de imágenes de proyectos** (P2-11): sin cambios.
- **Publicación**: el propietario autorizó subir la rama `claude/sharp-galileo-chy3mm`, abrir el PR #21 y fusionarlo en `main` (16-12-2026). Las ramas `audit/NN` quedaron solo en local.

**Pendiente**

1. **Opcionales**: P2-11 (imágenes), P3-1 (`ProjectCard.astro`), P3-3 (Tailwind 4), P3-4 (enlace "Saltar al contenido"), P3-7 (idiomas) y P3-9 (`engines.node`), y P3-11 (nuevo): incorporar `astro check` y un flujo de GitHub Actions con `pnpm build`, porque el repositorio no tiene linter ni pruebas automáticas (§9).
2. **Riesgo aceptado**: los 3 avisos de `css-what` están en una herramienta de compilación y no tienen arreglo en la versión que fija `svgo`; Dependabot abrirá el PR cuando exista.
3. **Dominio del Museo** (P3-10): comprobar que `museoetnologico.es` resuelve y activar la renovación automática.
4. **Limpieza de ramas**: la rama `claude/sharp-galileo-chy3mm`, ya fusionada, se puede borrar desde la página del PR (el entorno donde se hizo el trabajo no puede borrar ramas remotas).

### 13.6 Cómo se fusionó

Se abrió un único PR (#21) desde `claude/sharp-galileo-chy3mm` y se fusionó con *merge commit*, que conserva los 14 commits (uno por cambio lógico) y permite deshacerlo todo con `git revert -m 1 71cf0c4`. Con *squash* se habría perdido el historial por cambio.

### 13.7 Fusión y verificación en producción

El PR #21 (`claude/sharp-galileo-chy3mm` → `main`, 14 commits) se fusionó el 16-12-2026 con el *merge commit* `71cf0c4`. Antes de fusionar, el check de Vercel de la rama estaba en verde y GitHub marcaba el PR como limpio (`clean`). El *preview* de la rama está protegido por el inicio de sesión de Vercel, así que no se pudo abrir antes de fusionar; la comprobación se hizo en producción justo después del despliegue:

| Comprobación en `robertcanoe.dev` | Resultado |
|---|---|
| Despliegue de Vercel del commit de fusión | correcto ("Deployment has completed", entorno Production) |
| Cabeceras de `/` | `x-content-type-options: nosniff`, `referrer-policy: strict-origin-when-cross-origin`, `x-frame-options: DENY` y `permissions-policy: camera=(), microphone=(), geolocation=()`; `cache-control: public, max-age=0, must-revalidate` |
| `/no-existe` | 404 con la página 404 y `noindex, nofollow` |
| `/_astro/*.css` | `cache-control: public, max-age=31536000, immutable` |
| Recursos | `og-image.png` (image/png), sitemap (`lastmod` 2026-12-16), `robots.txt`, manifest, iconos, favicon y CV: todos 200 |
| Contenido | título, descripción, `og:image`, canonical y JSON-LD (`jobTitle`, `worksFor`) correctos; sin "Experiecia" ni "Programador de Sistemas"; escaneo de espacios: 0 coincidencias; meta CSP presente |
| Navegador (Chromium) | CSP: 0 violaciones en 5 escenarios, y el control negativo bloquea un script inyectado y una imagen externa; axe: 0 violaciones; 0 errores de consola y 0 peticiones fallidas; menú correcto en ambos temas; sin JS 0/13 bloques invisibles; con movimiento reducido 0/13 |
| Alertas de Dependabot | 3 abiertas (`css-what`); antes 31 |

Sigue sin comprobarse lo indicado en §13.4 (Firefox, Safari, móviles reales, vistas previas en redes, Docker Desktop, lectores de pantalla). Los datos de Lighthouse siguen siendo los medidos en local.
