# Plan de mejora visual — mi-portfolio (robertcanoe.dev)

> **Sitio**: https://robertcanoe.dev · **Repositorio**: `robertcanoe/mi-portfolio` · **Rama base validada**: `main` @ `0a3fcb2` («Seguridad: forzar css-what 8.1.0 (#23)») · **Fecha**: 17-12-2026.
> Documento pensado para que otra persona o modelo lo ejecute **al pie de la letra** sin repetir la investigación. Sigue el formato de `AUDIT_AND_IMPROVEMENT_PLAN.md`, con más detalle: cada PR lleva el código exacto, las zonas que deben cambiar y las que deben quedar idénticas, y las cifras esperadas.
> **Dirección elegida por el propietario**: «B · Refresco técnico» (§3), más tres cambios de texto que aprobó y el texto de su perfil de LinkedIn en la entrada de Indra (PR de contenido separados, §7.4).
> **Método**: compilación local servida con `pnpm preview` y examinada en Chromium (Playwright) de 320 a 1536 px, en claro y en oscuro, sin JavaScript y con movimiento reducido. Medidas automáticas: axe-core; contraste sobre el fondo real, muestreando píxeles; tamaños, huecos y objetivos táctiles; foco de teclado; desplazamientos de diseño; Lighthouse. Además: revisión visual de las capturas, entrevista con el propietario, dos prototipos desechables (A y B) y elección del propietario.
> **Verificado**:
> - Todo el código del §7 se ha aplicado PR a PR en una copia desechable de `main`, con la verificación completa de cada uno de los 19 estados (§9). Las tablas «Resultado esperado» salen de ese ensayo.
> - Después, este mismo documento se aplicó de forma automática (`aplicar-plan.py`, §12) sobre otra copia limpia, PR a PR. Las 18 huellas y el árbol final coinciden con los del ensayo, y `verificar-pr.sh` dio sobre esa copia las mismas cifras y capturas que el ensayo en `main` y en el PR-18, salvo unos 50 ms en un tiempo de la entrada (§10).
>
> **No verificado**: Firefox y Safari/WebKit, móviles reales, lectores de pantalla, el *preview* de Vercel y producción. Lighthouse se midió en local, sin compresión ni CDN.
> **Privacidad**: el nombre completo y el correo del propietario no aparecen en este documento. En el código se escriben como `__NOMBRE__`, `__CORREO__` y `__RUTA_CV__`: quien ejecute el plan conserva los valores que ya hay en el código (§0.2).

---

## Índice

0. [Instrucciones para quien ejecute el plan](#0-instrucciones-para-quien-ejecute-el-plan)
1. [Estado visual actual](#1-estado-visual-actual)
2. [Diagnóstico](#2-diagnóstico)
3. [Dirección elegida y tokens](#3-dirección-elegida-y-tokens)
4. [Cambios y prioridades](#4-cambios-y-prioridades)
5. [Qué no se toca y fuera de alcance](#5-qué-no-se-toca-y-fuera-de-alcance)
6. [Archivos que se modificarán](#6-archivos-que-se-modificarán)
7. [PRs con los pasos exactos](#7-prs-con-los-pasos-exactos)
8. [Dependencias](#8-dependencias)
9. [Pruebas y verificación](#9-pruebas-y-verificación)
10. [Criterios de finalización](#10-criterios-de-finalización)
11. [Decisiones del propietario](#11-decisiones-del-propietario)
12. [Anexo: herramientas](#12-anexo-herramientas)
13. [Resultados de la ejecución](#13-resultados-de-la-ejecución)

---

## 0. Instrucciones para quien ejecute el plan

### 0.1 Reglas del propietario (se aplican a todo el trabajo)

- No hagas commits ni PRs remotos sin su autorización. Commits locales: sí. Subir ramas, abrir PRs y fusionar: solo cuando el propietario lo pida expresamente en el chat.
- Usa una rama independiente para cada conjunto lógico de cambios (aquí, una por PR: §0.3) y no hagas *merge* automáticamente.
- Respeta las tecnologías y la arquitectura existentes salvo que exista una razón técnica justificada para cambiarlas.
- No reescribas proyectos enteros cuando baste con corregir partes concretas.
- No elimines funcionalidades existentes sin justificarlo.
- No introduzcas dependencias innecesarias (este plan no añade ninguna: §8).
- No inventes información personal o profesional.
- No modifiques configuraciones sensibles ni secretos.
- No ocultes errores de compilación o de pruebas.
- Si no puedes comprobar algo, indícalo expresamente (§13.4).
- Evita cambios innecesarios: nada de cambiar algo que ya funciona por usar otra tecnología o seguir una moda.
- **Si algo no coincide con el plan, para y pregunta** (lista en §0.4).

### 0.2 Privacidad (estricta) y cómo comprobarla

- **Nombre completo y correo** del propietario: no van en documentos, mensajes de commit ni descripciones de PR, aunque aparezcan en el código o en las capturas. Escribe «el propietario».
  - En los bloques de código de este plan van como `__NOMBRE__` y `__CORREO__`, y la ruta del CV como `__RUTA_CV__`.
  - Al aplicar un paso que los contiene, pon los valores que ya hay en el código:
    - `__NOMBRE__`: el `alt` de la foto en `src/components/Hero.astro`.
    - `__CORREO__`: el texto tras `mailto:` en ese mismo archivo.
    - `__RUTA_CV__`: el `href` que empieza por `/assets/docs/`.
  - `aplicar-plan.py` (§12) lo hace solo.
  - No copies esos valores en ningún texto.
- **CV en PDF** (`public/assets/docs/`): no lo abras para copiar su contenido, no lo reproduzcas y no lo modifiques. El enlace «Ver CV» se mantiene.
- **Atribución**: las líneas de atribución de commits y de PRs son las que indique el entorno de **tu** sesión. No copies las de otra sesión (en los mensajes de commit de este plan aparecen como un marcador).
- **Secretos y configuración sensible**: no toques variables de entorno, tokens ni ajustes de Vercel o del dominio. Este plan no modifica `vercel.json`, `astro.config.mjs`, `package.json` ni `pnpm-lock.yaml`.
- **Identidad de Git**: usa la que tenga configurada el entorno. Si contiene el nombre o el correo del propietario, para y pregunta antes del primer commit.

Comprobación (desde la raíz del repositorio; ejecutarla tras cada PR y al final):

```bash
# a) Ningún marcador sin rellenar en el código (debe imprimir OK)
grep -rn "__NOMBRE__\|__CORREO__\|__RUTA_CV__" src/ && echo "MAL: marcador sin rellenar" || echo "OK"
# b) Nombre y correo, leídos del código sin escribirlos: 0 en el plan y 0 en los mensajes de commit
NOMBRE=$(grep -o 'alt="[^"]*"' src/components/Hero.astro | head -1 | cut -d'"' -f2)
CORREO=$(grep -o 'mailto:[^"]*' src/components/Hero.astro | cut -d: -f2)
grep -c -- "$NOMBRE" DESIGN_IMPROVEMENT_PLAN.md; grep -c -- "$CORREO" DESIGN_IMPROVEMENT_PLAN.md
git log design/00-plan..HEAD --format=%B | grep -c -e "$NOMBRE" -e "$CORREO"
# c) El CV no cambia y el enlace sigue (vacío y 1)
git diff --stat 0a3fcb2 -- public/assets/docs
grep -c 'href="/assets/docs/' src/components/Hero.astro
# d) Configuración y dependencias intactas (vacío)
git diff --stat 0a3fcb2 -- vercel.json astro.config.mjs package.json pnpm-lock.yaml
```

### 0.3 Cómo aplicar cada PR

1. Parte de `design/00-plan` (que es `main` @ `0a3fcb2` más este documento), con `git status` limpio.
2. Prepara las herramientas del §12 en una carpeta **fuera del repositorio** (variable `V`) y toma la línea base: `bash "$V/verificar-pr.sh" 00`.
3. Para cada PR, en orden (01 → 18):
   1. Crea la rama del PR desde la anterior: `git switch -c design/NN-… design/(NN-1)-…`. Las ramas quedan apiladas, como en la auditoría (`audit/NN-…`).
   2. Aplica los pasos **literalmente**: a mano, o con `python3 "$V/aplicar-plan.py" DESIGN_IMPROVEMENT_PLAN.md NN`. El script comprueba cada sustitución antes de escribir.
   3. Haz **un commit** con el mensaje del PR (asunto, cuerpo y las líneas de atribución de tu entorno).
   4. Comprueba la **huella del árbol**: `git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js` debe dar los tres valores del PR. Son independientes de autor y fecha; con finales de línea LF coinciden byte a byte.
   5. Pasa la verificación: `bash "$V/verificar-pr.sh" NN` (§9.1) y las comprobaciones propias del PR. Compara con «Resultado esperado».
   6. Anota el resultado en el §13.
4. No hagas *push*, ni PR, ni *merge*. Al terminar, entrega al propietario el resumen del §13 y espera instrucciones.

### 0.4 «Si algo no coincide con el plan, parar y preguntar»: qué cuenta como «no coincide»

Para y pregunta al propietario (sin improvisar una alternativa) si:

1. `design/00-plan` no parte de `0a3fcb2`, `main` tiene commits nuevos que tocan `src/`, `public/` o `tailwind.config.js`, o `git status` no está limpio.
2. Un texto que hay que sustituir no aparece exactamente las veces indicadas, o el marcador de un paso «desde» no aparece exactamente una vez (`aplicar-plan.py` lo indica con «NO COINCIDE»).
3. La huella del árbol tras un PR no es la indicada.
4. `pnpm build` falla o muestra avisos distintos del ya conocido de Shiki y CSP:
   - texto del aviso: `[WARN] [config] Shiki syntax highlighting uses inline styles that are not compatible with Content Security Policy (CSP)…`;
   - es inocuo (§13.2 de la auditoría) y aparece una vez por compilación.
5. `check.mjs` muestra cualquier incidencia:
   - violaciones de axe, de CSP, errores de consola o peticiones fallidas;
   - bloques invisibles o desbordamiento horizontal;
   - `<h1>` sin el texto completo;
   - el botón de tema visible sin JS;
   - animaciones infinitas con movimiento reducido;
   - un número de animaciones del menú distinto de 1.
6. Una zona que debe quedar idéntica tiene píxeles distintos, o una que debe cambiar no cambia (§9.1).
7. Una cifra queda peor que en «Resultado esperado» (las bajadas que el propio PR anuncia y explica, como la del menú en el PR-06, no cuentan; en las de tiempo se aceptan hasta 0,15 s en la entrada y 0,003 en el CLS, §7). En particular:
   - contraste por debajo de 4,5:1 (texto normal) o de 3:1 (texto grande e interfaz);
   - texto de menos de 16 px en móvil tras el PR que lo corrige;
   - un objetivo táctil de menos de 24 px;
   - foco poco visible (< 1) en un elemento que el plan da por corregido;
   - CLS mayor que el anterior;
   - una puntuación de Lighthouse por debajo de la de `main`.
8. Para aplicar un paso harías falta algo que el plan no dice:
   - cambiar otro texto, fecha, cargo, proyecto o enlace;
   - tocar un archivo que no está en el §6;
   - añadir una dependencia;
   - abrir o modificar el CV.
9. Falla cualquier comprobación de privacidad del §0.2.
10. Ves en las capturas algo raro que este plan no describe: solapes, cortes, textos pegados, saltos, colores distintos de los indicados.

---

## 1. Estado visual actual

`main` @ `0a3fcb2`, compilación local, Chromium, movimiento reducido para las capturas (estado final de las animaciones).

### 1.1 Qué se ve hoy

Página única con fondo en degradado radial: lavanda sobre `gray-50` en claro y azul marino que se apaga en `gray-950` en oscuro. De arriba abajo:

- **Menú fijo** en forma de píldora: Experiencia, Proyectos, Sobre mí y el botón de tema. Se forma de manera progresiva en los primeros 500 px de scroll; en claro, con un borde negro de 1 px.
- **Hero** centrado, de al menos 600 px de alto:
  - foto circular de 128 px con anillo azul;
  - nombre en 36 px con efecto de máquina de escribir;
  - «Ingeniero de Sistemas SCADA» en azul (20 px);
  - insignia azul «Actualmente en Indra Group» con punto verde;
  - párrafo con dos grupos de palabras en azul y negrita;
  - cuatro acciones: LinkedIn, GitHub y Ver CV como enlaces de texto azul de 24 px de alto, y Contáctame como único botón (40 px).
- **Formación y Experiencia**: cinco entradas con un icono de calendario sobre la línea y «Puesto · Empresa» en una sola línea.
- **Proyectos**:
  - dos tarjetas con una captura recortada a 192 px de alto;
  - una tarjeta ancha (Museo) con la captura recortada a 1,4:1.
- **Sobre mí**: tres párrafos, una cuadrícula de 15 logos web y, al final, 7 etiquetas naranjas de «Automatización Industrial».
- **Pie**: caja translúcida, más ancha que la columna.

Capturas de referencia: las enviadas al propietario durante la revisión, en la carpeta temporal de la sesión que preparó el plan. Se regeneran con `zonas.mjs` y `capturar.mjs` (§12) sobre `main`.

| Captura | Contenido |
|---|---|
| `01-actual-primera-pantalla.png` | Primera pantalla a 375 y 1280 px |
| `02-defectos-visibles.png` | Menú en transición, halos de la cronología y recorte del Museo |
| `03-actual-pagina-completa.png` | Página completa |
| `07-entrada-hero-movil.png` | Salto del bloque del Hero durante la entrada |
| `08`–`13` | Comparativas «actual / A / B» de la fase de prototipos |

### 1.2 Medidas

| Aspecto | 375 px | 1280 px |
|---|---|---|
| Primera pantalla (puesto · insignia · última acción, borde inferior) | 338 · 384 · 626 de 667 | 404 · 450 · 600 de 800 |
| Hero | 712 px de alto; 78 px vacíos arriba y abajo del contenido | 792 px; 184 px vacíos arriba y abajo. El h2 «Formación y Experiencia» queda cortado por el borde inferior (D16). |
| Huecos entre secciones, tinta a tinta | 78 / 152 / 64 / 80 px | 184 / 168 / 80 / 112 px |
| Estilos de texto distintos | 14 | 14 |
| Textos de menos de 16 px | 48 (menú, insignia, fechas, etiquetas, botones, nombres de logos, «Actual», pie) | 48 |
| h1 / h2 | 36 / 24 px | 36 / 24 px (el h1 no crece en escritorio) |
| Contraste mínimo (104 textos, peor píxel del fondo real) | claro 4,54 (puesto en `blue-600`); oscuro 5,17 | claro 4,57; oscuro 5,17 |
| Menú durante la transición (0–499 px de scroll) | claro 1,83; oscuro 1,56 | claro 2,82; oscuro 2,0 |
| Menú formado | claro 6,0; oscuro 5,18 | claro 6,0; oscuro 5,08 |
| Objetivos táctiles de menos de 44 px | 15 de 18 (LinkedIn, GitHub y Ver CV 24 px; títulos de proyecto 25–30; botones 34–38; menú 36; Contáctame 40) | 15 |
| Foco poco visible (§12, `foco.mjs`) | botón de tema 0,00; capturas de proyecto 0,68 | igual |
| Entrada del Hero | nombre escrito a 2,7 s y puesto a 3,7 s; el bloque salta 20 px; CLS 0,034 | mismos tiempos; el bloque no salta; CLS 0,0015 |
| Bloques que se vuelven a ocultar al subir, entrando por `#sobre-mi` | 7 de 13 | 7 de 13 |
| Caracteres por línea, media por párrafo | ninguno pasa de 80 | Sobre mí: 104, 90 y 86 |
| Peso con `gzip -9` (JS / CSS / HTML de `index` y `404`) | 46.328 / 6.379 / 11.865 bytes | — |

Lighthouse (local, mediana de 5 pasadas), medido en la misma sesión que el estado final: §9.3.

---

## 2. Diagnóstico

### 2.1 Defectos objetivos

| ID | Defecto | Evidencia | PR |
|---|---|---|---|
| D1 | El menú es ilegible mientras se forma la píldora, y en oscuro también ya formada | Contraste mínimo del texto del menú sobre lo que pasa por debajo: 1,56–2,82 en los primeros 500 px de scroll, muestreando cada 50 px (oscuro 375 px, y = 50: 1,56); cada 10 px, hasta 1,00 en claro. Con la píldora formada, el fondo oscuro translúcido deja pasar las capturas claras de Proyectos: 3,63 (375 px) y 3,54 (1280 px) muestreando cada 10 px. | 07 |
| D2 | El *hover* amarillo del menú apenas se ve | `yellow-500` (#eab308) sobre `#e5e5e5` ≈ 1,5:1. Es el único amarillo del sitio. | 07 |
| D3 | Foco de teclado invisible o recortado | Botón de tema: anillo `gray-200` (1,12:1) o `gray-700` (1,71:1) → 0 píxeles a ≥ 3:1. Capturas de proyecto: el `overflow-hidden` de la tarjeta recorta el anillo (0,68). | 01, 10 |
| D4 | La máquina de escribir desplaza el bloque | El bloque del Hero salta 20 px a 375 px; CLS 0,034 (375) frente a 0,0015 (1280) | 04 |
| D5 | Ritmo vertical irregular | Huecos de 64 a 184 px sin patrón (§1.2). Causa: `pb-12` del contenedor de Experiencia, `mb-10` de la última entrada y `space-y`. | 06, 09 |
| D6 | Pie desalineado e invisible en oscuro | Caja de 192 a 1088 px (896) frente a la columna de 220 a 1060 (840); `bg-black/20` casi invisible en oscuro | 12 |
| D7 | Halos de color fijo en la cronología | `ring-8 ring-white` / `ring-gray-900` dibujan un disco visible sobre el degradado | 09 |
| D8 | Captura del Museo recortada | Recorte de 1,4:1 de una captura 16:9 que corta el logotipo; franja vacía de 14 px | 10 |
| D9 | Títulos de proyecto con tamaño de sección | 20 y 24 px; el último, igual que el h2 | 10 |
| D10 | Azules del Hero justo en el límite | `blue-600` sobre el fondo: 4,54–4,57 | 08 |
| D11 | Texto con aspecto de enlace sin serlo | Sobre mí: 5 grupos en azul y negrita y 2 subrayados. Hero: 2 grupos azules. Los enlaces reales usan el mismo azul. | 08, 11 |
| D12 | Líneas demasiado largas | Sobre mí, a 1280 px (840 px de ancho): los tres párrafos tienen de media 104, 90 y 86 caracteres por línea; el límite habitual es 80 | 11 (en parte: §11) |
| D13 | Jerarquía tipográfica confusa | 14 estilos de texto. La fecha (14 px, `leading-none`) es más pequeña que la ubicación (16 px). El h1 mide 36 px en móvil y en escritorio. | 06, 08, 09 |
| D14 | Logos poco legibles | MySQL `#00546b` sobre `#030712` = 2,38:1; nombres de 12 px; última fila de 3 en 6 columnas | 11, 14 |
| D15 | Objetivos táctiles pequeños | 15 de 18 enlaces de menos de 44 px (§1.2) | 07, 08, 10 |
| D16 | La primera pantalla de escritorio desperdicia espacio | Hero de 792 px con 184 px vacíos arriba y abajo; a 1280×800 el h2 siguiente queda cortado | 06, 08 |
| D17 | Textos de menos de 16 px en móvil | 48 textos | 07–13 |
| D18 | Borde negro de 1 px en la píldora clara | El único borde negro del sitio | 07 |
| D19 | Entrada lenta y desordenada | Las acciones aparecen (0,75 s) antes de que se escriba el nombre (de 1,25 a 2,7 s); el puesto se completa a los 3,7 s | 05 |
| D20 | Escala al pasar el ratón en elementos no interactivos | Logos ×1,1 e icono de experiencia ×1,25; en logos e imágenes, sin `motion-safe` | 09, 10, 11 |
| D22 | Contenido que se vuelve a ocultar | Al entrar por un ancla (`/#sobre-mi`) y subir, 7 de 13 bloques se ocultan de nuevo (`toggleActions: "play none none reverse"`) | 05 |
| D23 | Pie a media pantalla en la 404 | `main` sin `flex-1` | 13 |

(D21 está en «Fuera de alcance», §5.2.)

### 2.2 Cuestiones de gusto (decididas por el propietario)

| ID | Cuestión | Decisión (entrevista del 17-12-2026) | PR |
|---|---|---|---|
| G1 | Identidad: los logos web (≈ 840×260 px) pesan mucho más que las 7 etiquetas OT (≈ 840×34 px) | Público «ambos, OT/SCADA delante»: Automatización Industrial antes que los logos | 11 |
| G2 | Hero centrado con foto circular | Dirección B: texto a la izquierda, foto cuadrada a la derecha en escritorio | 08 |
| G3 | Cuatro acentos (azul, amarillo, naranja, verde) | «Un azul + verde de estado»: sin amarillo ni naranja | 07, 08, 11 |
| G4 | Fondo en degradado violeta | Dirección B: neutros fríos (`slate`) y rejilla sutil arriba | 02, 03 |
| G5 | Movimiento | «Igual, sin saltos y más rápido»: se mantiene la escritura, sin desplazar el bloque, con el puesto completo antes de 2 s y sin ocultar bloques al subir | 04, 05 |
| G6 | Proyectos con capturas pequeñas | «Tarjetas 2+1 bien proporcionadas»: capturas 16:9 sin recortes y botones de 44 px | 10 |
| G7 | Experiencia con icono de calendario y «Puesto · Empresa» en una línea | «OT primero y ordenar»: puesto y empresa en dos niveles y fechas más visibles | 09 |
| G8 | Acciones del Hero sin jerarquía | «Contáctame + Ver CV»: Contáctame relleno, Ver CV con borde, LinkedIn y GitHub como enlaces con icono, todos de 44 px | 08 |

---

## 3. Dirección elegida y tokens

### 3.1 Decisión

**B · Refresco técnico**, elegida por el propietario el 17-12-2026 tras ver los prototipos A y B (capturas 08–13). Contiene:

- todos los arreglos comunes a A y B: menú, foco, botones de 44 px, movimiento sin saltos, Experiencia, Proyectos, Sobre mí y pie;
- el Hero alineado a la izquierda con foto cuadrada;
- el fondo `slate` liso con una rejilla sutil arriba;
- esquinas más rectas.

Por qué:

- Responde a «OT/SCADA delante», con una sensación técnica.
- En escritorio, la entrada de Indra asoma ya en la primera pantalla: a 1280×800, el h2 y el puesto actual quedan por encima del borde.
- No añade tecnología: solo clases de Tailwind 3 y CSS.

**Descartadas:**

- **A · Pulido**: los mismos arreglos con el Hero centrado, la foto redonda y el degradado violeta. Correcta, pero mantenía la composición y el fondo que el propietario quería cambiar.
- **C · Editorial**: nombre muy grande y sin botones. Se descartó en la entrevista: el propietario quiere botones para Contáctame y Ver CV.
- **Mezclas ofrecidas y no elegidas**: «B sin rejilla» y «Hero de B con el fondo de A». Siguen disponibles como veto (§11).

**Diferencias con el prototipo B que vio el propietario** (sin efecto visual):

- `Experience.astro`: el separador accesible del título va como `{title} <span class="sr-only">· </span>` en lugar de `{title}<span class="sr-only"> · </span>`. El texto leído es el mismo («Puesto · Empresa»), pero así el escaneo de espacios perdidos del §12 no da falsos positivos.
- `Footer.astro`: se edita con dos sustituciones para no reescribir el texto del copyright, que contiene el nombre. Por eso conserva la falta de salto de línea final que ya tenía.
- `Projects.astro`: los iconos SVG se escriben en una sola línea.
- `Experience.astro`: las fechas van dentro de su propio `<span>`, para que el escaneo de espacios no las tome por texto pegado a la insignia «Actual». La línea es un `flex` con hueco fijo (`gap-x-3`), así que no cambia nada visible.

### 3.2 Paleta

`tailwind.config.js` redefine `gray` como `colors.slate` (PR-02): **toda clase `gray-*` del sitio se pinta con el valor `slate` de la tabla**. No se renombran clases.

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| Fondo | `gray-50` = `#f8fafc` | `gray-950` = `#020617` | `body` (y `theme-color`) |
| Rejilla | líneas de 1 px `rgb(15 23 42 / 0.05)` cada 40 px | líneas de 1 px `rgb(255 255 255 / 0.05)` cada 40 px | primeros 720 px, se desvanece hacia abajo |
| Texto principal | `black` / `gray-900` = `#0f172a` | `white` | títulos |
| Texto secundario | `gray-600` = `#475569`; `gray-700` = `#334155` | `gray-300` = `#cbd5e1`; `gray-400` = `#94a3b8` | párrafos, fechas, ubicaciones |
| Bordes | `gray-200` = `#e2e8f0`; `gray-300` = `#cbd5e1` | `gray-800` = `#1e293b`; `white/10`–`white/15` | tarjetas, botones con borde, cronología |
| Superficies | `white`; `gray-100` = `#f1f5f9` | `gray-900` = `#0f172a`; `gray-800/60` | tarjetas; panel de capturas; etiquetas |
| Acento (texto y botones) | `blue-700` = `#1d4ed8` (*hover* `blue-800` = `#1e40af`) | texto `blue-400` = `#60a5fa`; botones `blue-600` = `#2563eb` (*hover* `blue-700`) | puesto, botones principales, punto actual |
| Foco | `#1d4ed8` | `#93c5fd` (`blue-300`) | anillo de foco |
| Estado | punto `green-500` = `#22c55e`; «Actual»: borde `green-300`, fondo `green-50`, texto `green-800` | borde `green-800`, fondo `green-900/30`, texto `green-300` | solo «Actualmente» y «Actual» |
| Menú (píldora formada) | fondo `rgb(255 255 255 / 0.85)`, borde `rgb(226 232 240)` | fondo `rgb(2 6 23 / 0.8)`, borde `rgb(255 255 255 / 0.1)` | `#header-nav` |

Se eliminan:

- el amarillo del *hover* del menú;
- el naranja de las etiquetas OT;
- el degradado violeta;
- el borde negro de la píldora.

### 3.3 Tipografía (Onest Variable, la única familia; sin cambios de fuente)

| Elemento | Móvil | Desde `sm` (640 px) | Clases |
|---|---|---|---|
| h1 (nombre) | 36/40 px, 700 | 48/48 px | `text-4xl font-bold tracking-tight sm:text-5xl` |
| Puesto (Hero) | 20/28 px, 600, azul | 24/32 px | `text-xl font-semibold sm:text-2xl` |
| h2 (secciones) | 24/32 px, 700 | 30/36 px | `text-2xl font-bold tracking-tight sm:text-3xl` |
| h3 (puesto en Experiencia) | 18/28 px, 600 | 20/28 px | `text-lg font-semibold sm:text-xl` |
| h3 (proyecto) | 20/28 px, 600 | igual | `text-xl font-semibold` |
| h3 (bloques de Sobre mí) | 18/28 px, 600 | 20/28 px | `text-lg font-semibold sm:text-xl` |
| Párrafo del Hero | 16/26 px | 18/29 px | `text-base leading-relaxed sm:text-lg` |
| Texto | 16/24 px | igual | `text-base` |
| Etiquetas, fechas, insignias, menú, pie, nombres de logos | **16/24 px** | 14/20 px | `text-base … sm:text-sm` |

Regla: nada por debajo de 16 px a menos de 640 px de ancho.

### 3.4 Espacios, radios, sombras, foco y movimiento

- **Columna**: 840 px (`lg:w-[840px]`, sin cambios). Márgenes laterales: 16 px (`px-4`).
- **Ritmo vertical**:
  - entre secciones: 80 px (`space-y-20`), 112 px desde `md` (`md:space-y-28`);
  - Hero: `pt-24 pb-16` (96/64 px), `md:pt-32 md:pb-24` (128/96 px);
  - h2: margen inferior de 32 px (`mb-8`);
  - entradas de la cronología: `pb-10` (40 px);
  - tarjetas: `p-6` con separación `gap-8`.
- **Radios**:
  - `rounded-md` (6 px): botones, etiquetas, chips, insignia y «Actual»;
  - `rounded-lg` (8 px): tarjetas;
  - foto: `rounded-xl` (12 px) en móvil y `md:rounded-2xl` (16 px) en escritorio;
  - `rounded-full`: solo puntos de estado, píldora del menú y botón de tema.
- **Sombras**:
  - tarjetas y foto: `shadow-sm`, con `ring-1 ring-gray-900/10` (oscuro: `ring-white/10`) en foto y capturas;
  - píldora: `0 1px 2px rgb(0 0 0 / 0.05), 0 8px 24px -12px rgb(0 0 0 / 0.15)` en claro y `0 8px 24px -12px rgb(0 0 0 / 0.6)` en oscuro.
- **Foco**:
  - `outline: 2px solid var(--focus-ring); outline-offset: 3px` en todo `a` y `button` con `:focus-visible`;
  - dentro de los paneles de capturas, desplazamiento de −6 px (`focus-visible:outline-offset-[-6px]`) para que `overflow-hidden` no lo recorte.
- **Objetivos táctiles**:
  - 44 px de alto (`h-11`) en botones, enlaces del Hero y del menú;
  - los títulos de proyecto (enlaces dentro del texto) miden 25 px de alto, por encima del mínimo de 24.
- **Movimiento** (solo GSAP, ya presente):
  - duraciones de 0,6 s;
  - retardos del Hero de 0,05 a 0,6 s;
  - escritura del nombre a 35 ms por letra desde 200 ms;
  - escritura del puesto a 20 ms por letra desde 900 ms;
  - aparición al hacer scroll **una sola vez** (`once: true`);
  - escala al pasar el ratón solo con `motion-safe:`;
  - con movimiento reducido, sin JS o con red lenta, todo se ve de inmediato (sin cambios respecto a hoy).

---

## 4. Cambios y prioridades

P1 = defecto real; P2 = mejora clara; P3 = opcional o de gusto. «Vetable» = el propietario puede rechazarlo sin romper el resto (salvo las dependencias del §8).

| ID | Qué cambia | Por qué (evidencia) | Zonas | Riesgo | Visible | Vetable | Prioridad |
|---|---|---|---|---|---|---|---|
| 01 | Anillo de foco común (2 px, `#1d4ed8` / `#93c5fd`) | D3 | Todo lo interactivo | Bajo | Solo con teclado | No (defecto) | P1 |
| 02 | Neutros `slate` y `theme-color` | G4 | Toda la página | Bajo (solo tono) | Sí | Sí | P3 |
| 03 | Fondo liso con rejilla en lugar del degradado | G4 | Fondo, sobre todo los primeros 720 px | Bajo | Sí | Sí | P3 |
| 04 | Escritura sin desplazar el bloque | D4 | Hero (durante la entrada) | Bajo | Sí (entrada) | No (defecto) | P1 |
| 05 | Entrada más rápida y bloques que no se vuelven a ocultar | D19, D22, G5 | Animaciones | Bajo | Sí (entrada) | Sí (§11) | P2 |
| 06 | Ritmo vertical y h2 | D5, D13, D16 | Separaciones y títulos | Bajo | Sí | Sí | P2 |
| 07 | Menú: contraste, 16 px en móvil, 44 px | D1, D2, D15, D17, D18 | Menú | Bajo | Sí | No (defecto) | P1 |
| 08 | Hero B: composición, jerarquía y acciones | D10, D11, D13, D15, D16, D17, G2, G8 | Hero | Medio (cambio de composición) | Sí | Sí (composición); los arreglos son P1 | P1 |
| 09 | Cronología de Experiencia | D5, D7, D13, D17, D20, G7 | Experiencia | Bajo | Sí | Sí | P1 |
| 10 | Tarjetas de proyecto 2+1 con capturas 16:9 | D3, D8, D9, D15, D17, D20, G6 | Proyectos | Bajo | Sí | Sí | P1 |
| 11 | Sobre mí: OT primero, énfasis neutro, logos de 40 px | D11, D12, D14, D17, D20, G1, G3 | Sobre mí | Bajo | Sí | Sí | P1 |
| 12 | Pie alineado | D6, D17 | Pie | Bajo | Sí | Sí | P2 |
| 13 | Página 404 coherente | D23, D17, D15 | 404 | Bajo | Sí | Sí | P2 |
| 14 | Logo de MySQL blanco en oscuro | D14 | Sobre mí (oscuro) | Bajo | Sí | Sí | P2 |
| 15 | Contenido: Indra según LinkedIn | Petición del propietario | Experiencia | Bajo | Sí | Sí | Contenido |
| 16 | Contenido: «fuera del trabajo» en el Hero | Aprobado por el propietario | Hero | Bajo | Sí | Sí | Contenido |
| 17 | Contenido: título «Desarrollo web» | Aprobado por el propietario | Sobre mí | Bajo | Sí | Sí | Contenido |
| 18 | Contenido: etiquetas WinCC Unified, S7 Plus y MES | Aprobado por el propietario | Sobre mí | Bajo | Sí | Sí | Contenido |

---

## 5. Qué no se toca y fuera de alcance

### 5.1 Qué no se toca

- **Textos, fechas, cargos, proyectos y enlaces**, salvo los cuatro cambios de contenido aprobados (PR-15 a PR-18). «Junio 2026» no cambia.
- **«Ingeniero de Sistemas SCADA en Indra Group»** sigue visible sin hacer scroll en móvil y en escritorio: puesto e insignia del Hero (§9.3, «Primera pantalla»). También sigue en Experiencia, Sobre mí, el título y la descripción, que este plan no modifica.
- **CV en PDF** y su enlace «Ver CV».
- **Metadatos y SEO**: título, descripción, JSON-LD, `og:image` y sitemap. Solo cambian las dos metas `theme-color` (PR-02), porque cambia el fondo.
- **Tecnología y arquitectura**:
  - Astro 7.5, Tailwind 3.4, Onest Variable y GSAP con carga bajo demanda;
  - la lógica de `src/scripts/animations.ts`; solo cambia la opción de ScrollTrigger del PR-05;
  - `FadeIn.astro`, `HoverScale.astro`, `Header.astro` salvo dos clases y `ThemeToggle.astro` salvo su clase.
- **Estilos globales**: siguen en `Layout.astro` (`<style is:global>`); `src/styles/global.css` sigue con sus 3 directivas.
- **Menú «píldora»**:
  - mismas propiedades sueltas (`animation-name`, `animation-timeline`…) y mismo bloque `@supports not`;
  - solo cambian las variables de color y `animation-range`.
- **CSP**:
  - no se añade ningún `<script is:inline>`, imagen, fuente ni recurso externo;
  - el único archivo nuevo es `public/assets/logos/tech/mysql_dark.svg`, local;
  - `vercel.json` no cambia.
- **Dependencias**: ninguna nueva (§8).

### 5.2 Fuera de alcance (visto, no visual o no pedido)

| Hallazgo | Por qué queda fuera |
|---|---|
| D21: sin JS y con el sistema en oscuro, la página se ve clara pero la barra del navegador toma el `theme-color` oscuro | Es un caso límite de la mejora progresiva (el tema depende de JS). Arreglarlo exige otra estrategia de tema. Se mantiene el comportamiento actual con los nuevos colores. |
| JSON-LD `knowsAbout` no incluye WinCC Unified, S7 Plus ni MES | SEO, no visual. Si el propietario lo quiere, es un cambio de una línea en `Layout.astro`. |
| `public/og-image.png` (vista previa en redes) usa el estilo anterior | No forma parte de la web. Se puede regenerar con `scripts/og-image.html` cuando el propietario quiera. |
| «soluciones SCADA web» en Sobre mí | El propietario decidió mantenerlo (no aprobó quitar «web»). |
| CV en PDF desactualizado | Decisión ya tomada (§13.5 de la auditoría): se deja como está. |
| Imágenes de proyectos de 1.399–1.920 px para mostrarse a ~400 px | Rendimiento (P2-11 de la auditoría, pendiente). No empeora con este plan: mismas imágenes y mismo `loading="lazy"`. |
| Tarjetas duplicadas en `Projects.astro` (P3-1 de la auditoría) | Arquitectura. El plan mantiene las dos plantillas. |

---

## 6. Archivos que se modificarán

| Archivo | PRs | Cambio |
|---|---|---|
| `src/layouts/Layout.astro` | 01, 02, 03, 07 | Variable y regla de foco; `theme-color`; fondo con rejilla; colores y `animation-range` del menú |
| `tailwind.config.js` | 02 | `gray` = `colors.slate` |
| `src/components/ThemeToggle.astro` | 01, 07 | Sin anillo propio; `rounded-full` |
| `src/components/Header.astro` | 07 | Clases del `<nav>` y de los enlaces |
| `src/components/animations/TypeWriter.astro` | 04 | CSS de `.tw-rest` y `.tw-cursor` |
| `src/scripts/animations.ts` | 05 | `once: true` |
| `src/pages/index.astro` | 06 | Espaciado del Hero y entre secciones |
| `src/components/TitleSection.astro` | 06 | Clases del h2 |
| `src/components/Hero.astro` | 05, 08, 16 | Tiempos; nueva composición; texto aprobado |
| `src/components/Experience.astro` | 05, 09, 15 | Tiempos; cronología; texto de LinkedIn |
| `src/components/Projects.astro` | 05, 10 | Tiempos; tarjetas |
| `src/components/AboutMe.astro` | 11, 14, 17, 18 | Composición; logo de MySQL; título; etiquetas |
| `public/assets/logos/tech/mysql_dark.svg` (nuevo) | 14 | Variante blanca del logo |
| `src/components/Footer.astro` | 12 | Pie alineado |
| `src/pages/404.astro` | 13 | `flex-1`, etiqueta y botón |

Ningún otro archivo cambia. En particular, no cambian: `astro.config.mjs`, `vercel.json`, `package.json`, `pnpm-lock.yaml`, `src/styles/global.css`, `FadeIn.astro`, `HoverScale.astro`, `SectionContainer.astro`, el CV y las imágenes existentes.

---

## 7. PRs con los pasos exactos

Convenciones:

- **Ramas**: cada PR en su rama, apilada sobre la anterior (`design/01-…` parte de `design/00-plan`, `design/02-…` de `design/01-…`, etc.). Un commit por PR.
- **Pasos**:
  - «sustituir (N coincidencias)»: el texto del primer bloque debe aparecer exactamente N veces y se sustituye por el del segundo;
  - «desde la línea del marcador»: se sustituye desde esa línea (incluida) hasta el final del archivo;
  - en los bloques, la sangría y los espacios son literales.
- **Zonas**: las capturas de `zonas.mjs` (§12) del PR se comparan con las del PR anterior mediante `comparar.mjs`. Cada zona tiene 4 capturas: 375 y 1280 px × claro y oscuro.
  - Zonas: `menu-y0` y `menu-y600` (menú arriba y formado, sin contenido detrás), `hero`, `experiencia`, `proyectos`, `sobre-mi`, `pie` y `p404` (página 404 completa).
  - Cada zona de contenido se captura **sola**, con las demás ocultas, para que su posición en la página no dependa de lo que va antes. Si una sección se desplaza, Chromium rasteriza sus imágenes y SVG con diferencias de 1 a 23 niveles (de 255) que no se ven, y la comparación a 0 píxeles dejaría de servir. Por eso, desde el PR-03, la rejilla del fondo aparece detrás de todas las zonas en estas capturas, aunque en la página real solo está arriba.
  - Las cifras de píxeles distintos son las del ensayo, como referencia. Lo que se exige es que cambien las que deben cambiar y que las demás den **exactamente 0**.
- **Resultado esperado**: la tabla «Antes / Después» la ha medido el ensayo con las herramientas del §12. Las cifras de tiempo varían de una ejecución a otra: se aceptan hasta 0,15 s de diferencia en la entrada y 0,003 en el CLS. En la copia de validación (§10), el PR-18 escribió el nombre y el puesto a 1,00 y 1,55 s, frente a 0,95 y 1,50 s en el ensayo; en la tabla, «1,0 s / 1,6 s» frente a «0,9 s / 1,5 s».
- **Verificación común a todos los PR**: `bash "$V/verificar-pr.sh" NN` (§9.1). Cada PR añade sus comprobaciones propias.
- **Commits**: asunto descriptivo en español, sin prefijo; cuerpo; y las líneas de atribución que indique tu entorno, en lugar del marcador.

### 7.1 Cimientos

### PR-01 — Foco de teclado visible y común

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/01-foco` (desde `design/00-plan`) | P1 | Bajo | Solo al navegar con teclado | No: corrige D3 |

**Objetivo y evidencia.** Un único indicador de foco, visible en los dos temas, para todo `a` y `button`. Hoy el botón de tema anula el contorno (`focus:outline-none`) y lo sustituye por un anillo `gray-200` / `gray-700` que no se distingue del fondo: `foco.mjs` mide 0 píxeles a ≥ 3:1. Los enlaces usan el contorno por defecto del navegador, de 1 px y ajeno al diseño. El nuevo anillo, de 2 px `#1d4ed8` (claro) y `#93c5fd` (oscuro) con 3 px de separación, supera 3:1 sobre el fondo en los dos temas.

**Archivos**: `src/layouts/Layout.astro`, `src/components/ThemeToggle.astro` (2 archivos, +10 −1).

**Pasos.**

**Paso 1.** En `src/layouts/Layout.astro`, sustituir (1 coincidencia):

```astro
      :root {
        color-scheme: light;
      }

      :root.dark {
        color-scheme: dark;
      }
```

por:

```astro
      :root {
        color-scheme: light;
        --focus-ring: #1d4ed8;
      }

      :root.dark {
        color-scheme: dark;
        --focus-ring: #93c5fd;
      }

      /* Foco de teclado: el mismo anillo visible en todo lo interactivo (≥3:1 sobre el fondo en los dos temas). */
      a:focus-visible,
      button:focus-visible {
        outline: 2px solid var(--focus-ring);
        outline-offset: 3px;
      }
```

(El texto que se busca empieza por un espacio.)

**Paso 2.** En `src/components/ThemeToggle.astro`, sustituir (1 coincidencia):

```astro
hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg
```

por:

```astro
hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg
```

**Zonas.**

- **Deben cambiar**: ninguna.
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `hero`, `experiencia`, `proyectos`, `sobre-mi`, `pie`, `p404`.

El foco no aparece en las capturas de zonas: este PR no cambia ningún píxel en reposo.

**Verificación.** `bash "$V/verificar-pr.sh" 01`. Además, con la vista previa en marcha (`pnpm exec astro preview --port 4321`; al terminar, `pnpm exec astro preview stop`), recorrer la página con Tab en claro y en oscuro: todos los enlaces y el botón de tema muestran el anillo azul.

**Resultado esperado.**

| Cifra | Antes (`main`) | Después (PR-01) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Foco poco visible, paradas < 1 / total (1280 claro · 1280 oscuro · 375 claro) | 3/19 · 3/19 · 4/19 | 2/19 · 2/19 · 3/19 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.328 / 6.379 / 11.865 | 46.328 / 6.389 / 11.812 |

Las demás cifras de `cifras.py` no cambian respecto al estado de `main` (las de tiempo, salvo unas centésimas).

Las capturas de los dos primeros proyectos siguen con el anillo recortado (0,68) hasta el PR-10, que mete el anillo dentro del panel. La de la tarjeta ancha mide 1,00 desde el principio. Ya estaban así antes: no es una regresión.

**Huella del árbol** tras el commit:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
bb8e291b0c12151a4fa57efc7cf0bd7846d0455c
d33269c9421a2108ab9e0ba4d1e5cbc021134c35
aa86ab3e52d3b92751df72c609795012d63dbe80
```

**Commit.**

```text
Foco de teclado visible y común en enlaces y botones

Un solo anillo de 2 px (#1d4ed8 en claro, #93c5fd en oscuro) separado 3 px para todo a y button
con :focus-visible. El botón de tema pierde su anillo gris propio, que no se distinguía del fondo
(1,12:1 en claro y 1,71:1 en oscuro).

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** No se recomienda vetarlo (defecto de accesibilidad). Revertir: `git revert` del commit; no hay PR que dependa de él.

### PR-02 — Neutros fríos: `gray` pasa a ser `slate`

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/02-neutros-slate` | P3 | Bajo | Sí: todos los grises, un poco más fríos y azulados | Sí |

**Objetivo y evidencia.** Dirección B (G4): neutros fríos acordes con el acento azul y con el tono técnico.

Se hace en un solo sitio: `tailwind.config.js` redefine la escala `gray` con `colors.slate`, que viene con Tailwind 3 (`tailwindcss/colors`; no es una dependencia nueva). Ventajas:

- un archivo en vez de cientos de clases en 10 componentes;
- se revierte de un golpe;
- no choca con los PR siguientes.

El coste es que los nombres `gray-*` pintan `slate`; lo explica un comentario en el propio archivo. Las dos metas `theme-color` pasan al nuevo fondo: `gray-50` = `#f8fafc` y `gray-950` = `#020617`. `color-scheme` no cambia: ya sigue a la clase `.dark`.

**Archivos**: `tailwind.config.js`, `src/layouts/Layout.astro` (2 archivos, +11 −4).

**Pasos.**

**Paso 1.** Sustituir el contenido completo de `tailwind.config.js` por:

```js
import colors from 'tailwindcss/colors'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Neutros fríos: todas las clases gray-* usan la escala slate.
        gray: colors.slate
      }
    }
  },
  plugins: []
}
```

**Paso 2.** En `src/layouts/Layout.astro`, sustituir (1 coincidencia):

```astro
<meta name="theme-color" content="#f9fafb" media="(prefers-color-scheme: light)" />
```

por:

```astro
<meta name="theme-color" content="#f8fafc" media="(prefers-color-scheme: light)" />
```

**Paso 3.** En `src/layouts/Layout.astro`, sustituir (1 coincidencia):

```astro
<meta name="theme-color" content="#030712" media="(prefers-color-scheme: dark)" />
```

por:

```astro
<meta name="theme-color" content="#020617" media="(prefers-color-scheme: dark)" />
```

**Zonas.**

- **Deben cambiar**: `menu-y0` (4/4: 375-claro: 17.185; 375-oscuro: 30.000; 1280-claro: 57.057; 1280-oscuro: 102.400), `menu-y600` (4/4: 375-claro: 6.203; 375-oscuro: 30.000; 1280-claro: 29.703; 1280-oscuro: 102.400), `hero` (4/4: 375-claro: 55.662; 375-oscuro: 218.504; 1280-claro: 181.995; 1280-oscuro: 639.542), `experiencia` (4/4: 375-claro: 244.752; 375-oscuro: 740.395; 1280-claro: 347.789; 1280-oscuro: 1.052.325), `proyectos` (4/4: 375-claro: 36.350; 375-oscuro: 451.020; 1280-claro: 56.488; 1280-oscuro: 443.295), `sobre-mi` (4/4: 375-claro: 125.659; 375-oscuro: 443.450; 1280-claro: 175.866; 1280-oscuro: 626.425), `pie` (4/4: 375-claro: 7.672; 375-oscuro: 29.776; 1280-claro: 13.707; 1280-oscuro: 46.317), `p404` (4/4: 375-claro: 55.068; 375-oscuro: 240.829; 1280-claro: 242.288; 1280-oscuro: 1.014.737).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): ninguna.

Cambian todas porque cambian todos los grises, incluido el del fondo. El texto del pie sigue en `zinc` hasta el PR-12: lo que cambia en esa zona es el fondo.

**Verificación.** `bash "$V/verificar-pr.sh" 02`. Además:

- `grep -c 'theme-color' dist/index.html` → 2.
- `grep -o 'content="#[0-9a-f]*" media' dist/index.html` → `#f8fafc` y `#020617`.

**Resultado esperado.**

| Cifra | Antes (PR-01) | Después (PR-02) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Menú, peor contraste con 0–499 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 1,83 / 2,82 · 1,56 / 2,00 | 1,83 / 2,83 · 1,57 / 2,00 |
| Menú, peor contraste con ≥ 500 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 6,00 / 6,00 · 5,18 / 5,08 | 6,02 / 6,02 · 5,20 / 5,13 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.328 / 6.389 / 11.812 | 46.328 / 6.390 / 11.813 |

Las demás cifras de `cifras.py` no cambian respecto al PR-01 (las de tiempo, salvo unas centésimas).

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
571eb23b55efd214e5d436e87d517337a99b9e3b
d33269c9421a2108ab9e0ba4d1e5cbc021134c35
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Neutros fríos: la escala gray pasa a ser slate

tailwind.config.js redefine gray con colors.slate de Tailwind 3: todas las clases gray-* cambian
de tono sin tocar los componentes. Las metas theme-color siguen al nuevo fondo (#f8fafc y #020617).

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** Vetable sin efectos en los demás PR: los demás usan nombres `gray-*` y se verán con el gris neutro de Tailwind. Las huellas de los PR siguientes cambian solo en `tailwind.config.js` y `Layout.astro` (metas `theme-color`). Revertir: `git revert` del commit.

### PR-03 — Fondo liso con rejilla sutil arriba

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/03-fondo-rejilla` | P3 | Bajo | Sí | Sí («B sin rejilla»: §11) |

**Objetivo y evidencia.** Dirección B (G4). Se quita el degradado radial lavanda / azul marino, el único violeta del sitio y la causa de los halos de color fijo de la cronología (D7).

En su lugar, el fondo liso `gray-50` / `gray-950` y una rejilla de líneas de 1 px cada 40 px al 5 % de opacidad. La rejilla ocupa los primeros 720 px y se desvanece hacia abajo con `mask-image`. Solo CSS: sin imágenes, la CSP no cambia.

**Archivos**: `src/layouts/Layout.astro` (1 archivo, +8 −5).

**Pasos.**

**Paso 1.** En `src/layouts/Layout.astro`, sustituir (1 coincidencia):

```astro
    <div
      class="absolute top-0 bottom-0 z-[-2] min-h-screen w-full bg-gray-50 dark:bg-gray-950
      bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(217,216,255,0.5),rgba(255,255,255,0.9))]
      dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"
    >
    </div>
```

por:

```astro
    <div class="absolute top-0 bottom-0 z-[-2] min-h-screen w-full bg-gray-50 dark:bg-gray-950">
      <div
        class="absolute inset-x-0 top-0 h-[720px] bg-top bg-[size:40px_40px]
        bg-[linear-gradient(to_right,rgb(15_23_42/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(15_23_42/0.05)_1px,transparent_1px)]
        dark:bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)]
        [mask-image:linear-gradient(to_bottom,black,transparent)]"
      >
      </div>
    </div>
```

(El texto que se busca empieza por un espacio.)

**Zonas.**

- **Deben cambiar**: `menu-y0` (4/4: 375-claro: 29.689; 375-oscuro: 29.747; 1280-claro: 102.058; 1280-oscuro: 102.122), `menu-y600` (4/4: 375-claro: 13.359; 375-oscuro: 29.732; 1280-claro: 85.832; 1280-oscuro: 102.113), `hero` (4/4: 375-claro: 209.671; 375-oscuro: 130.239; 1280-claro: 630.563; 1280-oscuro: 408.942), `experiencia` (4/4: 375-claro: 715.690; 375-oscuro: 405.978; 1280-claro: 1.028.066; 1280-oscuro: 632.330), `proyectos` (4/4: 375-claro: 46.365; 375-oscuro: 29.827; 1280-claro: 102.436; 1280-oscuro: 68.367), `sobre-mi` (4/4: 375-claro: 415.413; 375-oscuro: 244.464; 1280-claro: 598.679; 1280-oscuro: 373.489), `pie` (4/4: 375-claro: 29.865; 375-oscuro: 30.000; 1280-claro: 46.545; 1280-oscuro: 46.592), `p404` (4/4: 375-claro: 239.904; 375-oscuro: 130.111; 1280-claro: 1.013.832; 1280-oscuro: 550.743).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): ninguna.

Cambian todas: cada zona se captura sola, arriba de la página, justo donde cambia el fondo (§7, convenciones).

**Verificación.** `bash "$V/verificar-pr.sh" 03`. Además, mirar `hero-1280-claro.png` y `hero-1280-oscuro.png`: la rejilla se ve muy tenue detrás del Hero y desaparece antes de Experiencia.

**Resultado esperado.**

| Cifra | Antes (PR-02) | Después (PR-03) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Contraste mínimo en claro (375 / 1280) | 4,54 / 4,57 | 4,52 / 4,52 |
| Menú, peor contraste con 0–499 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 1,83 / 2,83 · 1,57 / 2,00 | 1,84 / 2,83 · 1,57 / 2,02 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.328 / 6.390 / 11.813 | 46.328 / 6.466 / 11.895 |

Las demás cifras de `cifras.py` no cambian respecto al PR-02 (las de tiempo, salvo unas centésimas).

El contraste mínimo en claro baja a 4,52 porque el puesto, aún en `blue-600`, cruza una línea de la rejilla. Sigue por encima de 4,5:1. El PR-08 pasa el puesto a `blue-700`, y al final del plan el mínimo de toda la página es 5,86 / 5,50 (§9.3).

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
73e05c0aa3932bd315f594fed10e70027838cc2c
d33269c9421a2108ab9e0ba4d1e5cbc021134c35
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Fondo plano con rejilla sutil arriba en lugar del degradado violeta

El degradado radial lavanda/azul marino se sustituye por el fondo liso gray-50/gray-950 y una
rejilla de 40 px al 5 % que se desvanece en los primeros 720 px. Sin imágenes: solo CSS.

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.**

- **«B sin rejilla»**: en el paso 1, dejar el `div` exterior sin el `div` interior de la rejilla:

  ```astro
  <div class="absolute top-0 bottom-0 z-[-2] min-h-screen w-full bg-gray-50 dark:bg-gray-950"></div>
  ```

- **Mantener el degradado**: no aplicar el PR. Nada depende de él.

Las huellas siguientes cambiarán en `src`: compara entonces solo las zonas.

### PR-04 — La máquina de escribir ya no desplaza el bloque

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/04-escritura-sin-saltos` | P1 | Bajo | Sí, durante la entrada | No: corrige D4 |

**Objetivo y evidencia.** Hoy el texto aún no escrito (`.tw-rest`) está fuera del flujo, con el patrón `sr-only`. Mientras se escribe, el h1 y el puesto crecen letra a letra y el bloque centrado salta (20 px a 375 px; CLS del observador 0,034).

Con `opacity: 0`, el texto pendiente **ocupa su sitio desde el principio**:

- el bloque no se mueve;
- sigue en el DOM y en el árbol de accesibilidad: el `<h1>` contiene siempre el texto completo;
- el cursor pasa a `position: absolute` para no empujar las letras.

Se elimina `.tw-root { display: inline-flex }`, que ya no hace falta.

**Archivos**: `src/components/animations/TypeWriter.astro` (1 archivo, +6 −18).

**Pasos.**

**Paso 1.** En `src/components/animations/TypeWriter.astro`, sustituir (1 coincidencia):

```astro
  .tw-root {
    display: inline-flex;
    align-items: baseline;
    gap: 1px;
  }

  /* Texto pendiente de "escribir": fuera del flujo y de la vista, pero accesible. */
  .tw-rest {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  /* Oculto por defecto: solo se muestra cuando el script anima el texto. */
  .tw-cursor {
    display: inline-block;
    font-weight: 300;
```

por:

```astro
  /* Texto pendiente de "escribir": ya ocupa su sitio (el bloque no se mueve mientras se escribe),
     pero no se ve. Sigue en el DOM y lo leen los lectores de pantalla. */
  .tw-rest {
    opacity: 0;
  }

  /* Oculto por defecto: solo se muestra cuando el script anima el texto. Va fuera del flujo para
     no empujar las letras. */
  .tw-cursor {
    position: absolute;
    font-weight: 300;
```

(El texto que se busca empieza por un espacio.)

**Zonas.**

- **Deben cambiar**: `hero` (4/4: 375-claro: 6.085; 375-oscuro: 6.086; 1280-claro: 6.128; 1280-oscuro: 6.128).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `experiencia`, `proyectos`, `sobre-mi`, `pie`, `p404`.

En el estado final solo cambia el Hero: el h1 deja de reservar el ancho del cursor invisible y se recoloca unos píxeles.

**Verificación.** `bash "$V/verificar-pr.sh" 04`. `entrada.mjs` y `cls.mjs` van incluidos: el desplazamiento máximo de los bloques del Hero pasa a 0 px y el CLS de la entrada baja casi a 0.

**Resultado esperado.**

| Cifra | Antes (PR-03) | Después (PR-04) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Entrada: desplazamiento máximo de los bloques del Hero (375 / 1280) | 20 / 0 px | 0 / 0 px |
| CLS durante la entrada (375 / 1280) | 0,034 / 0,002 | 0,003 / 0,000 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.328 / 6.466 / 11.895 | 46.328 / 6.466 / 11.806 |

Las demás cifras de `cifras.py` no cambian respecto al PR-03 (las de tiempo, salvo unas centésimas).

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
bbd96761c38ce7af1da8ee86c75f708ee5786cb9
d33269c9421a2108ab9e0ba4d1e5cbc021134c35
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
La máquina de escribir ya no desplaza el bloque del Hero

El texto aún no escrito (.tw-rest) ocupa su sitio con opacity: 0 en lugar de salir del flujo, y el
cursor va en posición absoluta. El bloque ya no salta 20 px en móvil y el texto sigue completo en el DOM.

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** No se recomienda vetarlo. Revertir: `git revert`; nada depende de él.

### PR-05 — Entrada más rápida y bloques que no se vuelven a ocultar

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/05-entrada-rapida` | P2 | Bajo | Sí, durante la entrada y al hacer scroll | Sí, pero mejor antes del PR-08 (§11) |

**Objetivo y evidencia.** El propietario eligió «Igual, sin saltos y más rápido» (G5). Hoy (D19):

- el nombre se termina de escribir a los 2,7 s y el puesto a los 3,7 s;
- las acciones aparecen antes que el nombre;
- las entradas de Experiencia acumulan 0,4 s de retardo por posición (la última espera 1,6 s);
- al entrar por un ancla y subir, 7 de 13 bloques se vuelven a ocultar (D22).

Este PR:

- acorta duraciones (0,6 s) y retardos, con el orden nombre → puesto → insignia → párrafo → acciones;
- quita el retardo acumulado de Experiencia;
- cambia `toggleActions: "play none none reverse"` por `once: true`.

No cambia ningún efecto, solo los tiempos.

**Archivos**: `src/components/Hero.astro`, `src/components/Experience.astro`, `src/components/Projects.astro`, `src/scripts/animations.ts` (4 archivos, +15 −15).

**Pasos.**

**Paso 1.** En `src/components/Hero.astro`, sustituir (1 coincidencia):

```astro
    <FadeIn y={50} duration={1}>
```

por:

```astro
    <FadeIn y={50} duration={0.6}>
```

(El texto que se busca empieza por un espacio.)

**Paso 2.** En `src/components/Hero.astro`, sustituir (1 coincidencia):

```astro
    <FadeIn y={30} duration={1} delay={0.2}>
```

por:

```astro
    <FadeIn y={30} duration={0.6} delay={0.05}>
```

(El texto que se busca empieza por un espacio.)

**Paso 3.** En `src/components/Hero.astro`, sustituir (1 coincidencia):

```astro
          delay={1250}
          speed={70}
```

por:

```astro
          delay={200}
          speed={35}
```

(El texto que se busca empieza por un espacio.)

**Paso 4.** En `src/components/Hero.astro`, sustituir (1 coincidencia):

```astro
    <FadeIn y={20} duration={1} delay={1.5}>
      <p
        class="text-xl
```

por:

```astro
    <FadeIn y={20} duration={0.6} delay={0.1}>
      <p
        class="text-xl
```

(El texto que se busca empieza por un espacio.)

**Paso 5.** En `src/components/Hero.astro`, sustituir (1 coincidencia):

```astro
          delay={2550}
          speed={40}
```

por:

```astro
          delay={900}
          speed={20}
```

(El texto que se busca empieza por un espacio.)

**Paso 6.** En `src/components/Hero.astro`, sustituir (1 coincidencia):

```astro
    <FadeIn y={20} duration={1} delay={1.8}>
```

por:

```astro
    <FadeIn y={20} duration={0.6} delay={0.4}>
```

(El texto que se busca empieza por un espacio.)

**Paso 7.** En `src/components/Hero.astro`, sustituir (1 coincidencia):

```astro
    <FadeIn y={20} duration={1} delay={1.5}>
      <p
        class="text-center
```

por:

```astro
    <FadeIn y={20} duration={0.6} delay={0.5}>
      <p
        class="text-center
```

(El texto que se busca empieza por un espacio.)

**Paso 8.** En `src/components/Hero.astro`, sustituir (1 coincidencia):

```astro
    <FadeIn y={20} duration={1} delay={0.75}>
```

por:

```astro
    <FadeIn y={20} duration={0.6} delay={0.6}>
```

(El texto que se busca empieza por un espacio.)

**Paso 9.** En `src/components/Experience.astro`, sustituir (1 coincidencia):

```astro
      <FadeIn x={-30} duration={1.2} delay={index * 0.4}>
```

por:

```astro
      <FadeIn x={-30} duration={0.6}>
```

(El texto que se busca empieza por un espacio.)

**Paso 10.** En `src/components/Projects.astro`, sustituir (1 coincidencia):

```astro
      <FadeIn y={50} duration={1} delay={index * 0.2}>
```

por:

```astro
      <FadeIn y={50} duration={0.6} delay={index * 0.1}>
```

(El texto que se busca empieza por un espacio.)

**Paso 11.** En `src/components/Projects.astro`, sustituir (1 coincidencia):

```astro
      <FadeIn y={50} duration={1} delay={0.4}>
```

por:

```astro
      <FadeIn y={50} duration={0.6}>
```

(El texto que se busca empieza por un espacio.)

**Paso 12.** En `src/scripts/animations.ts`, sustituir (1 coincidencia):

```ts
/** Aparición al hacer scroll de los bloques marcados con `data-fade-in`. */
```

por:

```ts
/** Aparición al hacer scroll de los bloques marcados con `data-fade-in` (una sola vez: no se ocultan al volver a subir). */
```

**Paso 13.** En `src/scripts/animations.ts`, sustituir (1 coincidencia):

```ts
          toggleActions: "play none none reverse",
```

por:

```ts
          once: true,
```

(El texto que se busca empieza por un espacio.)

**Zonas.**

- **Deben cambiar**: ninguna.
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `hero`, `experiencia`, `proyectos`, `sobre-mi`, `pie`, `p404`.

Las capturas usan movimiento reducido, que muestra el estado final: los tiempos no cambian ningún píxel.

**Verificación.** `bash "$V/verificar-pr.sh" 05`, que incluye `entrada.mjs` y `hashload.mjs`. En su tabla:

- a 375 px, nombre escrito antes de 1,1 s y puesto antes de 1,7 s (en el ensayo, unos 0,95 y 1,5 s);
- 0 bloques que se vuelven a ocultar al subir;
- las zonas, todas idénticas.

**Resultado esperado.**

| Cifra | Antes (PR-04) | Después (PR-05) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Bloques que se vuelven a ocultar al subir (entrando por #sobre-mi) | 7 de 13 | 0 de 13 |
| Entrada a 375 px: nombre / puesto escritos | 2,7 s / 3,7 s | 0,9 s / 1,5 s |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.328 / 6.466 / 11.806 | 46.311 / 6.466 / 11.783 |

Las demás cifras de `cifras.py` no cambian respecto al PR-04 (las de tiempo, salvo unas centésimas).

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
9591404d5b63897c6c80d31c515c6d040b439647
d33269c9421a2108ab9e0ba4d1e5cbc021134c35
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Entrada más rápida y bloques que no se ocultan al volver a subir

Nombre escrito en unos 0,95 s y puesto en unos 1,5 s (antes 2,7 y 3,7 s); duraciones de 0,6 s y sin
retardo acumulado en Experiencia. ScrollTrigger con once: true: lo ya mostrado no se vuelve a ocultar.

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** Los PR 08, 09 y 10 sustituyen bloques que ya llevan los tiempos nuevos. Si el propietario veta este PR **antes** de aplicarlos, hay que aplicar 08–10 con los valores originales:

| Dónde | Original | Nuevo |
|---|---|---|
| Hero, `FadeIn` de la foto | `duration={1}` | `duration={0.6}` |
| Hero, `FadeIn` del h1 | `duration={1} delay={0.2}` | `duration={0.6} delay={0.05}` |
| Hero, `TypeWriter` del nombre | `delay={1250}` `speed={70}` | `delay={200}` `speed={35}` |
| Hero, `FadeIn` del puesto | `duration={1} delay={1.5}` | `duration={0.6} delay={0.1}` |
| Hero, `TypeWriter` del puesto | `delay={2550}` `speed={40}` | `delay={900}` `speed={20}` |
| Hero, `FadeIn` de la insignia | `duration={1} delay={1.8}` | `duration={0.6} delay={0.4}` |
| Hero, `FadeIn` del párrafo | `duration={1} delay={1.5}` | `duration={0.6} delay={0.5}` |
| Hero, `FadeIn` de las acciones | `duration={1} delay={0.75}` | `duration={0.6} delay={0.6}` |
| Experiencia, `FadeIn` | `duration={1.2} delay={index * 0.4}` | `duration={0.6}` |
| Proyectos, `FadeIn` de las dos tarjetas | `duration={1} delay={index * 0.2}` | `duration={0.6} delay={index * 0.1}` |
| Proyectos, `FadeIn` de la tarjeta ancha | `duration={1} delay={0.4}` | `duration={0.6}` |
| `animations.ts` | `toggleActions: "play none none reverse",` | `once: true,` |

Con el veto, las huellas a partir de este PR no coincidirán: compara solo las zonas, que no cambian. Revertir después de aplicar 08–10 exige revertir también los tiempos dentro de esos archivos con la tabla anterior.

### PR-06 — Ritmo vertical y títulos de sección

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/06-ritmo-vertical` | P2 | Bajo | Sí | Sí |

**Objetivo y evidencia.** Hoy los huecos entre secciones van de 64 a 184 px sin patrón, y el Hero de escritorio deja 184 px vacíos arriba y abajo (D5, D16).

Con este PR:

- entre secciones, 80 px en móvil y 112 px desde `md` (`space-y-20 md:space-y-28`);
- en el Hero, relleno propio en lugar de `py-14 md:py-24`: `pt-24 pb-16 md:pt-32 md:pb-24`. El `min-h-[600px]` desaparece en el PR-08;
- el h2 pasa a negrita, 30 px desde `sm` y 32 px de margen inferior, para distinguirse de los títulos de tarjeta (D13).

El hueco irregular que queda en la cronología (`pb-12`, `mb-10`) se corrige en el PR-09.

**Archivos**: `src/pages/index.astro`, `src/components/TitleSection.astro` (2 archivos, +3 −3).

**Pasos.**

**Paso 1.** En `src/pages/index.astro`, sustituir (1 coincidencia):

```astro
<SectionContainer class="py-14 md:py-24">
```

por:

```astro
<SectionContainer class="pt-24 pb-16 md:pt-32 md:pb-24">
```

**Paso 2.** En `src/pages/index.astro`, sustituir (1 coincidencia):

```astro
<div class="space-y-16 md:space-y-20">
```

por:

```astro
<div class="space-y-20 md:space-y-28">
```

**Paso 3.** En `src/components/TitleSection.astro`, sustituir (1 coincidencia):

```astro
<h2 class="text-2xl font-semibold mb-6 flex gap-x-3 items-center">
```

por:

```astro
<h2 class="mb-8 flex items-center gap-x-3 text-2xl font-bold tracking-tight sm:text-3xl">
```

**Zonas.**

- **Deben cambiar**: `hero` (4/4: 375-claro: tamaño 343×712 → 343×760; 375-oscuro: tamaño 343×712 → 343×760; 1280-claro: tamaño 840×792 → 840×824; 1280-oscuro: tamaño 840×792 → 840×824), `experiencia` (4/4: 375-claro: tamaño 343×2186 → 343×2194; 375-oscuro: tamaño 343×2186 → 343×2194; 1280-claro: tamaño 840×1264 → 840×1276; 1280-oscuro: tamaño 840×1264 → 840×1276), `proyectos` (4/4: 375-claro: tamaño 343×1792 → 343×1800; 375-oscuro: tamaño 343×1792 → 343×1800; 1280-claro: tamaño 840×900 → 840×912; 1280-oscuro: tamaño 840×900 → 840×912), `sobre-mi` (4/4: 375-claro: tamaño 343×1362 → 343×1370; 375-oscuro: tamaño 343×1362 → 343×1370; 1280-claro: tamaño 840×774 → 840×786; 1280-oscuro: tamaño 840×774 → 840×786).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `pie`, `p404`.

**Verificación.** `bash "$V/verificar-pr.sh" 06`.

**Resultado esperado.**

| Cifra | Antes (PR-05) | Después (PR-06) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Contraste mínimo en claro (375 / 1280) | 4,52 / 4,52 | 4,57 / 4,57 |
| Menú, peor contraste con 0–499 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 1,84 / 2,83 · 1,57 / 2,02 | 2,57 / 3,10 · 1,65 / 2,23 |
| Menú, peor contraste con ≥ 500 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 6,02 / 6,02 · 5,20 / 5,13 | 6,02 / 6,02 · 4,26 / 3,32 |
| Estilos de texto distintos (375 / 1280) | 14 / 14 | 15 / 15 |
| Huecos entre secciones, tinta a tinta, a 375 px | 78 / 152 / 64 / 80 | 86 / 168 / 80 / 80 |
| Huecos entre secciones, tinta a tinta, a 1280 px | 184 / 168 / 80 / 112 | 184 / 200 / 112 / 112 |
| Hero, espacio vacío arriba / abajo (375 · 1280) | 78 / 78 · 184 / 184 | 118 / 86 · 216 / 184 |
| Primera pantalla 375×667, borde inferior del puesto / insignia / última acción | 338 / 384 / 626 | 378 / 424 / 666 |
| Primera pantalla 1280×800, borde inferior del puesto / insignia / última acción | 404 / 450 / 600 | 436 / 482 / 632 |
| Alto de la página (375 / 1280) | 6380 / 4094 | 6484 / 4226 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.311 / 6.466 / 11.783 | 46.311 / 6.493 / 11.797 |

Las demás cifras de `cifras.py` no cambian respecto al PR-05 (las de tiempo, salvo unas centésimas).

La fila del menú con ≥ 500 px de scroll baja en oscuro (de 5,20 / 5,13 a 4,26 / 3,32). No es una regresión de este PR:

- con el nuevo ritmo, una captura clara de Proyectos cae bajo la píldora en una de las posiciones que `medir.mjs` muestrea, cada 50 px;
- muestreando cada 10 px, la píldora formada en oscuro ya baja a 3,63 / 3,54 (375 / 1280 px) en `main` y a 3,64 / 3,56 en el PR-05: es el defecto D1 (fondo oscuro translúcido de la píldora);
- el PR-07 lo corrige (§10).

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
0756331bc9f5f03c31d06e9c6e6e52f6ecc47354
d33269c9421a2108ab9e0ba4d1e5cbc021134c35
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Ritmo vertical regular entre secciones y títulos de sección con más peso

Espacio entre secciones de 80 px (móvil) y 112 px (escritorio) en lugar de 64-184 px irregulares;
h2 en negrita, 30 px desde sm y 32 px de margen inferior.

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** Vetable: nada depende de él. Revertir: `git revert`.

### 7.2 Componentes, de arriba abajo

### PR-07 — Menú: contraste en todo el scroll, 16 px en móvil y objetivos de 44 px

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/07-menu` | P1 | Bajo | Sí | No: corrige D1, D2, D15, D17 y D18 |

**Objetivo y evidencia.** Hoy la píldora tarda 500 px de scroll en formarse. Mientras tanto, el texto del menú pasa sobre la foto y el contenido casi sin fondo: contraste de 1,56 a 2,82 (D1). Este PR:

- forma la píldora en los primeros **24 px**, antes de que el contenido llegue debajo;
- le da un fondo más opaco (blanco al 85 % o `slate-950` al 80 %) y borde suave en lugar del negro (D18);
- lleva el texto a `gray-700` en claro, porque sobre las capturas oscuras de los proyectos, `gray-600` bajaba a 5,4;
- da a los enlaces 44 px de alto (D15) y 16 px de letra en móvil (D17);
- usa un *hover* azul en lugar del amarillo (D2).

A 320 px, el menú cabe (307 px) gracias a `px-1` y `whitespace-nowrap`; desde 360 px, `px-2.5`. Se mantienen las propiedades sueltas de la animación y el bloque `@supports not`.

**Archivos**: `src/layouts/Layout.astro`, `src/components/Header.astro`, `src/components/ThemeToggle.astro` (3 archivos, +12 −11).

**Pasos.**

**Paso 1.** En `src/layouts/Layout.astro`, sustituir (1 coincidencia):

```astro
      #header-nav {
        --nav-bg: rgb(229 229 229);
        --nav-border: rgb(0 0 0);
        --nav-shadow: none;
      }

      :root.dark #header-nav {
        --nav-bg: rgb(0 0 0 / 0.3);
        --nav-border: transparent;
        --nav-shadow: 0 5px 50px -5px rgb(0 0 0 / 0.1), 0 0 0 1px rgb(0 0 0 / 0.3);
        border-color: transparent;
      }

      /* Con soporte: la píldora aparece de forma progresiva en los primeros 500px de scroll.
```

por:

```astro
      #header-nav {
        --nav-bg: rgb(255 255 255 / 0.85);
        --nav-border: rgb(226 232 240);
        --nav-shadow: 0 1px 2px rgb(0 0 0 / 0.05), 0 8px 24px -12px rgb(0 0 0 / 0.15);
      }

      :root.dark #header-nav {
        --nav-bg: rgb(2 6 23 / 0.8);
        --nav-border: rgb(255 255 255 / 0.1);
        --nav-shadow: 0 8px 24px -12px rgb(0 0 0 / 0.6);
        border-color: transparent;
      }

      /* Con soporte: la píldora se forma en los primeros 24 px de scroll, antes de que el contenido
         pase por debajo (así el texto del menú nunca queda sobre el contenido sin fondo).
```

(El texto que se busca empieza por un espacio.)

**Paso 2.** En `src/layouts/Layout.astro`, sustituir (1 coincidencia):

```astro
          animation-range: 0 500px;
```

por:

```astro
          animation-range: 0 24px;
```

(El texto que se busca empieza por un espacio.)

**Paso 3.** En `src/components/Header.astro`, sustituir (1 coincidencia):

```astro
class="flex px-3 text-sm font-medium rounded-full text-gray-600 dark:text-gray-200 justify-center items-center"
```

por:

```astro
class="flex items-center justify-center rounded-full px-1 text-base font-medium text-gray-700 dark:text-gray-200 sm:px-3 sm:text-sm"
```

**Paso 4.** En `src/components/Header.astro`, sustituir (1 coincidencia):

```astro
class="relative block px-2 py-2 transition hover:text-yellow-500 dark:hover:text-yellow-400"
```

por:

```astro
class="relative flex h-11 items-center whitespace-nowrap px-1 transition-colors hover:text-blue-700 dark:hover:text-blue-300 min-[360px]:px-2.5"
```

**Paso 5.** En `src/components/ThemeToggle.astro`, sustituir (1 coincidencia):

```astro
rounded-lg text-sm p-2.5
```

por:

```astro
rounded-full text-sm p-2.5
```

**Zonas.**

- **Deben cambiar**: `menu-y0` (4/4: 375-claro: 2.333; 375-oscuro: 2.300; 1280-claro: 1.844; 1280-oscuro: 1.390), `menu-y600` (4/4: 375-claro: 25.800; 375-oscuro: 23.115; 1280-claro: 24.825; 1280-oscuro: 23.210), `p404` (4/4: 375-claro: 2.333; 375-oscuro: 2.300; 1280-claro: 1.844; 1280-oscuro: 1.390).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `hero`, `experiencia`, `proyectos`, `sobre-mi`, `pie`.

La zona `p404` cambia porque la página 404 lleva el mismo menú.

**Verificación.** `bash "$V/verificar-pr.sh" 07`. Además:

- `check.mjs` debe seguir con 1 animación en `#header-nav` en todos los escenarios con JS;
- `navancho.mjs` (incluido en `verificar-pr.sh`): a 320 px, el menú mide 307 px y la letra 16 px; ningún enlace parte su texto en dos líneas;
- en el CSS generado, la animación del menú va en propiedades sueltas: `grep -ho 'animation-range:0 24px' dist/_astro/*.css | wc -l` → 1, y `grep -hoE 'animation:[^;}]*scroll' dist/_astro/*.css | wc -l` → 0.

**Resultado esperado.**

| Cifra | Antes (PR-06) | Después (PR-07) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Menú, peor contraste con 0–499 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 2,57 / 3,10 · 1,65 / 2,23 | 8,87 / 8,87 · 12,57 / 12,61 |
| Menú, peor contraste con ≥ 500 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 6,02 / 6,02 · 4,26 / 3,32 | 7,41 / 7,41 · 12,34 / 11,64 |
| Textos de menos de 16 px a 375 px | 48 | 45 |
| Estilos de texto distintos (375 / 1280) | 15 / 15 | 16 / 15 |
| Objetivos de menos de 44 px (375 / 1280) · de menos de 24 px | 15 / 15 · 0 | 12 / 12 · 0 |
| Menú a 320 px: ancho / tamaño de letra | 318 px / 14 px | 307 px / 16 px |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.311 / 6.493 / 11.797 | 46.311 / 6.514 / 11.848 |

Las demás cifras de `cifras.py` no cambian respecto al PR-06 (las de tiempo, salvo unas centésimas).

Con un muestreo más fino (cada 10 px en lugar de 50, cambiando el paso del bucle de `medir.mjs`), el peor caso del menú tras este PR es 7,41 en claro y 11,64 en oscuro, en todo el scroll. En `main` era 1,00 en claro y 1,54 en oscuro.

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
84721c99d8852b98240f1813701f4068b9408810
d33269c9421a2108ab9e0ba4d1e5cbc021134c35
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Menú: contraste en todo el scroll, texto de 16 px en móvil y objetivos de 44 px

La píldora se forma en los primeros 24 px de scroll (antes 500), con fondo blanco al 85 % o slate-950
al 80 % y borde suave. Enlaces de 44 px de alto, 16 px en móvil y hover azul en lugar de amarillo.

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** No se recomienda vetarlo. Revertir: `git revert`; nada depende de él.

### PR-08 — Hero alineado a la izquierda, foto cuadrada y acciones jerarquizadas

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/08-hero` | P1 | Medio (cambia la composición) | Sí | La composición, sí (§11); los arreglos, no |

**Objetivo y evidencia.** Dirección B (G2, G8). Con los arreglos de D10, D11, D13, D15, D16 y D17:

- texto a la izquierda; foto cuadrada de 96 px (móvil, arriba) o 192 px (escritorio, a la derecha), con `object-cover` y sin anillo azul;
- nombre de 36 px a 48 px desde `sm`;
- puesto en `blue-700` en claro (más contraste que `blue-600`, D10);
- insignia neutra con el punto verde de estado (G3);
- párrafo con énfasis en gris oscuro en lugar de azul, solo en «SCADA, OPC UA y PLC» (D11; vetable: §11);
- acciones de 44 px en el orden elegido: **Contáctame** (relleno), **Ver CV** (borde), LinkedIn y GitHub (enlaces con icono);
- sin `min-h-[600px]`: en escritorio, el h2 de Experiencia y el puesto en Indra asoman ya en la primera pantalla (D16).

La foto mide 455×400 px, así que 192 px no la amplían ni a 2× (384 px).

**Archivos**: `src/components/Hero.astro` (1 archivo, +43 −56). Lleva `__NOMBRE__` (2 veces), `__CORREO__` y `__RUTA_CV__`: conserva los valores actuales (§0.2).

**Pasos.**

**Paso 1.** Sustituir el contenido completo de `src/components/Hero.astro` por:

```astro
---
import FadeIn from "./animations/FadeIn.astro";
import TypeWriter from "./animations/TypeWriter.astro";
---

<div class="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
  <FadeIn y={50} duration={0.6} class="md:order-2">
    <img
      class="h-24 w-24 rounded-xl object-cover shadow-sm ring-1 ring-gray-900/10 dark:ring-white/10 md:h-48 md:w-48 md:rounded-2xl"
      src="/roberto_optimizada.webp"
      alt="__NOMBRE__"
      width="128"
      height="128"
      loading="eager"
      decoding="async"
    />
  </FadeIn>

  <div class="md:order-1">
    <FadeIn y={30} duration={0.6} delay={0.05}>
      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">
        <TypeWriter
          text="__NOMBRE__"
          delay={200}
          speed={35}
          intersect={false}
        />
      </h1>
    </FadeIn>

    <FadeIn y={20} duration={0.6} delay={0.1}>
      <p class="mt-3 text-xl font-semibold text-blue-700 dark:text-blue-400 sm:text-2xl">
        <TypeWriter
          text="Ingeniero de Sistemas SCADA"
          delay={900}
          speed={20}
          cursor={false}
          intersect={false}
        />
      </p>
    </FadeIn>

    <FadeIn y={20} duration={0.6} delay={0.4} class="mt-4">
      <span
        class="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-3 py-1 text-base font-medium text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-200 sm:text-sm"
      >
        <span class="h-2 w-2 rounded-full bg-green-500 motion-safe:animate-pulse" aria-hidden="true"></span>
        Actualmente en Indra Group
      </span>
    </FadeIn>

    <FadeIn y={20} duration={0.6} delay={0.5}>
      <p class="mt-6 max-w-xl text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
        Integro sistemas industriales con <span class="font-semibold text-gray-900 dark:text-white">SCADA, OPC UA y PLC</span>, y construyo aplicaciones web con React, Astro y TypeScript. Me enfoco en soluciones claras, mantenibles y orientadas a problemas reales.
      </p>
    </FadeIn>

    <FadeIn y={20} duration={0.6} delay={0.6}>
      <div class="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="mailto:__CORREO__"
          class="inline-flex h-11 items-center gap-2 rounded-md bg-blue-700 px-4 font-medium text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="size-5" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2"/><path d="m22 6-10 7L2 6"/></svg>
          Contáctame
        </a>

        <a
          href="__RUTA_CV__"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex h-11 items-center gap-2 rounded-md border border-gray-300 bg-white px-4 font-medium text-gray-900 transition-colors hover:bg-gray-50 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="size-5" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6m-4 5H8m8 4H8m2-8H8"/></svg>
          Ver CV
        </a>

        <a
          href="https://www.linkedin.com/in/robertocanoe/"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex h-11 items-center gap-2 rounded-md px-3 font-medium text-gray-700 transition-colors hover:bg-gray-900/5 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="size-5" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.06 2.06 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065m1.782 13.019H3.555V9h3.564zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/></svg>
          LinkedIn
        </a>

        <a
          href="https://github.com/robertcanoe"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex h-11 items-center gap-2 rounded-md px-3 font-medium text-gray-700 transition-colors hover:bg-gray-900/5 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="size-5" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 17.07 3.633 16.7 3.633 16.7c-1.087-.744.084-.729.084-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.776.418-1.305.762-1.605-2.665-.305-5.466-1.332-5.466-5.93 0-1.31.47-2.38 1.236-3.22-.124-.303-.535-1.527.117-3.176 0 0 1.008-.323 3.3 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.289-1.553 3.295-1.23 3.295-1.23.653 1.649.242 2.873.119 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.805 5.624-5.476 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
          GitHub
        </a>
      </div>
    </FadeIn>
  </div>
</div>
```

**Zonas.**

- **Deben cambiar**: `hero` (4/4: 375-claro: tamaño 343×760 → 343×744; 375-oscuro: tamaño 343×760 → 343×744; 1280-claro: tamaño 840×824 → 840×574; 1280-oscuro: tamaño 840×824 → 840×574).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `experiencia`, `proyectos`, `sobre-mi`, `pie`, `p404`.

**Verificación.** `bash "$V/verificar-pr.sh" 08`. Además:

- `grep -c "__NOMBRE__\|__CORREO__\|__RUTA_CV__" src/components/Hero.astro` → 0;
- el `<h1>` del HTML contiene el nombre completo (`check.mjs`, campo `h1`, también sin JS);
- en la tabla de `cifras.py`, el desplazamiento máximo de los bloques del Hero sigue en 0 / 0 px (lo mide `entrada.mjs` dentro de `verificar-pr.sh`).

**Resultado esperado.**

| Cifra | Antes (PR-07) | Después (PR-08) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Menú, peor contraste con 0–499 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 8,87 / 8,87 · 12,57 / 12,61 | 8,96 / 8,89 · 12,06 / 15,10 |
| Menú, peor contraste con ≥ 500 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 7,41 / 7,41 · 12,34 / 11,64 | 7,41 / 7,41 · 13,13 / 11,64 |
| Textos de menos de 16 px a 375 px | 45 | 44 |
| Estilos de texto distintos (375 / 1280) | 16 / 15 | 15 / 15 |
| Objetivos de menos de 44 px (375 / 1280) · de menos de 24 px | 12 / 12 · 0 | 8 / 8 · 0 |
| Huecos entre secciones, tinta a tinta, a 375 px | 86 / 168 / 80 / 80 | 64 / 168 / 80 / 80 |
| Huecos entre secciones, tinta a tinta, a 1280 px | 184 / 200 / 112 / 112 | 96 / 200 / 112 / 112 |
| Hero, espacio vacío arriba / abajo (375 · 1280) | 118 / 86 · 216 / 184 | 96 / 64 · 121 / 96 |
| Primera pantalla 375×667, borde inferior del puesto / insignia / última acción | 378 / 424 / 666 | 344 / 394 / 680 |
| Primera pantalla 1280×800, borde inferior del puesto / insignia / última acción | 436 / 482 / 632 | 220 / 266 / 478 |
| Alto de la página (375 / 1280) | 6484 / 4226 | 6468 / 3976 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.311 / 6.514 / 11.848 | 46.311 / 6.685 / 11.930 |

Las demás cifras de `cifras.py` no cambian respecto al PR-07 (las de tiempo, salvo unas centésimas).

A 375×667, «Ver CV» queda dentro de la primera pantalla. LinkedIn y GitHub van en una segunda fila, justo bajo el borde (680 px de 667); a 390×844 cabe todo. Lo vio el propietario en el prototipo.

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
3a2a9196d8639ae4b56588d3b2d8c2252754c2f5
d33269c9421a2108ab9e0ba4d1e5cbc021134c35
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Hero alineado a la izquierda, foto cuadrada y acciones jerarquizadas

Texto a la izquierda y foto cuadrada a la derecha en escritorio (arriba en móvil). Contáctame como
botón relleno, Ver CV con borde y LinkedIn/GitHub como enlaces con icono, todos de 44 px. Sin min-h-[600px]:
en escritorio la entrada de Indra ya asoma en la primera pantalla.

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.**

- **Composición A** (centrada, foto redonda): es otra variante del archivo completo. Pedirla al propietario y no improvisarla.
- **Palabras web en negrita**: en el párrafo, envolver «React, Astro y TypeScript» en `<span class="font-semibold text-gray-900 dark:text-white">…</span>` (en la misma línea, por el aviso de espacios del README).

Dependencia: el PR-16 cambia el texto de este párrafo; si se veta el PR-08, el PR-16 no se aplica tal cual (§8).

### PR-09 — Experiencia: cronología limpia

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/09-experiencia` | P1 | Bajo | Sí | Sí |

**Objetivo y evidencia.** «OT primero y ordenar» (G7). Se corrigen D5, D7, D13, D17 y D20:

- el icono de calendario con halo de color fijo se sustituye por un punto de 12 px sobre la línea: azul con halo suave en el puesto actual y gris en los demás;
- la fecha va arriba, en 16 px en móvil (14 px desde `sm`), con la insignia «Actual» a su lado;
- puesto (18/20 px) y empresa (16 px) en dos niveles;
- viñetas de 16 px con ancho de lectura (`max-w-prose`);
- sin escalados ni cambios de color al pasar el ratón: no es interactivo;
- sin `pb-12` en el contenedor ni `mb-10` en la última entrada (D5).

El texto leído del título no cambia: «Puesto · Empresa», con el separador solo para lectores de pantalla.

**Archivos**: `src/components/Experience.astro` (1 archivo, +34 −31).

**Pasos.**

**Paso 1.** En `src/components/Experience.astro`, sustituir desde la línea del marcador siguiente (aparece 1 vez) hasta el final del archivo:

```astro
<div class="relative sm:mx-12 pb-12">
```

por:

```astro
<div class="relative sm:mx-12">
  {
    EXPERIENCE.map((experience, index) => (
      <FadeIn x={-30} duration={0.6}>
        <div
          class:list={[
            "relative ms-3 border-s border-gray-200 ps-6 dark:border-gray-800",
            index < EXPERIENCE.length - 1 && "pb-10",
          ]}
        >
          <span
            class:list={[
              "absolute -start-[6.5px] top-1.5 h-3 w-3 rounded-full sm:top-1",
              experience.current
                ? "bg-blue-700 ring-4 ring-blue-700/15 dark:bg-blue-400 dark:ring-blue-400/20"
                : "bg-gray-300 dark:bg-gray-600",
            ]}
            aria-hidden="true"
          />
          <p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-medium text-gray-600 dark:text-gray-400 sm:text-sm">
            <span>{experience.startDate} - {experience.endDate}</span>
            {experience.current && (
              <span class="inline-flex items-center gap-1.5 rounded-md border border-green-300 bg-green-50 px-2.5 py-0.5 text-base font-medium text-green-800 dark:border-green-800 dark:bg-green-900/30 dark:text-green-300 sm:text-sm">
                <span class="h-1.5 w-1.5 rounded-full bg-green-500 motion-safe:animate-pulse"></span>
                Actual
              </span>
            )}
          </p>
          <h3 class="mt-2 text-lg font-semibold text-gray-900 dark:text-white sm:text-xl">
            {experience.title} <span class="sr-only">· </span><span class="block text-base font-medium text-gray-700 dark:text-gray-300">{experience.company}</span>
          </h3>
          <p class="mt-1 text-base text-gray-600 dark:text-gray-400">{experience.location}</p>
          <ul class="mt-4 max-w-prose list-disc space-y-2 ps-4 text-base text-gray-600 dark:text-gray-400">
            {experience.description.map((item) => (
              <li>{item}</li>
            ))}
          </ul>
        </div>
      </FadeIn>
    ))
  }
</div>
```

**Zonas.**

- **Deben cambiar**: `experiencia` (4/4: 375-claro: tamaño 343×2194 → 343×2130; 375-oscuro: tamaño 343×2194 → 343×2130; 1280-claro: tamaño 840×1276 → 840×1338; 1280-oscuro: tamaño 840×1276 → 840×1338).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `hero`, `proyectos`, `sobre-mi`, `pie`, `p404`.

**Verificación.** `bash "$V/verificar-pr.sh" 09`. Además:

- el texto de cada `h3` sigue siendo «Puesto · Empresa». Para el primero, desde la raíz del repositorio:

  ```bash
  python3 -c 'import re,html;t=open("dist/index.html").read();h=re.search(r"id=.experiencia.*?<h3[^>]*>(.*?)</h3>",t,re.S).group(1);print(html.unescape(re.sub(r"<[^>]+>","",h)))'
  ```

  → `Ingeniero de Sistemas SCADA · Indra Group`;
- en la tabla de `cifras.py`, «Espacios perdidos junto a etiquetas» sigue en 0 / 0. La fecha va en su propio `<span>`: así, junto a la insignia «Actual», no queda texto pegado a una etiqueta.

**Resultado esperado.**

| Cifra | Antes (PR-08) | Después (PR-09) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Contraste mínimo en claro (375 / 1280) | 4,57 / 4,57 | 4,94 / 4,94 |
| Menú, peor contraste con ≥ 500 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 7,41 / 7,41 · 13,13 / 11,64 | 7,41 / 7,41 · 13,05 / 13,04 |
| Textos de menos de 16 px a 375 px | 44 | 39 |
| Estilos de texto distintos (375 / 1280) | 15 / 15 | 13 / 13 |
| Huecos entre secciones, tinta a tinta, a 375 px | 64 / 168 / 80 / 80 | 64 / 80 / 80 / 80 |
| Huecos entre secciones, tinta a tinta, a 1280 px | 96 / 200 / 112 / 112 | 96 / 112 / 112 / 112 |
| Alto de la página (375 / 1280) | 6468 / 3976 | 6404 / 4038 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.311 / 6.685 / 11.930 | 46.311 / 6.718 / 11.745 |

Las demás cifras de `cifras.py` no cambian respecto al PR-08 (las de tiempo, salvo unas centésimas).

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
f4ac941cf7f1dfb14e9e85c5f1ff1f9274971ca6
d33269c9421a2108ab9e0ba4d1e5cbc021134c35
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Experiencia: cronología limpia con fecha, puesto y empresa en niveles

Punto de 12 px en la línea (azul en el puesto actual) en lugar del icono de calendario con halo de
color fijo. Fecha visible arriba, puesto en 18-20 px y empresa debajo; viñetas de 16 px a ancho de lectura.

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** Vetable. El PR-15 (texto de LinkedIn) añade el resumen sobre esta maquetación: si se veta el PR-09, el paso 3 del PR-15 no se aplica tal cual (§8). Revertir: primero el PR-15 si está aplicado y después este.

### PR-10 — Proyectos: tarjetas de igual altura con capturas 16:9 sin recorte

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/10-proyectos` | P1 | Bajo | Sí | Sí |

**Objetivo y evidencia.** «Tarjetas 2+1 bien proporcionadas» (G6). Se corrigen D3, D8, D9, D15, D17 y D20:

- cada captura se ve **entera** dentro de un panel 16:9 con margen interior;
- la tarjeta ancha deja de recortar el logotipo del Museo y desaparece la franja de 14 px;
- las dos tarjetas superiores tienen la misma altura;
- títulos de 20 px en las tres;
- etiquetas de 16 px en móvil; botones «Ver demo» (relleno) y «Código» (borde) de 44 px;
- anillo de foco dentro del panel (`outline-offset` −6 px), para que `overflow-hidden` no lo recorte;
- escala de la captura solo con `motion-safe:`.

Las capturas existentes (1912×1001, 1399×699 y 1920×1080 px) se mantienen, con el mismo `loading="lazy"`. BrewScada sigue solo con «Código».

**Archivos**: `src/components/Projects.astro` (1 archivo, +63 −73).

**Pasos.**

**Paso 1.** En `src/components/Projects.astro`, sustituir desde la línea del marcador siguiente (aparece 1 vez) hasta el final del archivo:

```astro
{/* Primeros dos proyectos en grid de 2 columnas */}
```

por:

```astro
{/* Primeros dos proyectos en grid de 2 columnas */}
<div class="grid grid-cols-1 gap-8 md:grid-cols-2">
  {
    projects.slice(0, 2).map(({ image, title, description, tags, href, demo, repo }, index) => (
      <FadeIn y={50} duration={0.6} delay={index * 0.1} class="h-full">
        <HoverScale class="h-full">
          <article class="flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <a href={href} target="_blank" rel="noopener" class="flex aspect-video shrink-0 items-center justify-center bg-gray-100 p-4 focus-visible:outline-offset-[-6px] dark:bg-gray-800/60">
              <img
                class="max-h-full max-w-full rounded-md shadow-sm ring-1 ring-gray-900/10 transition-transform duration-300 motion-safe:hover:scale-105 dark:ring-white/10"
                src={image}
                alt={`Captura de pantalla del proyecto ${title}`}
                loading="lazy"
                decoding="async"
                fetchpriority="low"
              />
            </a>
            <div class="flex flex-1 flex-col p-6">
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
                <a href={href} target="_blank" rel="noopener" class="underline-offset-4 hover:underline">
                  {title}
                </a>
              </h3>
              <p class="mt-3 flex-1 leading-relaxed text-gray-600 dark:text-gray-300">{description}</p>
              <div class="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span class="rounded-md bg-gray-100 px-2.5 py-1 text-base font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300 sm:text-sm">
                    {tag}
                  </span>
                ))}
              </div>
              <div class="mt-6 flex flex-wrap gap-3">
                {demo && (
                  <a
                    href={demo}
                    target="_blank"
                    rel="noopener"
                    class="inline-flex h-11 items-center gap-2 rounded-md bg-blue-700 px-4 font-medium text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    Ver demo
                  </a>
                )}
                {repo && (
                  <a
                    href={repo}
                    target="_blank"
                    rel="noopener"
                    class="inline-flex h-11 items-center gap-2 rounded-md border border-gray-300 px-4 font-medium text-gray-900 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
                  >
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd" /></svg>
                    Código
                  </a>
                )}
              </div>
            </div>
          </article>
        </HoverScale>
      </FadeIn>
    ))
  }
</div>

{/* Tercer proyecto destacado en ancho completo */}
<div class="mt-8">
  {
    projects.slice(2, 3).map(({ image, title, description, tags, href, demo, repo }) => (
      <FadeIn y={50} duration={0.6}>
        <HoverScale>
          <article class="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900 md:grid md:grid-cols-2">
            <a href={href} target="_blank" rel="noopener" class="flex aspect-video shrink-0 items-center justify-center bg-gray-100 p-4 focus-visible:outline-offset-[-6px] dark:bg-gray-800/60 md:aspect-auto md:p-6">
              <img
                class="max-h-full max-w-full rounded-md shadow-sm ring-1 ring-gray-900/10 transition-transform duration-300 motion-safe:hover:scale-105 dark:ring-white/10"
                src={image}
                alt={`Captura de pantalla del proyecto ${title}`}
                loading="lazy"
                decoding="async"
                fetchpriority="low"
              />
            </a>
            <div class="flex flex-col justify-center p-6">
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
                <a href={href} target="_blank" rel="noopener" class="underline-offset-4 hover:underline">
                  {title}
                </a>
              </h3>
              <p class="mt-3 leading-relaxed text-gray-600 dark:text-gray-300">{description}</p>
              <div class="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span class="rounded-md bg-gray-100 px-2.5 py-1 text-base font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300 sm:text-sm">
                    {tag}
                  </span>
                ))}
              </div>
              <div class="mt-6 flex flex-wrap gap-3">
                {demo && (
                  <a
                    href={demo}
                    target="_blank"
                    rel="noopener"
                    class="inline-flex h-11 items-center gap-2 rounded-md bg-blue-700 px-4 font-medium text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    Ver demo
                  </a>
                )}
                {repo && (
                  <a
                    href={repo}
                    target="_blank"
                    rel="noopener"
                    class="inline-flex h-11 items-center gap-2 rounded-md border border-gray-300 px-4 font-medium text-gray-900 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
                  >
                    <svg fill="currentColor" class="w-4 h-4" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.6 9.6 0 0 1 12 6.844a9.6 9.6 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2" clip-rule="evenodd"/></svg>
                    Código
                  </a>
                )}
              </div>
            </div>
          </article>
        </HoverScale>
      </FadeIn>
    ))
  }
</div>
```

**Zonas.**

- **Deben cambiar**: `proyectos` (4/4: 375-claro: tamaño 343×1800 → 343×1768; 375-oscuro: tamaño 343×1800 → 343×1768; 1280-claro: tamaño 840×912 → 840×939; 1280-oscuro: tamaño 840×912 → 840×939).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `hero`, `experiencia`, `sobre-mi`, `pie`, `p404`.

**Verificación.** `bash "$V/verificar-pr.sh" 10`. En la tabla de `cifras.py`, «Foco poco visible» queda en 0/19 en los tres casos: las tres capturas pasan a ≥ 1.

**Resultado esperado.**

| Cifra | Antes (PR-09) | Después (PR-10) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Menú, peor contraste con ≥ 500 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 7,41 / 7,41 · 13,05 / 13,04 | 7,41 / 7,41 · 13,28 / 13,14 |
| Textos de menos de 16 px a 375 px | 39 | 23 |
| Estilos de texto distintos (375 / 1280) | 13 / 13 | 12 / 13 |
| Objetivos de menos de 44 px (375 / 1280) · de menos de 24 px | 8 / 8 · 0 | 3 / 3 · 0 |
| Alto de la página (375 / 1280) | 6404 / 4038 | 6371 / 4064 |
| Foco poco visible, paradas < 1 / total (1280 claro · 1280 oscuro · 375 claro) | 2/19 · 2/19 · 3/19 | 0/19 · 0/19 · 0/19 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.311 / 6.718 / 11.745 | 46.311 / 6.651 / 11.718 |

Las demás cifras de `cifras.py` no cambian respecto al PR-09 (las de tiempo, salvo unas centésimas).

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
e9e1f692767b375bda53d2c91787d59a95995c43
d33269c9421a2108ab9e0ba4d1e5cbc021134c35
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Proyectos: tarjetas de igual altura con capturas 16:9 sin recorte

Capturas completas en un panel 16:9 (antes recortadas a 192 px de alto o a 1,4:1 en la tarjeta ancha),
tarjetas de la misma altura, etiquetas de 16 px en móvil y botones de 44 px.

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** Vetable: nada depende de él. Revertir: `git revert`.

### PR-11 — Sobre mí: Automatización Industrial delante y logos ordenados

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/11-sobre-mi` | P1 | Bajo | Sí | Sí (cada parte: §11) |

**Objetivo y evidencia.** G1 y G3 («OT/SCADA delante», un solo acento). Se corrigen D11, D14, D17 y D20, y se reduce D12:

- el bloque «Automatización Industrial» va **antes** que los logos, con etiquetas neutras de 16 px en lugar del naranja;
- los énfasis del texto pasan de azul a gris oscuro y se quitan los 2 subrayados: no son enlaces;
- los párrafos se limitan a `max-w-prose` (65 `ch`, 692 px), como en el prototipo B: la media de caracteres por línea pasa de 104 / 90 / 86 a 83 / 68 / 86. Dos párrafos siguen por encima de 80 (§11, duda 6);
- los logos miden 40 px, en 3 columnas (5 desde `sm`), con nombres de 16 px en móvil;
- la escala al pasar el ratón solo actúa con `motion-safe:`.

No cambia ningún texto.

**Archivos**: `src/components/AboutMe.astro` (1 archivo, +63 −61).

**Pasos.**

**Paso 1.** En `src/components/AboutMe.astro`, sustituir (4 coincidencias; se sustituyen todas):

```astro
font-semibold text-blue-600 dark:text-blue-400
```

por:

```astro
font-semibold text-gray-900 dark:text-white
```

**Paso 2.** En `src/components/AboutMe.astro`, sustituir (2 coincidencias; se sustituyen todas):

```astro
 class="underline"
```

por:

```astro

```

(El texto que se busca empieza por un espacio y se sustituye por nada: se borra.)

**Paso 3.** En `src/components/AboutMe.astro`, sustituir (3 coincidencias; se sustituyen todas):

```astro
<p class="text-gray-600 dark:text-gray-400">
```

por:

```astro
<p class="max-w-prose text-gray-600 dark:text-gray-400">
```

**Paso 4.** En `src/components/AboutMe.astro`, sustituir desde la línea del marcador siguiente (aparece 1 vez) hasta el final del archivo:

```astro
<div class="flex flex-col gap-4 mt-14 w-full">
```

por:

```astro
<div class="mt-12 flex w-full flex-col gap-10">
  <!-- Sección Industrial (primero: es el perfil profesional) -->
  <div>
    <h3 class="text-lg font-semibold sm:text-xl">Automatización Industrial</h3>
    <div class="mt-4 flex flex-wrap gap-3">
      {
        [
          "SCADA",
          "OPC UA",
          "PLC",
          "Siemens S7",
          "Automatización OT",
          ".NET",
          "Docker",
        ].map((tech) => (
          <span class="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-base font-medium text-gray-800 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200">
            {tech}
          </span>
        ))
      }
    </div>
  </div>

  <div>
    <h3 class="text-lg font-semibold sm:text-xl">Habilidades principales</h3>
    <ul class="mt-4 grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-5">
      {
        SKILLS.map((skill) => (
          <li class="flex flex-col items-center gap-2 transition-transform motion-safe:hover:scale-110">
            {skill.logoDark ? (
              <>
                <img
                  src={`/${skill.logo}`}
                  alt=""
                  class="h-10 w-10 object-contain dark:hidden"
                  loading="lazy"
                />
                <img
                  src={`/${skill.logoDark}`}
                  alt=""
                  class="hidden h-10 w-10 object-contain dark:block"
                  loading="lazy"
                />
              </>
            ) : (
              <img
                src={`/${skill.logo}`}
                alt=""
                class="h-10 w-10 object-contain"
                loading="lazy"
              />
            )}
            <span class="text-center text-base text-gray-700 dark:text-gray-300 sm:text-sm">
              {skill.name}
            </span>
          </li>
        ))
      }
    </ul>
  </div>
</div>
```

**Zonas.**

- **Deben cambiar**: `sobre-mi` (4/4: 375-claro: tamaño 343×1370 → 343×1394; 375-oscuro: tamaño 343×1370 → 343×1394; 1280-claro: tamaño 840×786 → 840×830; 1280-oscuro: tamaño 840×786 → 840×830).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `hero`, `experiencia`, `proyectos`, `pie`, `p404`.

**Verificación.** `bash "$V/verificar-pr.sh" 11`. En la tabla de `cifras.py`, «Espacios perdidos junto a etiquetas» sigue en 0 / 0: los espacios junto a los `<span>` de los párrafos no se tocan, solo cambian sus clases.

**Resultado esperado.**

| Cifra | Antes (PR-10) | Después (PR-11) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Contraste mínimo en claro (375 / 1280) | 4,94 / 4,94 | 5,86 / 5,50 |
| Menú, peor contraste con ≥ 500 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 7,41 / 7,41 · 13,28 / 13,14 | 7,41 / 7,41 · 13,44 / 13,14 |
| Textos de menos de 16 px a 375 px | 23 | 1 |
| Estilos de texto distintos (375 / 1280) | 12 / 13 | 10 / 12 |
| Alto de la página (375 / 1280) | 6371 / 4064 | 6395 / 4108 |
| Párrafos de más de 80 caracteres por línea a 1280 px | 3 | 2 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.311 / 6.651 / 11.718 | 46.311 / 6.548 / 11.678 |

Las demás cifras de `cifras.py` no cambian respecto al PR-10 (las de tiempo, salvo unas centésimas).

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
510741aec33479190cb1475c26cb7beec8074667
d33269c9421a2108ab9e0ba4d1e5cbc021134c35
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Sobre mí: Automatización Industrial delante y logos ordenados

Las etiquetas OT van antes que los logos web y con el estilo neutro del sitio (sin naranja). Énfasis
en gris oscuro en lugar de azul (no son enlaces), sin subrayados, párrafos a ancho de lectura y logos de
40 px en 3/5 columnas.

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** Vetable. El PR-18 añade etiquetas a la lista de este bloque: si se veta el PR-11, el PR-18 no se aplica tal cual (§8). El PR-17 sí se aplica igual. Revertir: primero el 18 si está aplicado.

### PR-12 — Pie alineado con la columna

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/12-pie` | P2 | Bajo | Sí | Sí |

**Objetivo y evidencia.** D6: la caja translúcida del pie es más ancha que la columna (896 frente a 840 px), se desalinea 28 px y en oscuro casi no se ve.

Se sustituye por:

- una línea superior `gray-200` / `gray-800` alineada con la columna de 840 px;
- el texto en 16 px en móvil (14 desde `sm`).

El texto del copyright no cambia. Para no escribirlo, se edita con dos sustituciones.

**Archivos**: `src/components/Footer.astro` (1 archivo, +3 −7).

**Pasos.**

**Paso 1.** En `src/components/Footer.astro`, sustituir (1 coincidencia):

```astro
<footer
  class="rounded-lg shadow m-4 bg-black/5 dark:bg-black/20 backdrop-blur-lg w-full mx-auto container lg:max-w-4xl md:max-w-2xl mb-10 flex justify-center"
>
  <div
    class="w-full max-w-screen-xl p-4 md:flex md:items-center md:justify-between"
  >
    <span
      class="text-sm sm:text-center text-zinc-800/90 dark:text-zinc-200/90"
      >© {currentYear}
```

por:

```astro
<footer class="px-4">
  <div
    class="mx-auto w-full border-t border-gray-200 py-8 text-base text-gray-600 dark:border-gray-800 dark:text-gray-400 sm:text-sm lg:w-[840px]"
  >
    <p>© {currentYear}
```

**Paso 2.** En `src/components/Footer.astro`, sustituir (1 coincidencia):

```astro
Todos los derechos reservados.</span>
```

por:

```astro
Todos los derechos reservados.</p>
```

**Zonas.**

- **Deben cambiar**: `pie` (4/4: 375-claro: tamaño 375×80 → 375×113; 375-oscuro: tamaño 375×80 → 375×113; 1280-claro: tamaño 896×52 → 1280×85; 1280-oscuro: tamaño 896×52 → 1280×85), `p404` (4/4: 375-claro: 32.529; 375-oscuro: 32.529; 1280-claro: 52.996; 1280-oscuro: 52.996).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `hero`, `experiencia`, `proyectos`, `sobre-mi`.

**Verificación.** `bash "$V/verificar-pr.sh" 12`. En la tabla de `cifras.py`, el pie a 1280 px queda en «caja 0–1280 · texto en x = 220»: el `<footer>` ocupa todo el ancho y la línea y el texto van en un bloque de 840 px centrado (x = 220–1060), alineado con los h2. La zona `p404` también cambia porque la página 404 usa el mismo pie.

**Resultado esperado.**

| Cifra | Antes (PR-11) | Después (PR-12) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Textos de menos de 16 px a 375 px | 1 | 0 |
| Estilos de texto distintos (375 / 1280) | 10 / 12 | 9 / 12 |
| Huecos entre secciones, tinta a tinta, a 375 px | 64 / 80 / 80 / 80 | 64 / 80 / 80 / 64 |
| Huecos entre secciones, tinta a tinta, a 1280 px | 96 / 112 / 112 / 112 | 96 / 112 / 112 / 96 |
| Alto de la página (375 / 1280) | 6395 / 4108 | 6372 / 4085 |
| Pie a 1280 px: caja y comienzo del texto (los h2 empiezan en x = 220) | caja 192–1088 · texto en x = 208 | caja 0–1280 · texto en x = 220 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.311 / 6.548 / 11.678 | 46.311 / 6.330 / 11.514 |

Las demás cifras de `cifras.py` no cambian respecto al PR-11 (las de tiempo, salvo unas centésimas).

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
1323b8463dcea9464a48d5c72255b7f3c89ef741
d33269c9421a2108ab9e0ba4d1e5cbc021134c35
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Pie de página alineado con la columna de contenido

Sin caja translúcida: línea superior y texto alineados con la columna de 840 px; texto de 16 px
en móvil.

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** Vetable: nada depende de él. Revertir: `git revert`.

### 7.3 Pulido

### PR-13 — Página 404 coherente

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/13-pagina-404` | P2 | Bajo | Sí, solo en la 404 | Sí |

**Objetivo y evidencia.** En la 404, `main` no ocupa el alto disponible y el pie queda a media pantalla (D23); la etiqueta «Error 404» mide 14 px en móvil y el botón, 40 px. Este PR:

- añade `flex-1` a `main` (el `body` ya es una columna flexible);
- pone la etiqueta en 16 px en móvil y en `blue-700` en claro;
- deja el botón como los del Hero: 44 px y `rounded-md`.

**Archivos**: `src/pages/404.astro` (1 archivo, +3 −3).

**Pasos.**

**Paso 1.** En `src/pages/404.astro`, sustituir (1 coincidencia):

```astro
<main class="px-4 pb-16 md:pb-24">
```

por:

```astro
<main class="flex-1 px-4 pb-16 md:pb-24">
```

**Paso 2.** En `src/pages/404.astro`, sustituir (1 coincidencia):

```astro
class="text-sm font-semibold text-blue-600 dark:text-blue-400"
```

por:

```astro
class="text-base font-semibold text-blue-700 dark:text-blue-400 sm:text-sm"
```

**Paso 3.** En `src/pages/404.astro`, sustituir (1 coincidencia):

```astro
class="mt-8 inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
```

por:

```astro
class="mt-8 inline-flex h-11 items-center rounded-md bg-blue-700 px-5 font-medium text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700"
```

**Zonas.**

- **Deben cambiar**: `p404` (4/4: 375-claro: 21.297; 375-oscuro: 17.349; 1280-claro: 12.838; 1280-oscuro: 7.858).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `hero`, `experiencia`, `proyectos`, `sobre-mi`, `pie`.

**Verificación.** `bash "$V/verificar-pr.sh" 13`, que en este PR revisa también `/404` con `check.mjs`: 0 incidencias y 0 violaciones de axe.

**Resultado esperado.**

| Cifra | Antes (PR-12) | Después (PR-13) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| check.mjs en /404 (10 escenarios): incidencias · violaciones de axe | — | 0 · 0 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.311 / 6.330 / 11.514 | 46.311 / 6.318 / 11.525 |

Las demás cifras de `cifras.py` no cambian respecto al PR-12 (las de tiempo, salvo unas centésimas).

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
aced0671de3f8d1c1fc7f53e478518667f74926b
d33269c9421a2108ab9e0ba4d1e5cbc021134c35
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Página 404: pie al final de la pantalla y botón de 44 px

main con flex-1 para que el pie no quede a media pantalla; etiqueta de 16 px en móvil y botón con el
estilo de los del Hero.

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** Vetable: nada depende de él. Revertir: `git revert`.

### PR-14 — Logo de MySQL visible en oscuro

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/14-mysql-oscuro` | P2 | Bajo | Sí, solo en oscuro | Sí |

**Objetivo y evidencia.** D14: el logo de MySQL (`#00546b`) sobre el fondo oscuro da 2,38:1 y casi desaparece.

La solución es una variante blanca con los mismos trazados (`mysql_dark.svg`), que el componente ya sabe mostrar en oscuro (`logoDark`, como Astro). Es un archivo local: la CSP no cambia.

**Archivos**: `public/assets/logos/tech/mysql_dark.svg` (nuevo), `src/components/AboutMe.astro` (2 archivos, +2 −1).

**Pasos.**

**Paso 1.** Ejecutar desde la raíz del repositorio:

```bash
sed 's/fill="#00546b"/fill="#fff"/g' public/assets/logos/tech/mysql.svg > public/assets/logos/tech/mysql_dark.svg
```

**Paso 2.** En `src/components/AboutMe.astro`, sustituir (1 coincidencia):

```astro
  { name: "MySQL", logo: "assets/logos/tech/mysql.svg" },
```

por:

```astro
  { name: "MySQL", logo: "assets/logos/tech/mysql.svg", logoDark: "assets/logos/tech/mysql_dark.svg" },
```

(El texto que se busca empieza por un espacio.)

Comprobación del archivo nuevo: `grep -o 'fill="#fff"' public/assets/logos/tech/mysql_dark.svg | wc -l` → 2 y `grep -c '#00546b' public/assets/logos/tech/mysql_dark.svg` → 0.

**Zonas.**

- **Deben cambiar**: `sobre-mi` (2/4: 375-oscuro: 280; 1280-oscuro: 280).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `hero`, `experiencia`, `proyectos`, `pie`, `p404`.

**Verificación.** `bash "$V/verificar-pr.sh" 14`.

**Resultado esperado.**

| Cifra | Antes (PR-13) | Después (PR-14) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.311 / 6.318 / 11.525 | 46.311 / 6.318 / 11.531 |

Las demás cifras de `cifras.py` no cambian respecto al PR-13 (las de tiempo, salvo unas centésimas).

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
f4c2a291f85fbefe3039a6943788025a5c5f8a44
2650470e5889795bddb68793680053160032a2c3
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Logo de MySQL visible en el tema oscuro

Variante blanca del logo (mysql_dark.svg, mismos trazados) para el tema oscuro: el azul #00546b
daba 2,38:1 sobre el fondo.

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** Vetable: nada depende de él. Revertir: `git revert`, que borra también el SVG nuevo.

### 7.4 Contenido aprobado por el propietario (PR separados)

Son cambios de texto que el propietario aprobó el 17-12-2026. Van al final y por separado para poder vetar cada uno sin tocar el diseño. No se inventa nada:

- el texto de Indra es **literal** del perfil de LinkedIn, que facilitó el propietario;
- los demás son las frases exactas que aprobó.

### PR-15 — Experiencia en Indra: texto literal de LinkedIn

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/15-experiencia-linkedin` | Contenido | Bajo | Sí | Sí |

**Objetivo y evidencia.** Las 4 viñetas actuales de Indra no coinciden con el perfil de LinkedIn del propietario (hablan de «SCADA web… mediante arquitecturas web»). El propietario pidió un PR de contenido aparte con su texto y eligió su forma («como en el prototipo»):

- el resumen, «Integración y desarrollo de soluciones SCADA para entornos industriales (Industria 4.0)», va **sin punto final**, como en LinkedIn, en un párrafo antes de la lista;
- las **5 funciones** van como viñetas, sin el rótulo «Funciones principales:».

Se añade el campo opcional `summary` a la interfaz `Experience` y su párrafo en la plantilla. Las otras entradas no lo usan y no cambian. Puesto, empresa, ubicación y fechas («Junio 2026», «Actualidad») no cambian.

**Archivos**: `src/components/Experience.astro` (1 archivo, +17 −5).

**Pasos.**

**Paso 1.** En `src/components/Experience.astro`, sustituir (1 coincidencia):

```astro
  endDate: string
  description: string[]
```

por:

```astro
  endDate: string
  /** Frase de resumen opcional antes de la lista. */
  summary?: string
  description: string[]
```

(El texto que se busca empieza por un espacio.)

**Paso 2.** En `src/components/Experience.astro`, sustituir (1 coincidencia):

```astro
    current: true,
    description: [
      "Integración y desarrollo de soluciones SCADA web para entornos industriales (Industria 4.0).",
      "Desarrollo y configuración de interfaces HMI/SCADA mediante arquitecturas web.",
      "Implementación de pasarelas de comunicación OT/IT conectando PLCs y dispositivos de planta mediante OPC UA y S7 Plus.",
      "Integración de datos de planta con sistemas corporativos MES para la monitorización en tiempo real."
    ]
```

por:

```astro
    current: true,
    summary: "Integración y desarrollo de soluciones SCADA para entornos industriales (Industria 4.0)",
    description: [
      "Puesta en marcha y comisionado en fábrica de las líneas de producción para programas de Defensa en Córdoba.",
      "Desarrollo y configuración de interfaces HMI y sistemas SCADA con WinCC Unified.",
      "Implementación de pasarelas de comunicación OT/IT conectando PLCs y dispositivos de planta mediante canales y protocolos OPC UA y S7 Plus.",
      "Integración de datos de planta con sistemas corporativos MES para la monitorización en tiempo real.",
      "Pruebas de campo, verificación de señales y diagnóstico de comunicaciones industriales en entorno de fabricación."
    ]
```

(El texto que se busca empieza por un espacio.)

**Paso 3.** En `src/components/Experience.astro`, sustituir (1 coincidencia):

```astro
          <p class="mt-1 text-base text-gray-600 dark:text-gray-400">{experience.location}</p>
          <ul class="mt-4 max-w-prose list-disc space-y-2 ps-4 text-base text-gray-600 dark:text-gray-400">
```

por:

```astro
          <p class="mt-1 text-base text-gray-600 dark:text-gray-400">{experience.location}</p>
          {experience.summary && (
            <p class="mt-4 max-w-prose text-base text-gray-700 dark:text-gray-300">{experience.summary}</p>
          )}
          <ul
            class:list={[
              "max-w-prose list-disc space-y-2 ps-4 text-base text-gray-600 dark:text-gray-400",
              experience.summary ? "mt-3" : "mt-4",
            ]}
          >
```

(El texto que se busca empieza por un espacio.)

**Zonas.**

- **Deben cambiar**: `experiencia` (4/4: 375-claro: tamaño 343×2130 → 343×2366; 375-oscuro: tamaño 343×2130 → 343×2366; 1280-claro: tamaño 840×1338 → 840×1430; 1280-oscuro: tamaño 840×1338 → 840×1430).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `hero`, `proyectos`, `sobre-mi`, `pie`, `p404`.

**Verificación.** `bash "$V/verificar-pr.sh" 15`. Además, comparar el texto renderizado con el de LinkedIn, palabra por palabra:

```bash
grep -o 'Puesta en marcha[^<]*\|Desarrollo y configuración[^<]*\|Implementación de pasarelas[^<]*\|Integración de datos[^<]*\|Pruebas de campo[^<]*\|Integración y desarrollo de soluciones SCADA[^<]*' dist/index.html
```

Salida esperada, en este orden (6 líneas):

```text
Integración y desarrollo de soluciones SCADA para entornos industriales (Industria 4.0)
Puesta en marcha y comisionado en fábrica de las líneas de producción para programas de Defensa en Córdoba.
Desarrollo y configuración de interfaces HMI y sistemas SCADA con WinCC Unified.
Implementación de pasarelas de comunicación OT/IT conectando PLCs y dispositivos de planta mediante canales y protocolos OPC UA y S7 Plus.
Integración de datos de planta con sistemas corporativos MES para la monitorización en tiempo real.
Pruebas de campo, verificación de señales y diagnóstico de comunicaciones industriales en entorno de fabricación.
```

**Resultado esperado.**

| Cifra | Antes (PR-14) | Después (PR-15) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Menú, peor contraste con ≥ 500 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 7,41 / 7,41 · 13,44 / 13,14 | 7,41 / 7,41 · 12,48 / 13,75 |
| Alto de la página (375 / 1280) | 6372 / 4085 | 6608 / 4177 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.311 / 6.318 / 11.531 | 46.311 / 6.318 / 11.672 |

Las demás cifras de `cifras.py` no cambian respecto al PR-14 (las de tiempo, salvo unas centésimas).

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
1810711431f6b8b2d3f7835d8f1a5bf3c1ea057f
2650470e5889795bddb68793680053160032a2c3
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Experiencia en Indra: texto literal del perfil de LinkedIn

Resumen y cinco funciones tal como figuran en el perfil de LinkedIn del propietario, a petición suya.
Campo opcional summary en la interfaz Experience.

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** Vetable: no aplicarlo deja las 4 viñetas actuales. Depende del PR-09 (paso 3). Revertir: `git revert`.

### PR-16 — Hero: el desarrollo web, fuera del trabajo

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/16-hero-web-fuera-del-trabajo` | Contenido | Bajo | Sí | Sí |

**Objetivo y evidencia.** El propietario indicó que el desarrollo web es una afición fuera de su trabajo y aprobó este texto: «…PLC, y construyo aplicaciones web…» pasa a «…PLC y, fuera del trabajo, construyo aplicaciones web…».

**Archivos**: `src/components/Hero.astro` (1 archivo, +1 −1).

**Pasos.**

**Paso 1.** En `src/components/Hero.astro`, sustituir (1 coincidencia):

```astro
PLC</span>, y construyo aplicaciones web con React, Astro y TypeScript.
```

por:

```astro
PLC</span> y, fuera del trabajo, construyo aplicaciones web con React, Astro y TypeScript.
```

**Zonas.**

- **Deben cambiar**: `hero` (4/4: 375-claro: 9.121; 375-oscuro: 9.067; 1280-claro: 11.254; 1280-oscuro: 11.216).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `experiencia`, `proyectos`, `sobre-mi`, `pie`, `p404`.

**Verificación.** `bash "$V/verificar-pr.sh" 16` y `grep -c 'y, fuera del trabajo, construyo aplicaciones web' dist/index.html` → 1.

**Resultado esperado.**

| Cifra | Antes (PR-15) | Después (PR-16) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.311 / 6.318 / 11.672 | 46.311 / 6.318 / 11.684 |

Las demás cifras de `cifras.py` no cambian respecto al PR-15 (las de tiempo, salvo unas centésimas).

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
b9951b16dab69e46b09ea528d8ab37bc354998bc
2650470e5889795bddb68793680053160032a2c3
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Hero: el desarrollo web, fuera del trabajo

Texto aprobado por el propietario: «…PLC y, fuera del trabajo, construyo aplicaciones web…».

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** Vetable. Depende del PR-08. Revertir: `git revert`.

### PR-17 — Sobre mí: «Desarrollo web» como título de los logos

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/17-titulo-desarrollo-web` | Contenido | Bajo | Sí | Sí |

**Objetivo y evidencia.** Con Automatización Industrial delante (PR-11), el bloque de logos web se titula «Desarrollo web» en lugar de «Habilidades principales». Texto aprobado por el propietario.

**Archivos**: `src/components/AboutMe.astro` (1 archivo, +1 −1).

**Pasos.**

**Paso 1.** En `src/components/AboutMe.astro`, sustituir (1 coincidencia):

```astro
>Habilidades principales</h3>
```

por:

```astro
>Desarrollo web</h3>
```

**Zonas.**

- **Deben cambiar**: `sobre-mi` (4/4: 375-claro: 1.741; 375-oscuro: 1.741; 1280-claro: 2.117; 1280-oscuro: 2.117).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `hero`, `experiencia`, `proyectos`, `pie`, `p404`.

**Verificación.** `bash "$V/verificar-pr.sh" 17`; `grep -c 'Habilidades principales' dist/index.html` → 0 y `grep -c '>Desarrollo web</h3>' dist/index.html` → 1.

**Resultado esperado.**

| Cifra | Antes (PR-16) | Después (PR-17) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.311 / 6.318 / 11.684 | 46.311 / 6.318 / 11.678 |

Las demás cifras de `cifras.py` no cambian respecto al PR-16 (las de tiempo, salvo unas centésimas).

**Huella del árbol**:

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
a99ff4b782ec8a34889a695e386db9555f5b57b1
2650470e5889795bddb68793680053160032a2c3
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Sobre mí: «Desarrollo web» como título de los logos

Texto aprobado por el propietario: el bloque de logos se titula «Desarrollo web».

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** Vetable; no depende de otro PR. Revertir: `git revert`.

### PR-18 — Sobre mí: etiquetas WinCC Unified, S7 Plus y MES

| Rama | Prioridad | Riesgo | Visible | Vetable |
|---|---|---|---|---|
| `design/18-etiquetas-ot` | Contenido | Bajo | Sí | Sí |

**Objetivo y evidencia.** El propietario aprobó añadir a «Automatización Industrial» tres tecnologías que figuran en su perfil de LinkedIn:

- **WinCC Unified**;
- **S7 Plus**;
- **MES**.

Van tras «Siemens S7» y antes de «Automatización OT», para que lo específico de OT quede junto. El orden es vetable (§11).

**Archivos**: `src/components/AboutMe.astro` (1 archivo, +3 −0).

**Pasos.**

**Paso 1.** En `src/components/AboutMe.astro`, sustituir (1 coincidencia):

```astro
          "Siemens S7",
          "Automatización OT",
```

por:

```astro
          "Siemens S7",
          "WinCC Unified",
          "S7 Plus",
          "MES",
          "Automatización OT",
```

(El texto que se busca empieza por un espacio.)

**Zonas.**

- **Deben cambiar**: `sobre-mi` (4/4: 375-claro: tamaño 343×1394 → 343×1444; 375-oscuro: tamaño 343×1394 → 343×1444; 1280-claro: tamaño 840×830 → 840×880; 1280-oscuro: tamaño 840×830 → 840×880).
- **Deben quedar idénticas** (0 píxeles en las 4 capturas): `menu-y0`, `menu-y600`, `hero`, `experiencia`, `proyectos`, `pie`, `p404`.

**Verificación.** `bash "$V/verificar-pr.sh" 18` y la verificación final completa (§9.2).

**Resultado esperado.**

| Cifra | Antes (PR-17) | Después (PR-18) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| check.mjs en /404 (10 escenarios): incidencias · violaciones de axe | — | 0 · 0 |
| Alto de la página (375 / 1280) | 6608 / 4177 | 6658 / 4227 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.311 / 6.318 / 11.678 | 46.311 / 6.318 / 11.695 |

Las demás cifras de `cifras.py` no cambian respecto al PR-17 (las de tiempo, salvo unas centésimas).

**Huella del árbol** (estado final del plan):

```text
$ git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js
ff819ee07678e9530bc23101452446367ad7729b
2650470e5889795bddb68793680053160032a2c3
2c9749561b6e457933ae613c527ac18024c65787
```

**Commit.**

```text
Sobre mí: etiquetas WinCC Unified, S7 Plus y MES

Tecnologías del perfil de LinkedIn del propietario, añadidas a petición suya.

<líneas de atribución que indique el entorno de la sesión que ejecuta el plan>
```

**Vetar o revertir.** Vetable. Depende del PR-11. Revertir: `git revert`.

---

## 8. Dependencias

**Paquetes: ninguna nueva.**

- `package.json` y `pnpm-lock.yaml` no cambian: `git diff --stat 0a3fcb2 -- package.json pnpm-lock.yaml` → vacío.
- `tailwindcss/colors` (PR-02) es parte de `tailwindcss` 3.4.19, ya instalado.
- Las herramientas de verificación (Playwright, axe-core, pngjs, pixelmatch, Lighthouse) se instalan **fuera** del repositorio (§12.1), como en la auditoría.

**Orden entre PR.** Calculado aplicando todos los PR menos uno, para cada uno:

| Si se veta… | …deja de aplicarse tal cual | Motivo |
|---|---|---|
| PR-08 | PR-16 | Cambia el párrafo que escribe el PR-08 |
| PR-09 | PR-15 (paso 3) | El resumen se inserta en la maquetación del PR-09 |
| PR-11 | PR-18 | La lista de etiquetas tiene la sangría del PR-11 |
| PR-05 | — (se aplican, pero traen los tiempos nuevos) | Los PR 08, 09 y 10 sustituyen bloques que ya llevan los tiempos del PR-05 (tabla en el PR-05) |
| PR-02 | — | Los PR siguientes se ven con el gris neutro de Tailwind |
| cualquier otro | ninguno | — |

Fuera de estos casos, los PR tocan archivos distintos o partes distintas de un mismo archivo. Las huellas de cada PR (§10) suponen que se han aplicado todos los anteriores.

---

## 9. Pruebas y verificación

> El repositorio no tiene pruebas automáticas ni *linter* (§9 de la auditoría). Todo se comprueba con las herramientas del §12, instaladas **fuera** del proyecto. El único control automático del repositorio es el *status* de build de Vercel.

### 9.1 En cada PR

`bash "$V/verificar-pr.sh" NN`, desde la raíz del repositorio y con el commit del PR hecho. Tarda unos 6 minutos (8 en los estados 00, 13 y 18). Deja todo en `"$C/NN"` (por defecto, `"$V/res/NN"`) y hace, en este orden:

1. **Huella**: `git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js` (comparar con el PR).
2. **Build**: `pnpm build`. Se detiene si falla y cuenta los avisos distintos del de Shiki y CSP, que deben ser 0.
3. **Pesos**: `gzip -9 -n` de los JS, CSS y HTML de `dist/` (`pesos.json`).
4. **Espacios perdidos**: `scan-espacios.mjs` sobre `dist/index.html` y `dist/404.html` → 0 y 0.
5. Arranca `pnpm exec astro preview --port 4321` (se detiene si el puerto ya está ocupado) y ejecuta:
   - **`check.mjs`** en `/` (y en `/404` en los estados 00, 13 y 18): 10 escenarios (claro, oscuro, móvil claro y oscuro, 320 px, 1536 px, sin JS ×2 y movimiento reducido ×2). Recoge errores de consola, peticiones fallidas, violaciones de CSP, el `<h1>`, los bloques invisibles, el desbordamiento, el botón de tema sin JS, las animaciones infinitas con movimiento reducido, las animaciones del menú y axe-core.
   - **`zonas.mjs`** y **`comparar.mjs`** frente a las capturas del estado anterior (`zonas-cmp.txt`): ver «Zonas» en cada PR.
   - **`medir.mjs`** a 375 y 1280 px en claro y oscuro: contraste de cada texto sobre el fondo real, menú durante el scroll, tamaños, estilos, objetivos, huecos y primera pantalla.
   - **`foco.mjs`** a 1280 px en claro y en oscuro y a 375 px en claro.
   - **`hashload.mjs`**: bloques que se vuelven a ocultar al subir.
   - **`navancho.mjs`**: el menú de 320 a 375 px.
   - **`entrada.mjs`** y **`cls.mjs`** a 375 y 1280 px.
6. Para la vista previa e imprime la tabla de **`cifras.py`** frente al estado anterior. Lleva las mismas etiquetas que «Resultado esperado», las incidencias de `check.mjs` (si hay alguna) y las zonas que cambian.

Compara esa tabla con la del PR: las filas que el plan da como cambiadas deben tener esos valores, y las demás no deben cambiar. Revisa a ojo las capturas de las zonas que cambian, en claro y en oscuro.

### 9.2 Al terminar (sobre el PR-18)

1. Todo lo del §9.1 (`verificar-pr.sh 18` revisa también `/404`). Después, vuelve a arrancar la vista previa del PR-18 para los puntos 2 a 5: `pnpm exec astro preview --port 4321`.
2. **Anchos de 320 a 1536 px**:
   - `node "$V/capturar.mjs" http://localhost:4321/ "$V/res/final" --solo=completa,pantalla,menu,foco,hover,sinjs`;
   - revisar a ojo las capturas a 320, 375, 768, 1280 y 1536 px en claro y oscuro: sin cortes, solapes ni textos pegados;
   - `check.mjs` ya cubre 320 y 1536 px (desbordamiento y axe).
3. **Teclado**: recorrer con Tab en claro y en oscuro; todo lo interactivo muestra el anillo (`foco.mjs` → 0 paradas por debajo de 1).
4. **Movimiento reducido y sin JS**: lo cubren los escenarios de `check.mjs`. Además, `capturar.mjs` con `--solo=sinjs`: todo el contenido visible y el `<h1>` completo.
5. **Lighthouse**, en la misma sesión y sin otra carga en la máquina:
   - con la vista previa del PR-18: `node "$V/lh.mjs" http://localhost:4321/ --n=5 --etiqueta=final`;
   - después, `pnpm exec astro preview stop`, `git switch design/00-plan`, `pnpm build`, `pnpm exec astro preview --port 4321` y `node "$V/lh.mjs" http://localhost:4321/ --n=5 --etiqueta=main`;
   - ninguna puntuación por debajo de `main` y LCP sin empeorar (§9.3; si lo único que baja es el rendimiento en móvil, de 100 a 99, sigue la nota del §9.3);
   - para terminar, `pnpm exec astro preview stop` y vuelve a la rama del PR-18.
6. **Privacidad**: el bloque del §0.2.
7. **Árbol final**: huella del PR-18 y `git diff --stat 0a3fcb2 -- src public tailwind.config.js`, con 15 archivos (los del §6).

### 9.3 Antes y después (medido en el ensayo, en la misma ejecución)

| Cifra | Antes (`main` @ `0a3fcb2`) | Después (PR-18) |
|---|---|---|
| check.mjs en / (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| check.mjs en /404 (10 escenarios): incidencias · violaciones de axe | 0 · 0 | 0 · 0 |
| Contraste mínimo en claro (375 / 1280) | 4,54 / 4,57 | 5,86 / 5,50 |
| Contraste mínimo en oscuro (375 / 1280) | 5,17 / 5,17 | 5,17 / 5,17 |
| Textos por debajo de AA (4 configuraciones) | 0 | 0 |
| Menú, peor contraste con 0–499 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 1,83 / 2,82 · 1,56 / 2,00 | 8,96 / 8,89 · 12,06 / 15,10 |
| Menú, peor contraste con ≥ 500 px de scroll (claro 375 / 1280 · oscuro 375 / 1280) | 6,00 / 6,00 · 5,18 / 5,08 | 7,41 / 7,41 · 12,48 / 13,75 |
| Textos de menos de 16 px a 375 px | 48 | 0 |
| Estilos de texto distintos (375 / 1280) | 14 / 14 | 9 / 12 |
| Objetivos de menos de 44 px (375 / 1280) · de menos de 24 px | 15 / 15 · 0 | 3 / 3 · 0 |
| Huecos entre secciones, tinta a tinta, a 375 px | 78 / 152 / 64 / 80 | 64 / 80 / 80 / 64 |
| Huecos entre secciones, tinta a tinta, a 1280 px | 184 / 168 / 80 / 112 | 96 / 112 / 112 / 96 |
| Hero, espacio vacío arriba / abajo (375 · 1280) | 78 / 78 · 184 / 184 | 96 / 64 · 121 / 96 |
| Primera pantalla 375×667, borde inferior del puesto / insignia / última acción | 338 / 384 / 626 | 344 / 394 / 680 |
| Primera pantalla 1280×800, borde inferior del puesto / insignia / última acción | 404 / 450 / 600 | 220 / 266 / 478 |
| Alto de la página (375 / 1280) | 6380 / 4094 | 6658 / 4227 |
| Párrafos de más de 80 caracteres por línea a 1280 px | 3 | 2 |
| Pie a 1280 px: caja y comienzo del texto (los h2 empiezan en x = 220) | caja 192–1088 · texto en x = 208 | caja 0–1280 · texto en x = 220 |
| Foco poco visible, paradas < 1 / total (1280 claro · 1280 oscuro · 375 claro) | 3/19 · 3/19 · 4/19 | 0/19 · 0/19 · 0/19 |
| Espacios perdidos junto a etiquetas (index / 404) | 0 / 0 | 0 / 0 |
| Bloques que se vuelven a ocultar al subir (entrando por #sobre-mi) | 7 de 13 | 0 de 13 |
| Menú a 320 px: ancho / tamaño de letra | 318 px / 14 px | 307 px / 16 px |
| Entrada a 375 px: nombre / puesto escritos | 2,7 s / 3,7 s | 0,9 s / 1,5 s |
| Entrada: desplazamiento máximo de los bloques del Hero (375 / 1280) | 20 / 0 px | 0 / 0 px |
| CLS durante la entrada (375 / 1280) | 0,034 / 0,002 | 0,002 / 0,000 |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.328 / 6.379 / 11.865 | 46.311 / 6.318 / 11.695 |

Lighthouse (local, sin compresión ni CDN; mediana de 5 pasadas por perfil; `main` y PR-18 en la misma sesión):

| Perfil | Estado | Rendimiento / Accesibilidad / Buenas prácticas / SEO | FCP | LCP | TBT | CLS | Speed Index |
|---|---|---|---|---|---|---|---|
| Móvil | `main` | 99 / 100 / 100 / 100 | 1,07 s | 1,83 s | 0 ms | 0,015 | 1,18 s |
| Móvil | PR-18 | 99 / 100 / 100 / 100 | 1,29 s | 1,83 s | 0 ms | 0,001 | 1,29 s |
| Escritorio | `main` | 100 / 100 / 100 / 100 | 0,33 s | 0,44 s | 0 ms | 0,001 | 0,38 s |
| Escritorio | PR-18 | 100 / 100 / 100 / 100 | 0,33 s | 0,44 s | 0 ms | 0,000 | 0,34 s |

Ninguna puntuación baja. LCP en móvil, 1,83 → 1,83 s; pasadas 1,83–1,84 en `main` y 1,82–1,85 en el PR-18 (no empeora); en escritorio, 0,44 → 0,44 s; pasadas 0,43–0,46 en `main` y 0,43–0,47 en el PR-18 (no empeora). El elemento LCP es el párrafo del Hero en los dos estados.

Rendimiento en móvil, pasada a pasada. Se midió en tres sesiones (3, 5, 5 pasadas por estado; la tabla es la segunda). `main` dio 100 en 2 de 13 pasadas (por sesión: 0 de 3, 2 de 5, 0 de 5) y 99 en las demás; el PR-18, 100 en 0 de 13 y 99 en las demás. La diferencia sale de la simulación de Lighthouse (Lantern), no de lo que ve el usuario: si en la carga que Lighthouse graba (sin limitar la red) la fuente termina de descargarse antes de la primera pintura, el FCP simulado la cuenta como bloqueante y sale entre 1,21 y 1,42 s; si termina después, no la cuenta y sale entre 0,92 y 1,07 s. La fuente terminó antes de la primera pintura en 10 de 13 pasadas de `main` y en 13 de 13 del PR-18; es una carrera de milisegundos que sale o no según la pasada (también los estados intermedios 04 y 05 dieron 99 en 5 de 5). En la realidad la fuente no bloquea (`font-display: swap`), la primera pintura observada no empeora (mediana de 103 ms en `main` y 98 ms en el PR-18) y el plan no toca la carga de la fuente ni la del CSS. Aun así, el criterio es «ninguna puntuación por debajo de la de `main`»: queda como duda abierta para el propietario (§11). Si al ejecutar el plan la mediana del rendimiento en móvil sale 100 en `main` y 99 en el PR-18, mira en los JSON de `lh/` si es esta carrera (`observedFirstContentfulPaint` en la auditoría `metrics` frente al final de la petición de la fuente `onest-latin` en `network-requests`), anótalo en el §13 y para y pregunta (§0.4, punto 7), salvo que el propietario ya haya aceptado este caso en el §11.

---

## 10. Criterios de finalización

**Generales** (todos los PR):

- build sin errores ni avisos nuevos;
- `check.mjs` con 0 incidencias y 0 violaciones de axe en los 10 escenarios;
- zonas idénticas donde el plan lo exige;
- cifras iguales o mejores que «Resultado esperado»;
- huella del árbol igual a la del PR;
- comprobación de privacidad correcta;
- un commit por PR con el mensaje indicado.

**Por PR**, además:

| PR | Terminado cuando |
|---|---|
| 01 | `foco.mjs`: el botón de tema pasa de 0,00 a ≥ 1 en claro y en oscuro; ningún píxel cambia en reposo. |
| 02 | Metas `theme-color` `#f8fafc` / `#020617`; todos los `gray-*` con valores `slate`. |
| 03 | Sin el degradado radial; rejilla solo en los primeros 720 px. |
| 04 | Desplazamiento máximo de los bloques del Hero durante la entrada: 0 px a 375 y 1280; el `<h1>` sigue completo en el HTML. |
| 05 | Nombre escrito antes de 1,1 s y puesto antes de 1,7 s a 375 px; 0 bloques ocultos tras subir; ningún píxel cambia en el estado final. |
| 06 | Huecos entre secciones de Experiencia → Proyectos → Sobre mí → pie regulares (§9.3). |
| 07 | Menú ≥ 4,5:1 en todo el scroll en los dos temas (en el ensayo, ≥ 7,41 también muestreando cada 10 px); 16 px en móvil; enlaces de 44 px; 1 animación en `#header-nav`; propiedades sueltas en el CSS. |
| 08 | Contáctame, Ver CV, LinkedIn y GitHub de 44 px; puesto e insignia en la primera pantalla a 375×667 y 1280×800; sin marcadores sin rellenar. |
| 09 | Sin halos ni icono de calendario; `h3` con «Puesto · Empresa» como texto. |
| 10 | Capturas enteras (sin `object-cover`); botones de 44 px; foco de las capturas ≥ 1. |
| 11 | Automatización Industrial antes que los logos; sin azul ni subrayado en el texto de Sobre mí; a 375 px solo queda un texto de menos de 16 px, el del pie. |
| 12 | Texto del pie alineado con los h2 (x = 220 a 1280 px); 0 textos de menos de 16 px a 375 px en toda la página. |
| 13 | En la 404 el pie queda abajo; 0 incidencias en `check.mjs` sobre `/404`. |
| 14 | `mysql_dark.svg` con 2 `fill="#fff"`; logo visible en oscuro. |
| 15 | Texto de Indra igual al de LinkedIn, palabra por palabra (6 líneas del PR). |
| 16 | «y, fuera del trabajo, construyo aplicaciones web» en el HTML. |
| 17 | «Desarrollo web» como título; «Habilidades principales» ya no aparece. |
| 18 | Etiquetas WinCC Unified, S7 Plus y MES tras Siemens S7. |

**Huellas de cada estado** (las de cada PR suponen aplicados todos los anteriores):

| Estado | `HEAD:src` | `HEAD:public` | `HEAD:tailwind.config.js` | Cambios |
|---|---|---|---|---|
| main | `1d8629cfe0a1` | `d33269c9421a` | `aa86ab3e52d3` | — |
| PR-01 | `bb8e291b0c12` | `d33269c9421a` | `aa86ab3e52d3` | 2 archivos, +10 −1 |
| PR-02 | `571eb23b55ef` | `d33269c9421a` | `2c9749561b6e` | 2 archivos, +11 −4 |
| PR-03 | `73e05c0aa393` | `d33269c9421a` | `2c9749561b6e` | 1 archivo, +8 −5 |
| PR-04 | `bbd96761c38c` | `d33269c9421a` | `2c9749561b6e` | 1 archivo, +6 −18 |
| PR-05 | `9591404d5b63` | `d33269c9421a` | `2c9749561b6e` | 4 archivos, +15 −15 |
| PR-06 | `0756331bc9f5` | `d33269c9421a` | `2c9749561b6e` | 2 archivos, +3 −3 |
| PR-07 | `84721c99d885` | `d33269c9421a` | `2c9749561b6e` | 3 archivos, +12 −11 |
| PR-08 | `3a2a9196d863` | `d33269c9421a` | `2c9749561b6e` | 1 archivo, +43 −56 |
| PR-09 | `f4ac941cf7f1` | `d33269c9421a` | `2c9749561b6e` | 1 archivo, +34 −31 |
| PR-10 | `e9e1f692767b` | `d33269c9421a` | `2c9749561b6e` | 1 archivo, +63 −73 |
| PR-11 | `510741aec334` | `d33269c9421a` | `2c9749561b6e` | 1 archivo, +63 −61 |
| PR-12 | `1323b8463dce` | `d33269c9421a` | `2c9749561b6e` | 1 archivo, +3 −7 |
| PR-13 | `aced0671de3f` | `d33269c9421a` | `2c9749561b6e` | 1 archivo, +3 −3 |
| PR-14 | `f4c2a291f85f` | `2650470e5889` | `2c9749561b6e` | 2 archivos, +2 −1 |
| PR-15 | `1810711431f6` | `2650470e5889` | `2c9749561b6e` | 1 archivo, +17 −5 |
| PR-16 | `b9951b16dab6` | `2650470e5889` | `2c9749561b6e` | 1 archivo, +1 −1 |
| PR-17 | `a99ff4b782ec` | `2650470e5889` | `2c9749561b6e` | 1 archivo, +1 −1 |
| PR-18 | `ff819ee07678` | `2650470e5889` | `2c9749561b6e` | 1 archivo, +3 −0 |

**Comprobación del plan escrito.** Este documento se aplicó PR a PR con `aplicar-plan.py` sobre una copia limpia de `main` @ `0a3fcb2`. Las 18 huellas coincidieron con las del ensayo, y `diff -r` entre los dos árboles finales (sin `node_modules` ni `dist`) no dio diferencias. Sobre esa copia, `verificar-pr.sh` en `main` y en el PR-18 dio: build sin avisos nuevos; `check.mjs` sin incidencias, también en `/404`; capturas de zonas idénticas píxel a píxel a las del ensayo; y las 26 filas de `cifras.py` iguales, salvo una de tiempo en el PR-18 (nombre y puesto escritos a 1,00 y 1,55 s, frente a 0,95 y 1,50 s), dentro del margen del §7.

---

## 11. Decisiones del propietario

**Decidido** (17-12-2026, entrevista y elección de prototipo):

- Público: «Ambos, OT/SCADA delante».
- Acciones: «Contáctame + Ver CV»; LinkedIn y GitHub como enlaces con icono; todo de 44 px.
- Movimiento: «Igual, sin saltos y más rápido».
- Color: «Un azul + verde de estado».
- Proyectos: «Tarjetas 2+1 bien proporcionadas».
- Experiencia y Sobre mí: «OT primero y ordenar».
- LinkedIn: «PR de contenido aparte», con la forma «como en el prototipo»: resumen sin punto final y sin el rótulo «Funciones principales:».
- Dirección: **B · Refresco técnico**.
- Textos aprobados:
  - «fuera del trabajo» en el Hero;
  - «Desarrollo web» como título;
  - etiquetas WinCC Unified, S7 Plus y MES.
- Texto **no** aprobado: quitar «web» de «soluciones SCADA web» en Sobre mí. Se mantiene.

**Vetos posibles** (cada uno con su efecto):

| Veto | Cómo | Efecto en otros PR |
|---|---|---|
| Grises neutros en lugar de `slate` | No aplicar el PR-02 | Ninguno; las huellas siguientes cambian |
| Sin rejilla («B sin rejilla») | Variante del PR-03 (en el propio PR) | Ninguno |
| Mantener el degradado violeta | No aplicar el PR-03 | Ninguno |
| Tiempos de entrada actuales | No aplicar el PR-05 y usar su tabla en 08–10 | Los PR 08–10 llevan valores originales |
| Composición A del Hero | Pedir la variante (no está en este plan) | El PR-16 se aplica igual si el párrafo conserva el mismo texto |
| «React, Astro y TypeScript» en negrita | Variante del PR-08 (en el propio PR) | Ninguno |
| Logos de 48 px como ahora | En el PR-11, `h-10 w-10` → `h-12 w-12` (3 veces) | Ninguno |
| Logo de MySQL tal cual | No aplicar el PR-14 | Ninguno |
| Cualquier texto de 15–18 | No aplicar ese PR | Ninguno |
| Otro orden de las etiquetas OT | Cambiar el orden en el PR-18 | Ninguno |

**Dudas abiertas** (no bloquean el plan):

1. **Móvil pequeño (375×667)**: LinkedIn y GitHub quedan justo bajo el borde de la primera pantalla (680 px de 667). A 390×844 se ve todo. ¿Se acepta o se prefiere el Hero sin foto en móvil? Lo segundo no se ha probado.
2. **`og:image`**: la imagen para redes conserva el estilo anterior (§5.2). ¿Regenerarla después?
3. **JSON-LD**: ¿añadir WinCC Unified, S7 Plus y MES a `knowsAbout`? No es un cambio visual (§5.2).
4. **Escala al pasar el ratón sobre las tarjetas** (`HoverScale`, ×1,02): se mantiene porque el propietario eligió «Igual». Se puede quitar si molesta.
5. **Rendimiento de Lighthouse en móvil**: la mediana es 99 en `main` y en el PR-18, pero `main` llegó a 100 en algunas pasadas y el PR-18 en ninguna (§9.3). Es una carrera de la simulación con la carga de la fuente, no un cambio que se vea; el plan no toca la carga de la fuente ni la del CSS, y no se ha encontrado un PR al que atribuirla. ¿Se acepta que la mediana en móvil pueda salir 100 en `main` y 99 al final cuando sea por esta causa? Si se acepta, el ejecutor lo anota en el §13 y sigue; si no, para y pregunta.
6. **Longitud de línea en Sobre mí**: con `max-w-prose` (lo que se vio en el prototipo B), dos párrafos quedan con 83 y 86 caracteres por línea de media a 1280 px. El límite habitual es 80 (WCAG 1.4.8, nivel AAA) y lo cómodo, de 45 a 75. Para bajar de 80 haría falta un ancho de unos 600 px (por ejemplo `max-w-xl`, 576 px), que deja más hueco a la derecha de la columna. Esa variante no está probada en este plan. ¿Se acepta así o se prepara la variante?

**Lo que depende del propietario fuera del código**: autorizar la subida de las ramas, el PR y la fusión; revisar el *preview* de Vercel antes de fusionar.

---

## 12. Anexo: herramientas

Todas viven **fuera** del repositorio (nunca como dependencia del proyecto). Reutilizan las de la auditoría:

- `check.mjs`, ampliado: CSP, botón de tema y animaciones infinitas;
- `scan-espacios.mjs`, tal cual.

Las demás son nuevas.

### 12.1 Preparación

```bash
export V="${TMPDIR:-/tmp}/verif-diseno"          # carpeta de herramientas, FUERA del repositorio
mkdir -p "$V" && cd "$V"
npm init -y > /dev/null && npm pkg set type=module
npm install axe-core@4.14.1 pngjs@7.0.0 pixelmatch@6.0.0 lighthouse@12.8.2
# Playwright con Chromium: si ya está en el sistema, enlazarlo (no ejecutes `playwright install`):
P=$(cd / && node -p "require.resolve('playwright/package.json')" 2>/dev/null) \
  && ln -sfn "$(dirname "$P")" node_modules/playwright \
  || npm install playwright@1.63.0
# Copia en "$V" cada archivo del §12.2 con su nombre. Lighthouse usa CHROME_PATH o /opt/pw-browsers/chromium.
cd -   # volver a la raíz del repositorio
```

Requisitos del proyecto (los del README): Node ≥ 22.23.4 y pnpm 10.28.0 (`corepack enable`); `pnpm install --frozen-lockfile`. Las herramientas usan además Python 3, solo con la biblioteca estándar (`cifras.py` y `aplicar-plan.py`), y `curl`.

### 12.2 Código

`verificar-pr.sh` — rutina de cada PR (§9.1):

```bash
#!/usr/bin/env bash
# verificar-pr.sh NN — verificación de un estado del plan (§9.1).
# Se ejecuta desde la raíz del repositorio, con el commit del PR ya hecho (NN = 00 para la línea base).
# Variables: V = carpeta de las herramientas (obligatoria, §12.1); C = carpeta de resultados (por defecto
# "$V/res"); PUERTO = puerto de la vista previa (por defecto 4321).
# Deja todo en "$C/NN" y termina con la tabla de cifras (cifras.py) frente al estado anterior, que es la que
# se compara con «Resultado esperado». Tarda unos 6 minutos (8 en los estados 00, 13 y 18, que revisan /404).
set -u
NN=$(printf '%02d' "$((10#${1:?Uso: bash verificar-pr.sh NN}))")
: "${V:?Define V, la carpeta de las herramientas (§12.1)}"
C=${C:-$V/res}
PUERTO=${PUERTO:-4321}
U=http://localhost:$PUERTO
R=$C/$NN
ANT=$C/$(printf '%02d' "$((10#$NN - 1))")
[ -f package.json ] && [ -d src ] || { echo "Ejecuta el script desde la raíz del repositorio"; exit 1; }
rm -rf "$R" && mkdir -p "$R"

echo "== Huella del árbol (comparar con la del PR)"
git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js | tee "$R/huella.txt"

echo "== Build"
if ! pnpm build > "$R/build.log" 2>&1; then
  tail -30 "$R/build.log"; echo "EL BUILD FALLA: parar y preguntar (§0.4)"; exit 1
fi
grep -iE 'warn|error' "$R/build.log" | grep -v 'Shiki syntax highlighting uses inline styles' > "$R/avisos.txt"
echo "avisos distintos del conocido de Shiki y CSP: $(wc -l < "$R/avisos.txt")"
cat "$R/avisos.txt"

echo "== Pesos con gzip -9 (JS / CSS / HTML de dist)"
for e in js css html; do
  printf '%s %s\n' "$e" "$(find dist -name "*.$e" -exec gzip -9 -n -c {} \; | wc -c)"
done | awk 'BEGIN { printf "{" } { printf "%s\"%s\": %s", (NR > 1 ? ", " : ""), $1, $2 } END { print "}" }' | tee "$R/pesos.json"

echo "== Espacios perdidos junto a etiquetas (0 y 0)"
node "$V/scan-espacios.mjs" dist/index.html > "$R/espacios.txt" 2>&1
node "$V/scan-espacios.mjs" dist/404.html >> "$R/espacios.txt" 2>&1
cat "$R/espacios.txt"

echo "== Vista previa en $U"
if curl -s -o /dev/null "$U/"; then
  echo "El puerto $PUERTO ya está ocupado: para la vista previa anterior (pnpm exec astro preview stop)"; exit 1
fi
pnpm exec astro preview --port "$PUERTO" > "$R/preview.log" 2>&1 &
for i in $(seq 1 100); do curl -s -o /dev/null "$U/" && break; sleep 0.2; done
curl -s -o /dev/null "$U/" || { cat "$R/preview.log"; echo "La vista previa no arranca"; exit 1; }

echo "== check.mjs (unos 5 minutos)"
node "$V/check.mjs" "$U/" > "$R/check.txt" 2>&1
case " 00 13 18 " in *" $NN "*) node "$V/check.mjs" "$U/404" > "$R/check-404.txt" 2>&1 ;; esac
echo "== Zonas"
node "$V/zonas.mjs" "$U" "$R/zonas" > "$R/zonas.txt" 2>&1
[ -d "$ANT/zonas" ] && node "$V/comparar.mjs" "$ANT/zonas" "$R/zonas" > "$R/zonas-cmp.txt" 2>&1
echo "== Medidas, foco, menú y anclas"
node "$V/medir.mjs" "$U/" --anchos=375,1280 --json="$R/medir.json" > /dev/null 2> "$R/medir.err"
for c in "1280 claro" "1280 oscuro" "375 claro"; do
  set -- $c
  node "$V/foco.mjs" "$U/" "$1" "$2" > "$R/foco-$1-$2.txt" 2>&1
done
node "$V/hashload.mjs" "$U" > "$R/hashload.txt" 2>&1
node "$V/navancho.mjs" "$U/" > "$R/navancho.txt" 2>&1
echo "== Entrada del Hero y CLS"
node "$V/entrada.mjs" "$U/" 375 667 > "$R/entrada-375.txt" 2>&1
node "$V/entrada.mjs" "$U/" 1280 800 > "$R/entrada-1280.txt" 2>&1
node "$V/cls.mjs" "$U/" 375 667 > "$R/cls-375.txt" 2>&1
node "$V/cls.mjs" "$U/" 1280 800 > "$R/cls-1280.txt" 2>&1

pnpm exec astro preview stop > /dev/null 2>&1 || kill %1 2> /dev/null
echo
echo "== Cifras del estado $NN (comparar con «Resultado esperado» del PR)"
python3 "$V/cifras.py" "$R" "$ANT"
```

`cifras.py` — tabla de cifras de un estado con las etiquetas de «Resultado esperado»; frente al estado anterior, también las zonas que cambian:

```python
#!/usr/bin/env python3
"""cifras.py — cifras de un estado con las mismas etiquetas que «Resultado esperado» del plan.

Uso: python3 cifras.py <resultados-NN> [<resultados-anterior>]

Lee lo que deja verificar-pr.sh en la carpeta del estado (check.txt, check-404.txt, medir.json,
foco-*.txt, espacios.txt, hashload.txt, navancho.txt, entrada-*.txt, cls-*.txt, pesos.json y
zonas-cmp.txt). Con la carpeta del estado anterior imprime «Antes / Después». Si existe
zonas-cmp.txt (comparar.mjs frente al estado anterior), imprime también qué zonas cambian.
No imprime textos de la página: así no copia el nombre del propietario en ningún informe.
"""
import json
import pathlib
import re
import sys

ZONAS = ["menu-y0", "menu-y600", "hero", "experiencia", "proyectos", "sobre-mi", "pie", "p404"]
COMBOS = ["375-claro", "375-oscuro", "1280-claro", "1280-oscuro"]


def leer(d, f):
    p = pathlib.Path(d, f)
    return p.read_text() if p.exists() else ""


def check(txt):
    """Escenarios de check.mjs: incidencias (lista) y número de violaciones de axe."""
    filas = [l.split(" ", 1) for l in txt.splitlines() if re.match(r"(claro|oscuro|sinJS|reducido)\S* \{", l)]
    incidencias, axe, h1 = [], 0, set()
    for nombre, js in filas:
        d = json.loads(js)
        axe += len(d["axe"])
        h1.add(d["h1"])
        malos = [k for k in ("errores", "fallidas", "csp") if d.get(k) not in ([], "n/a", None)]
        if d["invisibles"]:
            malos.append("bloques invisibles")
        if d["overflow"]:
            malos.append("desbordamiento horizontal")
        if d["scriptEnH1"]:
            malos.append("script dentro del h1")
        if nombre.startswith("sinJS") and d["temaVisible"]:
            malos.append("botón de tema visible sin JS")
        if nombre.startswith("reducido") and d["infinitas"]:
            malos.append("animaciones infinitas con movimiento reducido")
        if d["animacionesMenu"] != 1:
            malos.append(f"{d['animacionesMenu']} animaciones en el menú")
        if malos:
            incidencias.append(f"{nombre}: {', '.join(malos)}")
    if filas and (len(h1) != 1 or "" in h1):
        incidencias.append("el <h1> está vacío o no es igual en todos los escenarios")
    return {"escenarios": len(filas), "axe": axe, "incidencias": incidencias}


def foco(txt):
    m = re.search(r"paradas de foco: (\d+); con foco poco visible \(<1\): (\d+)", txt)
    return f"{m[2]}/{m[1]}" if m else "?"


def json_final(txt):
    """Última línea JSON de una salida (entrada.mjs)."""
    lineas = [l for l in txt.splitlines() if l.startswith("{")]
    return json.loads(lineas[-1]) if lineas else None


def seg(ms):
    return f"{ms / 1000:.1f}".replace(".", ",") + " s" if isinstance(ms, (int, float)) else "?"


def miles(v):
    return f"{v:,}".replace(",", ".")


def metricas(d):
    """Diccionario ordenado etiqueta → valor (texto) de la carpeta de resultados d."""
    m = json.loads(leer(d, "medir.json") or "{}")
    c = check(leer(d, "check.txt"))
    out = {"check.mjs en / (10 escenarios): incidencias · violaciones de axe": f"{len(c['incidencias'])} · {c['axe']}"}
    if leer(d, "check-404.txt"):
        c4 = check(leer(d, "check-404.txt"))
        out["check.mjs en /404 (10 escenarios): incidencias · violaciones de axe"] = f"{len(c4['incidencias'])} · {c4['axe']}"
    if m:
        k3c, k3o, k12c, k12o = (m[k] for k in COMBOS)
        num = lambda x: f"{x:.2f}".replace(".", ",")
        pp = lambda v: v["primeraPantalla"]
        out.update({
            "Contraste mínimo en claro (375 / 1280)": f"{num(k3c['contraste']['minimo'])} / {num(k12c['contraste']['minimo'])}",
            "Contraste mínimo en oscuro (375 / 1280)": f"{num(k3o['contraste']['minimo'])} / {num(k12o['contraste']['minimo'])}",
            "Textos por debajo de AA (4 configuraciones)": str(sum(len(m[k]["contraste"]["fallos"]) for k in COMBOS)),
            "Menú, peor contraste con 0–499 px de scroll (claro 375 / 1280 · oscuro 375 / 1280)":
                f"{num(k3c['contrasteMenuScroll']['transicion']['c'])} / {num(k12c['contrasteMenuScroll']['transicion']['c'])} · "
                f"{num(k3o['contrasteMenuScroll']['transicion']['c'])} / {num(k12o['contrasteMenuScroll']['transicion']['c'])}",
            "Menú, peor contraste con ≥ 500 px de scroll (claro 375 / 1280 · oscuro 375 / 1280)":
                f"{num(k3c['contrasteMenuScroll']['formada']['c'])} / {num(k12c['contrasteMenuScroll']['formada']['c'])} · "
                f"{num(k3o['contrasteMenuScroll']['formada']['c'])} / {num(k12o['contrasteMenuScroll']['formada']['c'])}",
            "Textos de menos de 16 px a 375 px": str(len(k3c["menoresDe16"])),
            "Estilos de texto distintos (375 / 1280)": f"{len(k3c['estilos'])} / {len(k12c['estilos'])}",
            "Objetivos de menos de 44 px (375 / 1280) · de menos de 24 px":
                f"{len(k3c['objetivosMenores44'])} / {len(k12c['objetivosMenores44'])} · {len(k3c['objetivosMenores24']) + len(k12c['objetivosMenores24'])}",
            "Huecos entre secciones, tinta a tinta, a 375 px": " / ".join(str(h["px"]) for h in k3c["huecos"]),
            "Huecos entre secciones, tinta a tinta, a 1280 px": " / ".join(str(h["px"]) for h in k12c["huecos"]),
            "Hero, espacio vacío arriba / abajo (375 · 1280)":
                f"{k3c['heroVacio']['arriba']} / {k3c['heroVacio']['abajo']} · {k12c['heroVacio']['arriba']} / {k12c['heroVacio']['abajo']}",
            "Primera pantalla 375×667, borde inferior del puesto / insignia / última acción":
                f"{pp(k3c)['rolBottom']} / {pp(k3c)['insigniaBottom']} / {pp(k3c)['ultimaAccionBottom']}",
            "Primera pantalla 1280×800, borde inferior del puesto / insignia / última acción":
                f"{pp(k12c)['rolBottom']} / {pp(k12c)['insigniaBottom']} / {pp(k12c)['ultimaAccionBottom']}",
            "Alto de la página (375 / 1280)": f"{k3c['altoPagina']} / {k12c['altoPagina']}",
            "Párrafos de más de 80 caracteres por línea a 1280 px": str(sum(1 for x in k12c["lineaLarga"] if x["cpl"] > 80)),
            "Pie a 1280 px: caja y comienzo del texto (los h2 empiezan en x = 220)":
                "caja {}–{} · texto en x = {}".format(*re.match(r"(\d+)-(\d+) texto (\d+)", k12c["izquierda"]["pie"]).groups()),
        })
    out["Foco poco visible, paradas < 1 / total (1280 claro · 1280 oscuro · 375 claro)"] = " · ".join(
        foco(leer(d, f"foco-{k}.txt")) for k in ["1280-claro", "1280-oscuro", "375-claro"])
    esp = re.findall(r": (\d+) coincidencias", leer(d, "espacios.txt"))
    out["Espacios perdidos junto a etiquetas (index / 404)"] = " / ".join(esp) or "?"
    hl = re.search(r"no visibles tras subir: (\d+) de (\d+)", leer(d, "hashload.txt"))
    out["Bloques que se vuelven a ocultar al subir (entrando por #sobre-mi)"] = f"{hl[1]} de {hl[2]}" if hl else "?"
    nav = next((l for l in leer(d, "navancho.txt").splitlines() if l.startswith("320 ")), "")
    if nav:
        n = json.loads(nav.split(" ", 1)[1])
        out["Menú a 320 px: ancho / tamaño de letra"] = f"{re.search(r'[(](\d+)[)]', n['nav'])[1]} px / {n['fs'].replace('px', ' px')}"
    e = {w: json_final(leer(d, f"entrada-{w}.txt")) for w in ["375", "1280"]}
    if e["375"]:
        out["Entrada a 375 px: nombre / puesto escritos"] = f"{seg(e['375']['nombreEscrito_ms'])} / {seg(e['375']['puestoEscrito_ms'])}"
    if e["375"] and e["1280"]:
        out["Entrada: desplazamiento máximo de los bloques del Hero (375 / 1280)"] = \
            f"{max(e['375']['desplazamientoMaxBloques_px'])} / {max(e['1280']['desplazamientoMaxBloques_px'])} px"
    cls = [re.search(r"CLS ≈ ([\d.]+)", leer(d, f"cls-{w}.txt")) for w in ["375", "1280"]]
    if all(cls):
        out["CLS durante la entrada (375 / 1280)"] = " / ".join(f"{float(x[1]):.3f}".replace(".", ",") for x in cls)
    p = json.loads(leer(d, "pesos.json") or "{}")
    if p:
        out["Peso con gzip -9: JS / CSS / HTML (bytes)"] = " / ".join(miles(p[k]) for k in ["js", "css", "html"])
    return out


def zonas(d):
    """zonas-cmp.txt → {zona: {combo: píxeles distintos (int) o 'a → b' si cambia el tamaño}}."""
    res = {}
    for l in leer(d, "zonas-cmp.txt").splitlines():
        m = re.match(r"(.+?)-(375|1280)-(claro|oscuro)\.png: (.+)$", l)
        if not m:
            continue
        v = m[4]
        n = re.match(r"(\d+) píxeles distintos", v)
        res.setdefault(m[1], {})[f"{m[2]}-{m[3]}"] = int(n[1]) if n else v.replace("tamaño distinto ", "")
    return res


def zonas_texto(d):
    z = zonas(d)
    if not z:
        return ""
    cambian, iguales = [], []
    for zona in ZONAS:
        v = z.get(zona, {})
        dif = [c for c in COMBOS if v.get(c) != 0]
        if not dif:
            iguales.append(f"`{zona}`")
        else:
            det = "; ".join(f"{c}: {miles(v[c]) if isinstance(v.get(c), int) else 'tamaño ' + str(v.get(c, 'falta'))}" for c in dif)
            cambian.append(f"`{zona}` ({len(dif)}/4: {det})")
    return "\n".join([
        "- **Deben cambiar**: " + (", ".join(cambian) if cambian else "ninguna") + ".",
        "- **Deben quedar idénticas** (0 píxeles en las 4 capturas): " + (", ".join(iguales) if iguales else "ninguna") + ".",
    ])


def tabla(despues, antes=None, titulos=("Antes", "Después")):
    b = metricas(despues)
    if antes is None:
        return "\n".join(["| Cifra | Valor |", "|---|---|", *(f"| {k} | {v} |" for k, v in b.items())])
    a = metricas(antes)
    return "\n".join([f"| Cifra | {titulos[0]} | {titulos[1]} |", "|---|---|---|",
                      *(f"| {k} | {a.get(k, '—')} | {v} |" for k, v in b.items())])


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    d = sys.argv[1]
    ant = sys.argv[2] if len(sys.argv) > 2 and pathlib.Path(sys.argv[2]).is_dir() else None
    print(tabla(d, ant))
    for t, x in [("check.mjs en /", "check.txt"), ("check.mjs en /404", "check-404.txt")]:
        for i in check(leer(d, x))["incidencias"] if leer(d, x) else []:
            print(f"INCIDENCIA ({t}): {i}")
    if zonas(d):
        print()
        print(zonas_texto(d).replace("Deben cambiar", "Cambian").replace("Deben quedar idénticas", "Idénticas"))
```

`check.mjs` — escenarios, consola, red, CSP y axe (ampliación del §12 de la auditoría):

```js
// check.mjs — ampliación del script del §12 de la auditoría.
// Uso: node check.mjs <url>
// Por escenario: errores de consola, peticiones fallidas, violaciones CSP (sin saltarse la CSP),
// <h1>, bloques invisibles, desbordamiento horizontal, animaciones del menú, botón de tema sin JS,
// animaciones infinitas con movimiento reducido y axe-core (en un segundo contexto con bypassCSP,
// porque axe se inyecta como script en línea).
import { chromium } from "playwright";
import fs from "node:fs";
import { createRequire } from "node:module";
const axeSrc = fs.readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const url = process.argv[2];
const b = await chromium.launch();
const ESC = {
  claro: { colorScheme: "light" },
  oscuro: { colorScheme: "dark" },
  "claro-movil": { colorScheme: "light", viewport: { width: 375, height: 667 }, isMobile: true, hasTouch: true },
  "oscuro-movil": { colorScheme: "dark", viewport: { width: 375, height: 667 }, isMobile: true, hasTouch: true },
  "oscuro-320": { colorScheme: "dark", viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true },
  "claro-1536": { colorScheme: "light", viewport: { width: 1536, height: 864 } },
  sinJS: { javaScriptEnabled: false },
  "sinJS-oscuro-movil": { javaScriptEnabled: false, colorScheme: "dark", viewport: { width: 375, height: 667 }, isMobile: true },
  reducido: { reducedMotion: "reduce" },
  "reducido-oscuro-movil": { reducedMotion: "reduce", colorScheme: "dark", viewport: { width: 375, height: 667 }, isMobile: true },
};
let total = 0;
for (const [name, opts] of Object.entries(ESC)) {
  const base = { viewport: { width: 1280, height: 800 }, ...opts };
  // 1) Contexto real (CSP activa): consola, red, CSP y estado de la página.
  const ctx = await b.newContext(base);
  const p = await ctx.newPage();
  const errores = [], fallidas = [];
  p.on("console", (m) => m.type() === "error" && errores.push(m.text().slice(0, 120)));
  p.on("pageerror", (e) => errores.push(String(e).slice(0, 120)));
  p.on("requestfailed", (r) => fallidas.push(r.url()));
  if (opts.javaScriptEnabled !== false)
    await p.addInitScript(() => { window.__csp = []; document.addEventListener("securitypolicyviolation", (e) => window.__csp.push(`${e.violatedDirective} ${e.blockedURI}`)); });
  await p.goto(url, { waitUntil: "networkidle" });
  await p.waitForTimeout(4500);
  for (let y = 0; y <= 8000; y += 600) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(120); }
  await p.waitForTimeout(2500);
  const r = await p.evaluate(() => ({
    h1: document.querySelector("h1")?.textContent.replace(/\s+/g, " ").trim(),
    scriptEnH1: !!document.querySelector("h1 script"),
    invisibles: [...document.querySelectorAll("[data-fade-in]")].filter((e) => getComputedStyle(e).opacity === "0").length,
    overflow: document.documentElement.scrollWidth - innerWidth,
    temaVisible: (() => { const t = document.querySelector("#themeToggle"); return t ? getComputedStyle(t).display !== "none" : null; })(),
    animacionesMenu: document.querySelector("#header-nav")?.getAnimations().length,
    infinitas: document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations === Infinity && a.playState === "running").map((a) => a.animationName || a.effect?.target?.className).slice(0, 5),
    csp: window.__csp ?? "n/a",
  }));
  await ctx.close();
  // 2) Contexto para axe (bypassCSP solo para poder inyectar axe), con el contenido visible.
  if (opts.javaScriptEnabled !== false) {
    const ctx2 = await b.newContext({ ...base, bypassCSP: true });
    const p2 = await ctx2.newPage();
    await p2.goto(url, { waitUntil: "networkidle" });
    await p2.waitForTimeout(4500);
    await p2.addStyleTag({ content: "[data-fade-in]{opacity:1!important;transform:none!important}" });
    await p2.addScriptTag({ content: axeSrc });
    r.axe = await p2.evaluate(async () => (await axe.run()).violations.map((v) => `${v.impact} ${v.id} (${v.nodes.length})`));
    total += r.axe.length;
    await ctx2.close();
  } else {
    // Sin JS, axe no puede ejecutarse (su temporización necesita el bucle de eventos de la página).
    // Se reproduce el mismo DOM que ve un navegador sin JS quitando los <script> del HTML servido,
    // y se ejecuta axe con JS activo solo para la herramienta.
    const { javaScriptEnabled, ...resto } = base;
    const ctx2 = await b.newContext({ ...resto, bypassCSP: true });
    const p2 = await ctx2.newPage();
    await p2.route(url, async (route) => {
      const resp = await route.fetch();
      const html = (await resp.text()).replace(/<script\b[\s\S]*?<\/script>/gi, "");
      await route.fulfill({ response: resp, body: html });
    });
    await p2.goto(url, { waitUntil: "networkidle" });
    await p2.addScriptTag({ content: axeSrc });
    r.axe = await p2.evaluate(async () => (await axe.run()).violations.map((v) => `${v.impact} ${v.id} (${v.nodes.length})`));
    total += r.axe.length;
    await ctx2.close();
  }
  console.log(name, JSON.stringify({ ...r, errores, fallidas }));
}
await b.close();
console.log(`violaciones axe en total: ${total}`);
```

`zonas.mjs` — capturas por zonas para la comparación píxel a píxel:

```js
// zonas.mjs — capturas por zonas para comparar un PR con el anterior píxel a píxel.
// Uso: node zonas.mjs <url-base> <carpeta>      (p. ej. node zonas.mjs http://localhost:4321 capturas/pr-03)
// Zonas: menú arriba (scroll 0) y formado (scroll 600) sin el contenido detrás; hero, experiencia,
// proyectos, sobre-mi y pie (capturas de elemento, con el menú oculto); y la página 404 (pantalla).
// Cada zona de contenido se captura SOLA (las demás con display: none), así queda siempre en la misma
// posición de la página: si cambia la altura de lo que va antes, el navegador rasteriza las imágenes y
// los SVG con diferencias de 1 a 25 niveles que no se ven, y la comparación a 0 píxeles dejaría de servir.
// Por eso, desde el PR-03, la rejilla del fondo (primeros 720 px) aparece detrás de todas las zonas.
// A 375 y 1280 px, en claro y oscuro, con movimiento reducido (estado final, sin depender del tiempo).
// Una zona que debe quedar idéntica tiene que dar 0 píxeles distintos con comparar.mjs.
// Requiere `playwright` (fuera del proyecto).
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const [base, out] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const ANCHOS = { 375: 667, 1280: 800 };
const ZONAS = { hero: "main > section:first-of-type", experiencia: "#experiencia", proyectos: "#proyectos", "sobre-mi": "#sobre-mi", pie: "footer" };

async function preparar(p) {
  await p.evaluate(async () => {
    await document.fonts.ready;
    const imgs = [...document.images];
    imgs.forEach((i) => (i.loading = "eager"));
    await Promise.all(imgs.map((i) => (i.complete ? null : new Promise((r) => (i.onload = i.onerror = r)))));
  });
  await p.waitForTimeout(200);
}

const b = await chromium.launch();
for (const [w, h] of Object.entries(ANCHOS).map(([w, h]) => [+w, h])) {
  for (const tema of ["claro", "oscuro"]) {
    const ctx = await b.newContext({
      viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 768, hasTouch: w < 768,
      colorScheme: tema === "oscuro" ? "dark" : "light", reducedMotion: "reduce",
      bypassCSP: true, // solo para inyectar los estilos que ocultan el menú o el contenido al capturar
    });
    const p = await ctx.newPage();
    const nombre = (z) => path.join(out, `${z}-${w}-${tema}.png`);

    await p.goto(base + "/", { waitUntil: "networkidle" });
    await preparar(p);
    // Menú: sin el contenido detrás, para que solo cambie si cambia el propio menú.
    const oculto = await p.addStyleTag({ content: "main, footer { visibility: hidden !important; }" });
    for (const y of [0, 600]) {
      await p.evaluate((y) => scrollTo(0, y), y);
      await p.waitForTimeout(150);
      await p.screenshot({ path: nombre(`menu-y${y}`), clip: { x: 0, y: 0, width: w, height: 80 } });
    }
    await oculto.evaluate((e) => e.remove());
    await p.evaluate(() => scrollTo(0, 0));
    await p.addStyleTag({ content: "header { display: none !important; }" });
    for (const [z, sel] of Object.entries(ZONAS)) {
      const otras = Object.entries(ZONAS).filter(([k]) => k !== z).map(([, s]) => s).join(", ");
      const solo = await p.addStyleTag({ content: `${otras} { display: none !important; }` });
      await p.evaluate(() => scrollTo(0, 0));
      await p.waitForTimeout(150);
      await p.locator(sel).screenshot({ path: nombre(z) });
      await solo.evaluate((e) => e.remove());
    }

    await p.goto(base + "/404", { waitUntil: "networkidle" });
    await preparar(p);
    await p.screenshot({ path: nombre("p404") });
    await ctx.close();
  }
}
await b.close();
console.log(`capturas en ${out}: ${fs.readdirSync(out).filter((f) => f.endsWith(".png")).length}`);
```

`comparar.mjs` — píxeles distintos entre dos carpetas de capturas:

```js
// comparar.mjs — comparación píxel a píxel de dos carpetas de capturas (mismos nombres de archivo).
// Uso: node comparar.mjs <antes> <después> [--filtro=seccion-] [--diff=carpeta-diff]
// Para cada PNG presente en ambas: píxeles distintos (umbral 0, sin antialiasing tolerado) o
// "tamaño distinto". Una zona que debe quedar idéntica tiene que dar 0.
// Requiere `pngjs` y `pixelmatch` (fuera del proyecto).
import fs from "node:fs";
import path from "node:path";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const pos = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const opt = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=")[1] ?? d;
const [antes, despues] = pos;
const filtro = opt("filtro", "");
const diffDir = opt("diff", "");
if (diffDir) fs.mkdirSync(diffDir, { recursive: true });

let distintas = 0;
for (const f of fs.readdirSync(antes).filter((f) => f.endsWith(".png") && f.includes(filtro)).sort()) {
  const fb = path.join(despues, f);
  if (!fs.existsSync(fb)) { console.log(`${f}: falta en ${despues}`); continue; }
  const a = PNG.sync.read(fs.readFileSync(path.join(antes, f)));
  const b = PNG.sync.read(fs.readFileSync(fb));
  if (a.width !== b.width || a.height !== b.height) {
    console.log(`${f}: tamaño distinto ${a.width}×${a.height} → ${b.width}×${b.height}`);
    distintas++;
    continue;
  }
  const d = diffDir ? new PNG({ width: a.width, height: a.height }) : null;
  const n = pixelmatch(a.data, b.data, d?.data, a.width, a.height, { threshold: 0, includeAA: true });
  if (n) distintas++;
  if (n && d) fs.writeFileSync(path.join(diffDir, f), PNG.sync.write(d));
  console.log(`${f}: ${n} píxeles distintos`);
}
console.log(`archivos con diferencias: ${distintas}`);
```

`medir.mjs` — contraste sobre el fondo real, tipografía, huecos, objetivos y primera pantalla:

```js
// medir.mjs — medidas de presentación sobre la página real (movimiento reducido = estado final).
// Uso: node medir.mjs <url> [--anchos=375,768,1280] [--temas=claro,oscuro] [--json=salida.json] [--detalle]
// Mide: estilos de texto en uso (escala tipográfica), longitud de línea, espacios entre secciones,
// alineación de bordes, objetivos táctiles, primera pantalla y contraste de cada texto sobre el
// fondo real (captura con el texto oculto + muestreo de píxeles; peor píxel de cada caja de texto).
// Requiere `playwright` y `pngjs` (fuera del proyecto).
import { chromium } from "playwright";
import { PNG } from "pngjs";
import fs from "node:fs";

const pos = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const opt = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=")[1] ?? d;
const flag = (k) => process.argv.includes(`--${k}`);
const url = pos[0];
const ANCHOS = opt("anchos", "375,768,1280").split(",").map(Number);
const TEMAS = opt("temas", "claro,oscuro").split(",");
const ALTO = { 320: 568, 375: 667, 768: 1024, 1280: 800, 1536: 864 };

// --- Utilidades de color (WCAG 2.x) ---
const lin = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};
const parseRGBA = (s) => {
  const m = s.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
  return [p[0], p[1], p[2], p[3] ?? 1];
};
const over = ([r, g, b, a], [R, G, B]) => [r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a)];

// Oculta el texto (también currentColor de iconos y subrayados) para fotografiar solo el fondo.
const OCULTAR_TEXTO = `*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important;caret-color:transparent!important}`;

async function abrir(browser, w, tema) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: ALTO[w] ?? 800 },
    deviceScaleFactor: 1,
    isMobile: w < 768,
    hasTouch: w < 768,
    colorScheme: tema === "oscuro" ? "dark" : "light",
    reducedMotion: "reduce",
    bypassCSP: true, // solo para inyectar el estilo que oculta el texto al medir
  });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "networkidle" });
  await p.evaluate(async () => {
    await document.fonts.ready;
    const imgs = [...document.images];
    imgs.forEach((i) => (i.loading = "eager"));
    await Promise.all(imgs.map((i) => (i.complete ? null : new Promise((r) => (i.onload = i.onerror = r)))));
  });
  await p.waitForTimeout(250);
  return { ctx, p };
}

// Recoge, por elemento, las cajas de sus nodos de texto (coordenadas de página) y su estilo.
const recogerTextos = () => {
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const porElemento = new Map();
  for (let n; (n = walker.nextNode()); ) {
    if (!n.textContent.trim()) continue;
    const el = n.parentElement;
    if (!el || el.closest("script,style,noscript,.tw-rest,[aria-hidden=true] svg")) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    const r = document.createRange();
    r.selectNodeContents(n);
    const fixed = (() => { for (let e = el; e; e = e.parentElement) if (getComputedStyle(e).position === "fixed") return true; return false; })();
    const rects = [...r.getClientRects()]
      .filter((b) => b.width > 1 && b.height > 1)
      .map((b) => ({ x: b.x + (fixed ? 0 : scrollX), y: b.y + (fixed ? 0 : scrollY), w: b.width, h: b.height }));
    if (!rects.length) continue;
    if (!porElemento.has(el)) {
      const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
      const box = el.getBoundingClientRect();
      porElemento.set(el, {
        id: `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}.${[...el.classList].slice(0, 3).join(".")}`,
        texto: "",
        color: cs.color,
        size: parseFloat(cs.fontSize),
        weight: Number(cs.fontWeight),
        lh: Math.round(lh * 10) / 10,
        ls: cs.letterSpacing,
        family: cs.fontFamily.split(",")[0].replace(/"/g, ""),
        fixed,
        rects: [],
        lineas: Math.max(1, Math.round(box.height / lh)),
        ancho: Math.round(box.width),
      });
    }
    const e = porElemento.get(el);
    e.texto += n.textContent.replace(/\s+/g, " ");
    e.rects.push(...rects);
  }
  for (const e of porElemento.values()) { e.texto = e.texto.trim(); out.push(e); }
  return out;
};

function muestrear(png, rects, color, offY = 0) {
  const fg = parseRGBA(color);
  let peor = Infinity, fondoPeor = null;
  for (const r of rects) {
    const x0 = Math.max(0, Math.floor(r.x + 1)), x1 = Math.min(png.width - 1, Math.ceil(r.x + r.w - 1));
    const y0 = Math.max(0, Math.floor(r.y - offY + 1)), y1 = Math.min(png.height - 1, Math.ceil(r.y - offY + r.h - 1));
    for (let y = y0; y <= y1; y += 1) for (let x = x0; x <= x1; x += 1) {
      const i = (y * png.width + x) * 4;
      const bg = [png.data[i], png.data[i + 1], png.data[i + 2]];
      const c = ratio(over(fg, bg), bg);
      if (c < peor) { peor = c; fondoPeor = bg; }
    }
  }
  return { peor, fondoPeor };
}

const hex = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
const browser = await chromium.launch();
const resultado = {};

for (const w of ANCHOS) for (const tema of TEMAS) {
  const clave = `${w}-${tema}`;
  const { ctx, p } = await abrir(browser, w, tema);
  const R = (resultado[clave] = {});

  // 1. Textos y estilos en uso.
  const textos = await p.evaluate(recogerTextos);
  const estilos = new Map();
  for (const t of textos) {
    const k = `${t.size}px/${t.lh} w${t.weight}`;
    if (!estilos.has(k)) estilos.set(k, { n: 0, ej: [] });
    const e = estilos.get(k); e.n++; if (e.ej.length < 3) e.ej.push(t.texto.slice(0, 28));
  }
  R.estilos = [...estilos.entries()].sort((a, b) => parseFloat(b[0]) - parseFloat(a[0])).map(([k, v]) => `${k} ×${v.n}: ${v.ej.join(" | ")}`);
  R.menoresDe16 = textos.filter((t) => t.size < 16).map((t) => `${t.size}px ${t.texto.slice(0, 30)}`);
  // Caracteres por línea de cada párrafo y elemento de lista, con el texto completo (incluidos sus <span>).
  R.lineaLarga = await p.evaluate(() => [...document.querySelectorAll("main p, main li")].map((e) => {
    const cs = getComputedStyle(e), b = e.getBoundingClientRect();
    const lineas = Math.max(1, Math.round(b.height / (parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2)));
    return { cpl: Math.round(e.textContent.replace(/\s+/g, " ").trim().length / lineas), lineas, ancho: Math.round(b.width), size: parseFloat(cs.fontSize) };
  }).filter((x) => x.ancho > 0 && x.size >= 15 && x.lineas >= 2 && (x.cpl > 80 || x.cpl < 35)));

  // 2. Contraste sobre el fondo real (captura de página completa sin texto).
  await p.addStyleTag({ content: OCULTAR_TEXTO });
  await p.waitForTimeout(100);
  const png = PNG.sync.read(await p.screenshot({ fullPage: true }));
  const contrastes = textos.map((t) => {
    const { peor, fondoPeor } = muestrear(png, t.rects, t.color);
    const grande = t.size >= 24 || (t.size >= 18.66 && t.weight >= 700);
    return { t: t.texto.slice(0, 34), id: t.id, size: t.size, weight: t.weight, color: hex(parseRGBA(t.color).slice(0, 3)), alpha: parseRGBA(t.color)[3], fondo: fondoPeor && hex(fondoPeor), c: Math.round(peor * 100) / 100, min: grande ? 3 : 4.5 };
  }).filter((x) => Number.isFinite(x.c));
  R.contraste = {
    textos: contrastes.length,
    minimo: Math.min(...contrastes.map((x) => x.c)),
    fallos: contrastes.filter((x) => x.c < x.min),
    peores: [...contrastes].sort((a, b) => a.c - b.c).slice(0, 8).map((x) => `${x.c} ${x.color}/${x.fondo} ${x.size}px ${x.t}`),
  };
  if (flag("detalle")) R.contraste.todos = contrastes;

  // 3. Menú sobre el contenido al hacer scroll (la píldora es translúcida en oscuro).
  const navTextos = textos.filter((t) => t.fixed);
  const alto = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  // Peor caso en la transición (0–499 px) y con la píldora ya formada (≥ 500 px).
  const peorMenu = { transicion: { c: Infinity }, formada: { c: Infinity } };
  for (let y = 0; y <= alto; y += 50) {
    await p.evaluate((y) => scrollTo(0, y), y);
    await p.waitForTimeout(30);
    const vp = PNG.sync.read(await p.screenshot());
    const tramo = y < 500 ? "transicion" : "formada";
    for (const t of navTextos) {
      const { peor, fondoPeor } = muestrear(vp, t.rects, t.color);
      if (peor < peorMenu[tramo].c) peorMenu[tramo] = { c: Math.round(peor * 100) / 100, y, t: t.texto, fondo: fondoPeor && hex(fondoPeor) };
    }
  }
  R.contrasteMenuScroll = peorMenu;
  await p.evaluate(() => { scrollTo(0, 0); document.querySelectorAll("style").forEach((s) => s.textContent.includes("transparent!important") && s.remove()); });
  await p.waitForTimeout(100);

  // 4. Espacios, alineaciones, objetivos táctiles y primera pantalla.
  Object.assign(R, await p.evaluate(() => {
    const abs = (el) => { const b = el.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y + scrollY), w: Math.round(b.width), h: Math.round(b.height), r: Math.round(b.right), b: Math.round(b.bottom + scrollY) }; };
    const q = (s) => document.querySelector(s);
    // "Tinta" visible: textos, imágenes, iconos y cajas con fondo, borde o sombra (no los rellenos vacíos).
    const tinta = (e) => {
      if (["IMG", "svg"].includes(e.tagName) || [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return true;
      const cs = getComputedStyle(e);
      return (cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent") || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0 || cs.boxShadow !== "none";
    };
    const visibles = (el) => [el, ...el.querySelectorAll("*")].filter((e) => e.getClientRects().length && getComputedStyle(e).visibility !== "hidden" && e.getBoundingClientRect().height > 0 && !e.closest(".tw-rest") && tinta(e));
    const contenido = (el) => { const v = visibles(el); return { top: Math.min(...v.map((e) => abs(e).y)), bottom: Math.max(...v.map((e) => abs(e).b)) }; };
    const secciones = ["main > section:first-of-type", "#experiencia", "#proyectos", "#sobre-mi", "footer"].map((s) => [s, q(s)]).filter(([, e]) => e);
    const cajas = secciones.map(([s, e]) => ({ s, ...abs(e), contenido: contenido(e) }));
    const huecos = cajas.slice(1).map((c, i) => ({ entre: `${cajas[i].s} → ${c.s}`, px: c.contenido.top - cajas[i].contenido.bottom }));
    const izq = {
      h2: [...document.querySelectorAll("h2")].map((h) => abs(h).x),
      seccion: secciones.map(([s, e]) => `${s}:${abs(e).x}-${abs(e).r}`),
      pie: q("footer") && `${abs(q("footer")).x}-${abs(q("footer")).r} texto ${abs(q("footer p") || q("footer span") || q("footer")).x}`,
    };
    const objetivos = [...document.querySelectorAll("a[href], button")].filter((e) => e.getClientRects().length).map((e) => ({ t: (e.innerText || e.getAttribute("aria-label") || "").trim().slice(0, 24), w: Math.round(e.getBoundingClientRect().width), h: Math.round(e.getBoundingClientRect().height) }));
    const hero = q("main > section:first-of-type");
    const rol = [...hero.querySelectorAll("p")].find((e) => /Ingeniero de Sistemas SCADA/.test(e.textContent));
    const insignia = [...hero.querySelectorAll("span")].find((e) => /Actualmente en Indra Group/.test(e.textContent));
    const ultimaAccion = [...hero.querySelectorAll("a")].pop();
    return {
      altoPagina: document.documentElement.scrollHeight,
      secciones: cajas.map((c) => `${c.s}: y${c.y} h${c.h} contenido ${c.contenido.top}-${c.contenido.bottom}`),
      huecos,
      heroVacio: { arriba: contenido(hero).top - 0, abajo: abs(hero).b - contenido(hero).bottom },
      izquierda: izq,
      objetivosMenores44: objetivos.filter((o) => o.h < 44 || o.w < 44).map((o) => `${o.w}×${o.h} ${o.t}`),
      objetivosMenores24: objetivos.filter((o) => o.h < 24 || o.w < 24).map((o) => `${o.w}×${o.h} ${o.t}`),
      primeraPantalla: { rolBottom: rol && abs(rol).b, insigniaBottom: insignia && abs(insignia).b, ultimaAccionBottom: ultimaAccion && abs(ultimaAccion).b, viewport: innerHeight },
    };
  }));
  await ctx.close();
}
await browser.close();
const outFile = opt("json", "");
if (outFile) fs.writeFileSync(outFile, JSON.stringify(resultado, null, 2));
for (const [k, v] of Object.entries(resultado)) {
  console.log(`\n=== ${k}`);
  console.log(JSON.stringify({ ...v, contraste: { ...v.contraste, todos: undefined } }, null, 1));
}
```

`foco.mjs` — visibilidad del foco de teclado:

```js
// foco.mjs — foco de teclado visible en todo lo interactivo.
// Recorre la página con Tab y, en cada parada, compara la zona del elemento (con 8 px de margen) con
// foco y sin foco. Cuenta los píxeles que cambian con un contraste ≥ 3:1 entre los dos estados
// (criterio de WCAG 2.4.13 y 1.4.11) y los compara con el perímetro del elemento: un área ≥ perímetro
// equivale a un anillo de 1 px a 3:1 alrededor de todo el elemento. Por debajo de 1 = foco poco visible.
// Uso: node foco.mjs <url> [ancho=1280] [tema=claro]
// Requiere `playwright` y `pngjs` (fuera del proyecto).
import { chromium } from "playwright";
import { PNG } from "pngjs";

const [url, w = "1280", tema = "claro"] = process.argv.slice(2);
const W = +w, H = W < 768 ? 667 : 800;
const lin = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (d, i) => 0.2126 * lin(d[i]) + 0.7152 * lin(d[i + 1]) + 0.0722 * lin(d[i + 2]);

const b = await chromium.launch();
const ctx = await b.newContext({
  viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: W < 768, hasTouch: W < 768,
  colorScheme: tema === "oscuro" ? "dark" : "light", reducedMotion: "reduce",
});
const p = await ctx.newPage();
await p.goto(url, { waitUntil: "networkidle" });
await p.evaluate(async () => {
  await document.fonts.ready;
  document.querySelectorAll("img").forEach((i) => (i.loading = "eager"));
});
await p.waitForTimeout(500);

const paradas = [];
let primero = null;
for (let i = 0; i < 80; i++) {
  await p.keyboard.press("Tab");
  await p.waitForTimeout(120);
  const info = await p.evaluate(() => {
    const e = document.activeElement;
    if (!e || e === document.body) return null;
    if (!e.dataset.focoId) e.dataset.focoId = String(Math.random()).slice(2);
    const r = e.getBoundingClientRect();
    const cs = getComputedStyle(e);
    return {
      id: e.dataset.focoId,
      t: `${e.tagName.toLowerCase()} ${(e.innerText || e.getAttribute("aria-label") || e.querySelector("img")?.alt || "").trim().replace(/\s+/g, " ").slice(0, 28)}`,
      r: { x: r.x, y: r.y, w: r.width, h: r.height },
      outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor} offset ${cs.outlineOffset}`,
      sombra: cs.boxShadow === "none" ? "" : cs.boxShadow.slice(0, 60),
    };
  });
  if (!info || info.id === primero) break;
  primero ??= info.id;
  const con = PNG.sync.read(await p.screenshot());
  await p.evaluate(() => document.activeElement.blur());
  await p.waitForTimeout(120);
  const sin = PNG.sync.read(await p.screenshot());
  await p.evaluate((id) => document.querySelector(`[data-foco-id="${id}"]`).focus({ preventScroll: true }), info.id);
  const x0 = Math.max(0, Math.floor(info.r.x - 8)), y0 = Math.max(0, Math.floor(info.r.y - 8));
  const x1 = Math.min(W, Math.ceil(info.r.x + info.r.w + 8)), y1 = Math.min(H, Math.ceil(info.r.y + info.r.h + 8));
  let n3 = 0, distintos = 0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    const k = (y * W + x) * 4;
    if (con.data[k] === sin.data[k] && con.data[k + 1] === sin.data[k + 1] && con.data[k + 2] === sin.data[k + 2]) continue;
    distintos++;
    const [a, c] = [lum(con.data, k), lum(sin.data, k)].sort((m, n) => n - m);
    if ((a + 0.05) / (c + 0.05) >= 3) n3++;
  }
  const perimetro = Math.round(2 * (info.r.w + info.r.h));
  paradas.push({ ...info, n3, distintos, perimetro, ratio: +(n3 / perimetro).toFixed(2) });
}
await b.close();
for (const s of paradas)
  console.log(`${s.ratio >= 1 ? "ok " : "BAJO"} ${s.ratio.toFixed(2)}  ${s.t.padEnd(36)} ${Math.round(s.r.w)}×${Math.round(s.r.h)}  ≥3:1 ${s.n3} px / perímetro ${s.perimetro}  | ${s.outline}${s.sombra ? " | sombra " + s.sombra : ""}`);
const bajos = paradas.filter((s) => s.ratio < 1);
console.log(`paradas de foco: ${paradas.length}; con foco poco visible (<1): ${bajos.length}; mínimo: ${Math.min(...paradas.map((s) => s.ratio)).toFixed(2)}`);
```

`entrada.mjs` — tiempos de escritura y desplazamiento del Hero durante la entrada:

```js
// entrada.mjs — tiempos de la entrada del Hero con movimiento normal: cuándo termina de escribirse el
// nombre y el puesto (ms desde el inicio de la navegación) y cuánto se mueven los bloques del Hero
// mientras tanto (desplazamiento vertical máximo de cada bloque respecto a su posición final).
// El desplazamiento solo cuenta desde que la fuente web está cargada: el cambio de la fuente de reserva
// a Onest (font-display: swap) puede mover el bloque en los primeros milisegundos según cuándo caiga la
// primera muestra, y eso es ajeno a la escritura (el plan no cambia las fuentes).
// Uso: node entrada.mjs <url> [ancho] [alto]
import { chromium } from "playwright";
const [url, w = "375", h = "667"] = process.argv.slice(2);
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: +w, height: +h }, isMobile: +w < 768, hasTouch: +w < 768 });
const p = await ctx.newPage();
await p.addInitScript(() => {
  window.__muestras = [];
  const tick = () => {
    const tws = [...document.querySelectorAll("[data-typewriter]")];
    const sel = ["h1", "main p", "main img"];
    const bloques = [...document.querySelectorAll("main > section:first-of-type [data-fade-in]")];
    window.__muestras.push({
      t: performance.now(),
      fuente: document.fonts.status === "loaded",
      restos: tws.map((el) => (el.querySelector(".tw-rest")?.textContent ?? "").length),
      listo: tws.map((el) => el.hasAttribute("data-tw-ready")),
      tops: bloques.map((el) => {
        // posición de la caja sin la transformación de GSAP (offsetTop acumulado)
        let y = 0, n = el; while (n) { y += n.offsetTop; n = n.offsetParent; } return y;
      }),
    });
    if (performance.now() < 6000) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
await p.goto(url, { waitUntil: "load" });
await p.waitForTimeout(6500);
const m = await p.evaluate(() => window.__muestras);
const fin = m[m.length - 1];
const tPuesto = m.find((s) => s.listo[1] && s.restos[1] === 0);
const tNombre = m.find((s) => s.listo[0] && s.restos[0] === 0);
const conFuente = m.filter((s) => s.fuente);
const desp = fin.tops.map((y, i) => Math.max(...conFuente.map((s) => Math.abs(s.tops[i] - y))));
console.log(JSON.stringify({ ancho: +w, nombreEscrito_ms: tNombre && Math.round(tNombre.t), puestoEscrito_ms: tPuesto && Math.round(tPuesto.t), desplazamientoMaxBloques_px: desp }));
await b.close();
```

`cls.mjs` — desplazamientos de diseño durante la entrada:

```js
// cls.mjs — desplazamientos de diseño (layout shifts) durante la entrada, con sus elementos.
// Uso: node cls.mjs <url> [ancho] [alto]
import { chromium } from "playwright";
const [url, w = 375, h = 667] = process.argv.slice(2);
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: +w, height: +h }, isMobile: +w < 768, hasTouch: +w < 768 });
const p = await ctx.newPage();
await p.addInitScript(() => {
  window.__shifts = [];
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) window.__shifts.push({ t: Math.round(e.startTime), v: +e.value.toFixed(4), input: e.hadRecentInput,
      src: (e.sources || []).map((s) => `${s.node?.nodeName}${s.node?.className ? "." + String(s.node.className).split(" ")[0] : ""} ${Math.round(s.previousRect.y)}→${Math.round(s.currentRect.y)}`) });
  }).observe({ type: "layout-shift", buffered: true });
});
await p.goto(url, { waitUntil: "load" });
await p.waitForTimeout(6000);
const s = await p.evaluate(() => window.__shifts);
console.log(JSON.stringify(s, null, 1), "\nCLS ≈", s.filter((x) => !x.input).reduce((a, x) => a + x.v, 0).toFixed(4));
await b.close();
```

`hashload.mjs` — bloques que se vuelven a ocultar al subir tras entrar por un ancla:

```js
// Carga la página con un ancla (#sobre-mi) y comprueba si los bloques animados que quedan por encima
// (ya pasados) terminan visibles al volver arriba. Uso: node hashload.mjs <url-base>
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://127.0.0.1:4321";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto(base + "/#sobre-mi", { waitUntil: "load" });
await page.waitForTimeout(3500);
const estado = async () => page.evaluate(() => [...document.querySelectorAll("[data-fade-in]")].map((el) => {
  const r = el.getBoundingClientRect();
  return `${Math.round(r.top + scrollY)}:${Number(getComputedStyle(el).opacity).toFixed(2)}`;
}).join(" "));
console.log("tras cargar en #sobre-mi, scrollY=", await page.evaluate(() => scrollY));
console.log(await estado());
for (let y = await page.evaluate(() => scrollY); y >= 0; y -= 200) {
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(120);
}
await page.waitForTimeout(2500);
console.log("tras subir hasta arriba:");
const fin = await estado();
console.log(fin);
const ops = fin.split(" ").map((s) => Number(s.split(":")[1]));
console.log(`bloques no visibles tras subir: ${ops.filter((o) => o < 1).length} de ${ops.length}`);
await browser.close();
```

`navancho.mjs` — ancho y alto del menú de 320 a 375 px:

```js
// Mide el ancho del menú y de cada enlace a varios anchos de pantalla. Uso: node navancho.mjs <url>
import { chromium } from "playwright";
const url = process.argv[2];
const b = await chromium.launch();
for (const w of [320, 340, 360, 375]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 640 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  const r = await p.evaluate(() => {
    const nav = document.getElementById("header-nav");
    const links = [...nav.querySelectorAll("a, button")].map((a) => {
      const rr = a.getBoundingClientRect();
      return `${(a.textContent.trim() || "tema")}:${Math.round(rr.width)}x${Math.round(rr.height)}`;
    });
    const n = nav.getBoundingClientRect();
    return { nav: `${Math.round(n.left)}–${Math.round(n.right)} (${Math.round(n.width)}) alto ${Math.round(n.height)}`, links, fs: getComputedStyle(nav).fontSize };
  });
  console.log(w, JSON.stringify(r));
  await ctx.close();
}
await b.close();
```

`capturar.mjs` — capturas para revisar a ojo (anchos de 320 a 1536 px, estados, sin JS):

```js
// capturar.mjs — capturas de la web en varios anchos, temas y estados.
// Uso: node capturar.mjs <url> <carpeta> [--dpr=1] [--solo=completa,pantalla,secciones,menu,foco,hover,sinjs,entrada]
// Requiere `playwright` (fuera del proyecto). Las capturas estáticas usan movimiento reducido:
// es el estado final de las animaciones y no depende del tiempo (se puede comparar píxel a píxel).
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const pos = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const opt = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=")[1] ?? d;
const [url, out = "capturas"] = pos;
const DPR = Number(opt("dpr", 1));
const SOLO = opt("solo", "").split(",").filter(Boolean);
const want = (k) => !SOLO.length || SOLO.includes(k);
fs.mkdirSync(out, { recursive: true });

// Ancho → alto de la primera pantalla (móvil pequeño, móvil, tableta, portátil, escritorio).
const ANCHOS = { 320: 568, 375: 667, 768: 1024, 1280: 800, 1536: 864 };
const TEMAS = ["claro", "oscuro"];
const SECCIONES = {
  hero: "main > section:first-of-type",
  experiencia: "#experiencia",
  proyectos: "#proyectos",
  "sobre-mi": "#sobre-mi",
  pie: "footer",
};

const browser = await chromium.launch();
const ctxOpts = (w, tema, extra = {}) => ({
  viewport: { width: w, height: ANCHOS[w] ?? 800 },
  deviceScaleFactor: DPR,
  isMobile: w < 768,
  hasTouch: w < 768,
  colorScheme: tema === "oscuro" ? "dark" : "light",
  reducedMotion: "reduce",
  ...extra,
});
const file = (...parts) => path.join(out, parts.join("-") + ".png");

async function abrir(ctx, u = url) {
  const p = await ctx.newPage();
  await p.goto(u, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  // Las imágenes con loading="lazy" fuera de la vista no se cargan en una captura de página
  // completa (saldrían en blanco): se fuerzan solo para capturar.
  await p.evaluate(async () => {
    const imgs = [...document.images];
    imgs.forEach((i) => (i.loading = "eager"));
    await Promise.all(imgs.map((i) => (i.complete ? null : new Promise((r) => (i.onload = i.onerror = r)))));
    await Promise.all(imgs.map((i) => i.decode().catch(() => {})));
  });
  await p.waitForTimeout(250);
  return p;
}

// 1. Página completa, primera pantalla y secciones (movimiento reducido = estado final).
for (const w of Object.keys(ANCHOS).map(Number)) {
  for (const tema of TEMAS) {
    const ctx = await browser.newContext(ctxOpts(w, tema));
    const p = await abrir(ctx);
    if (want("completa")) await p.screenshot({ path: file("completa", w, tema), fullPage: true });
    if (want("pantalla")) await p.screenshot({ path: file("pantalla", w, tema) });
    if (want("secciones") && [375, 768, 1280].includes(w)) {
      for (const [n, sel] of Object.entries(SECCIONES)) {
        await p.locator(sel).first().screenshot({ path: file("seccion", n, w, tema) });
      }
    }
    await ctx.close();
  }
}

// 2. Menú: en reposo y a varias alturas de scroll (la píldora aparece en los primeros 500 px).
if (want("menu")) {
  for (const w of [375, 1280]) {
    for (const tema of TEMAS) {
      const ctx = await browser.newContext(ctxOpts(w, tema));
      const p = await abrir(ctx);
      for (const y of [0, 100, 200, 300, 500, 900]) {
        await p.evaluate((y) => window.scrollTo(0, y), y);
        await p.waitForTimeout(200);
        await p.screenshot({ path: file("menu", w, tema, `y${y}`), clip: { x: 0, y: 0, width: w, height: 160 } });
      }
      await ctx.close();
    }
  }
}

// 3. Foco de teclado: recorre la página con Tab y recorta cada elemento enfocado (con margen).
if (want("foco")) {
  for (const [w, tema] of [[1280, "claro"], [1280, "oscuro"], [375, "claro"]]) {
    const ctx = await browser.newContext(ctxOpts(w, tema));
    const p = await abrir(ctx);
    for (let i = 1; i <= 40; i++) {
      await p.keyboard.press("Tab");
      await p.waitForTimeout(120);
      const r = await p.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        const b = el.getBoundingClientRect();
        return { x: b.x, y: b.y, w: b.width, h: b.height, txt: (el.innerText || el.getAttribute("aria-label") || el.tagName).trim().slice(0, 30) };
      });
      if (!r) break;
      const m = 14;
      const clip = { x: Math.max(0, r.x - m), y: Math.max(0, r.y - m), width: Math.min(w, r.w + 2 * m), height: r.h + 2 * m };
      clip.width = Math.min(clip.width, w - clip.x);
      await p.screenshot({ path: file("foco", w, tema, String(i).padStart(2, "0")), clip });
    }
    await ctx.close();
  }
}

// 4. Hover (con animaciones normales): tarjetas, imagen, título, botones, logos y menú.
if (want("hover")) {
  for (const tema of TEMAS) {
    const ctx = await browser.newContext({ ...ctxOpts(1280, tema), reducedMotion: "no-preference" });
    const p = await abrir(ctx);
    const casos = [
      ["tarjeta", "#proyectos article >> nth=0", "#proyectos article >> nth=0"],
      ["tarjeta-ancha", "#proyectos article >> nth=2", "#proyectos article >> nth=2"],
      ["boton-demo", "#proyectos article >> nth=1", "#proyectos article >> nth=1 >> text=Ver demo"],
      ["logo", "#sobre-mi ul", "#sobre-mi ul li >> nth=1"],
      ["experiencia", "#experiencia > div > div >> nth=0", "#experiencia > div > div >> nth=0"],
      ["menu", "header", "header nav a >> nth=1"],
      ["hero-enlaces", "main > section:first-of-type div.flex-wrap", "main > section:first-of-type a >> nth=0"],
    ];
    for (const [n, zona, objetivo] of casos) {
      const z = p.locator(zona).first();
      await z.scrollIntoViewIfNeeded();
      await p.waitForTimeout(2600); // fin de la aparición (duración + retardo máximos ≈ 2,4 s)
      await p.mouse.move(1, 1);
      await p.waitForTimeout(400);
      await z.screenshot({ path: file("hover", n, tema, "antes") });
      await p.locator(objetivo).first().hover();
      await p.waitForTimeout(600);
      await z.screenshot({ path: file("hover", n, tema, "despues") });
    }
    await ctx.close();
  }
}

// 5. Sin JavaScript (tema del sistema claro y oscuro) y con movimiento reducido.
if (want("sinjs")) {
  for (const w of [375, 1280]) {
    for (const tema of TEMAS) {
      const ctx = await browser.newContext({ ...ctxOpts(w, tema), javaScriptEnabled: false, reducedMotion: "no-preference" });
      const p = await abrir(ctx);
      await p.screenshot({ path: file("sinjs", w, tema), fullPage: true });
      await p.screenshot({ path: file("sinjs-pantalla", w, tema) });
      await ctx.close();
    }
  }
}

// 6. Entrada del Hero con animaciones normales: primera pantalla en varios instantes.
if (want("entrada")) {
  for (const w of [375, 1280]) {
    const ctx = await browser.newContext({ ...ctxOpts(w, "claro"), reducedMotion: "no-preference" });
    const p = await ctx.newPage();
    const t0 = Date.now();
    await p.goto(url, { waitUntil: "commit" });
    for (const t of [300, 800, 1500, 2500, 3500, 5000]) {
      const falta = t - (Date.now() - t0);
      if (falta > 0) await p.waitForTimeout(falta);
      await p.screenshot({ path: file("entrada", w, `t${String(t).padStart(4, "0")}`) });
    }
    await ctx.close();
  }
}

await browser.close();
console.log("capturas en", out);
```

`lh.mjs` — Lighthouse N veces por perfil y mediana:

```js
// lh.mjs — Lighthouse N veces por perfil (móvil y escritorio) y mediana de cada cifra.
// Uso: node lh.mjs <url> [--n=3] [--etiqueta=base]
// Requiere `lighthouse` (fuera del proyecto) y Chromium (CHROME_PATH o /opt/pw-browsers/chromium).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const pos = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const opt = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=")[1] ?? d;
const url = pos[0];
const N = Number(opt("n", 3));
const etiqueta = opt("etiqueta", "lh");
const cli = path.join(path.dirname(createRequire(import.meta.url).resolve("lighthouse/package.json")), "cli/index.js");
const env = { ...process.env, CHROME_PATH: process.env.CHROME_PATH || "/opt/pw-browsers/chromium" };
fs.mkdirSync("lh", { recursive: true });

const mediana = (xs) => { const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };
const res = {};
for (const perfil of ["movil", "escritorio"]) {
  const runs = [];
  for (let i = 1; i <= N; i++) {
    const out = `lh/${etiqueta}-${perfil}-${i}.json`;
    execFileSync("node", [cli, url, "--quiet", "--output=json", `--output-path=${out}`,
      "--only-categories=performance,accessibility,best-practices,seo",
      "--chrome-flags=--headless=new --no-sandbox",
      ...(perfil === "escritorio" ? ["--preset=desktop"] : [])], { env, stdio: "ignore" });
    const j = JSON.parse(fs.readFileSync(out, "utf8"));
    const a = j.audits;
    runs.push({
      perf: Math.round(j.categories.performance.score * 100),
      a11y: Math.round(j.categories.accessibility.score * 100),
      bp: Math.round(j.categories["best-practices"].score * 100),
      seo: Math.round(j.categories.seo.score * 100),
      fcp: a["first-contentful-paint"].numericValue,
      lcp: a["largest-contentful-paint"].numericValue,
      tbt: a["total-blocking-time"].numericValue,
      cls: a["cumulative-layout-shift"].numericValue,
      si: a["speed-index"].numericValue,
      lcpEl: a["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node?.snippet?.slice(0, 80),
    });
  }
  const m = (k) => mediana(runs.map((r) => r[k]));
  res[perfil] = {
    puntuaciones: `${m("perf")} / ${m("a11y")} / ${m("bp")} / ${m("seo")}`,
    FCP: `${(m("fcp") / 1000).toFixed(2)} s`, LCP: `${(m("lcp") / 1000).toFixed(2)} s`,
    TBT: `${Math.round(m("tbt"))} ms`, CLS: m("cls").toFixed(3), SI: `${(m("si") / 1000).toFixed(2)} s`,
    pasadas: runs.map((r) => `${r.perf}/${r.a11y}/${r.bp}/${r.seo} LCP ${(r.lcp / 1000).toFixed(2)}`),
    elementoLCP: runs[0].lcpEl,
  };
}
console.log(JSON.stringify(res, null, 1));
fs.writeFileSync(`lh/${etiqueta}-resumen.json`, JSON.stringify(res, null, 1));
```

`scan-espacios.mjs` — espacios perdidos junto a etiquetas en línea (de la auditoría, sin cambios):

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

`aplicar-plan.py` — aplica un PR tal como está escrito en este documento:

````python
#!/usr/bin/env python3
# aplicar-plan.py — aplica los pasos de un PR tal como están escritos en DESIGN_IMPROVEMENT_PLAN.md.
# Uso (desde la raíz del repositorio):
#   python3 aplicar-plan.py DESIGN_IMPROVEMENT_PLAN.md 05            aplica el PR-05
#   python3 aplicar-plan.py DESIGN_IMPROVEMENT_PLAN.md 05 --comprobar  solo comprueba que se puede aplicar
# Cada «sustituir» exige que el texto viejo aparezca exactamente las veces indicadas; si no, se detiene
# sin tocar nada («no coincide»: parar y preguntar). «Desde la línea del marcador» sustituye desde esa línea
# (los marcadores del plan empiezan en la columna 0) hasta el final del archivo. Los marcadores __NOMBRE__,
# __CORREO__ y __RUTA_CV__ se rellenan con los valores que ya hay en src/components/Hero.astro (nunca se
# escriben en el plan).
import pathlib, re, subprocess, sys

PASO = re.compile(r"^\*\*Paso (\d+)\.\*\* (.+)$")
VALLA = re.compile(r"^```")

def bloques(lineas, i, n):
    """Devuelve los n bloques de código que empiezan a partir de la línea i y la línea siguiente."""
    out = []
    while len(out) < n:
        while not VALLA.match(lineas[i]):
            i += 1
        j = i + 1
        while not VALLA.match(lineas[j]):
            j += 1
        out.append("\n".join(lineas[i + 1 : j]))
        i = j + 1
    return out, i

def pasos_del_pr(plan, n):
    lineas = plan.splitlines()
    ini = next(k for k, l in enumerate(lineas) if l.startswith(f"### PR-{n} "))
    fin = next((k for k in range(ini + 1, len(lineas)) if lineas[k].startswith(("### PR-", "## "))), len(lineas))
    ops, i = [], ini
    while i < fin:
        m = PASO.match(lineas[i])
        if not m:
            i += 1
            continue
        txt = m.group(2)
        if (s := re.match(r"En `([^`]+)`, sustituir \((\d+) coincidencias?[^)]*\):$", txt)):
            (viejo, nuevo), i = bloques(lineas, i + 1, 2)
            ops.append(("sustituir", s.group(1), viejo, nuevo, int(s.group(2))))
        elif (s := re.match(r"En `([^`]+)`, sustituir desde la línea del marcador siguiente", txt)):
            (marcador, nuevo), i = bloques(lineas, i + 1, 2)
            ops.append(("desde", s.group(1), marcador, nuevo + "\n"))
        elif (s := re.match(r"Sustituir el contenido completo de `([^`]+)` por:$", txt)):
            (contenido,), i = bloques(lineas, i + 1, 1)
            ops.append(("escribir", s.group(1), contenido + "\n"))
        elif txt.startswith("Ejecutar desde la raíz del repositorio"):
            (orden,), i = bloques(lineas, i + 1, 1)
            ops.append(("comando", orden))
        else:
            sys.exit(f"Paso no reconocido en el PR-{n}: {txt}")
    return ops

def valores():
    hero = pathlib.Path("src/components/Hero.astro").read_text()
    return {
        "__NOMBRE__": re.search(r'alt="([^"]+)"', hero).group(1),
        "__CORREO__": re.search(r'mailto:([^"]+)"', hero).group(1),
        "__RUTA_CV__": re.search(r'href="(/assets/docs/[^"]+\.pdf)"', hero).group(1),
    }

def rellenar(t, vals):
    for k, v in vals.items():
        t = t.replace(k, v)
    return t

def main():
    plan, n = pathlib.Path(sys.argv[1]).read_text(), sys.argv[2].zfill(2)
    solo_comprobar = "--comprobar" in sys.argv
    ops, vals = pasos_del_pr(plan, n), valores()
    # 1) Comprobar todo antes de escribir nada (en memoria, en orden).
    memoria = {}
    leer = lambda r: memoria.get(r) if r in memoria else pathlib.Path(r).read_text()
    for k, op in enumerate(ops, 1):
        if op[0] == "sustituir":
            _, r, viejo, nuevo, veces = op
            t, viejo = leer(r), rellenar(viejo, vals)
            if (c := t.count(viejo)) != veces:
                sys.exit(f"NO COINCIDE (paso {k}, {r}): se esperaban {veces} coincidencias y hay {c}. Parar y preguntar.")
            memoria[r] = t.replace(viejo, rellenar(nuevo, vals))
        elif op[0] == "desde":
            _, r, marcador, nuevo = op
            t, marcador = leer(r), rellenar(marcador, vals)
            if (c := t.count(marcador)) != 1:
                sys.exit(f"NO COINCIDE (paso {k}, {r}): el marcador aparece {c} veces. Parar y preguntar.")
            memoria[r] = t[: t.index(marcador)] + rellenar(nuevo, vals)
        elif op[0] == "escribir":
            memoria[op[1]] = rellenar(op[2], vals)
    print(f"PR-{n}: {len(ops)} pasos comprobados.")
    if solo_comprobar:
        return
    # 2) Aplicar: comandos en su orden y luego los archivos ya calculados.
    for op in ops:
        if op[0] == "comando":
            subprocess.run(op[1], shell=True, check=True)
    for r, t in memoria.items():
        pathlib.Path(r).parent.mkdir(parents=True, exist_ok=True)
        pathlib.Path(r).write_text(t)
    print(f"PR-{n} aplicado: {', '.join(sorted(memoria))}.")

if __name__ == "__main__":
    main()
````

---

## 13. Resultados de la ejecución

> Ejecución del plan tal como está escrito (PR 01–18, sin variantes opcionales y sin vetos) y, además, un PR 19 fuera del plan que corrige la carga con ancla (§13.3, punto 3), pedido por el propietario. Las secciones anteriores describen el plan **previo** a la ejecución y no se han modificado. Este apartado recoge el estado **antes de subir nada**: las ramas `design/00-plan` … `design/19-carga-por-ancla` y la de este apartado (`design/20-resultados`) estaban solo en la copia local del repositorio. Lo que ocurra después (subida, PR, fusión y producción) no está aquí, salvo el seguimiento del §13.6.

### 13.1 Ramas, commits y verificación

| PR | Rama · commit | Huella coincide | Build | `check.mjs` | Zonas como el plan | Cifras como el plan | Notas |
|---|---|---|---|---|---|---|---|
| 00 | `design/00-plan` · `93f3d5c` | — | solo el de Shiki | 10 · 0 · 0 (`/404`: 10 · 0 · 0) | — | sí (26) | línea base |
| 01 | `design/01-foco` · `d5b8d1f` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | — |
| 02 | `design/02-neutros-slate` · `4374708` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | — |
| 03 | `design/03-fondo-rejilla` · `e557a8c` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | — |
| 04 | `design/04-escritura-sin-saltos` · `3d9f20a` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | — |
| 05 | `design/05-entrada-rapida` · `b4394d2` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | — |
| 06 | `design/06-ritmo-vertical` · `f99b79f` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | `hashload.mjs`: 1 pasada no válida, repetida (§13.3) |
| 07 | `design/07-menu` · `05dc31f` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | — |
| 08 | `design/08-hero` · `c5e7408` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | — |
| 09 | `design/09-experiencia` · `02ca243` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | — |
| 10 | `design/10-proyectos` · `ad43d20` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | — |
| 11 | `design/11-sobre-mi` · `2a62b86` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | — |
| 12 | `design/12-pie` · `a8bc68d` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | `hashload.mjs`: 1 pasada no válida, repetida (§13.3) |
| 13 | `design/13-pagina-404` · `ccc968c` | sí | solo el de Shiki | 10 · 0 · 0 (`/404`: 10 · 0 · 0) | sí | sí (26) | — |
| 14 | `design/14-mysql-oscuro` · `5fb4a7d` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | — |
| 15 | `design/15-experiencia-linkedin` · `32be0e6` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | — |
| 16 | `design/16-hero-web-fuera-del-trabajo` · `2e63053` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | — |
| 17 | `design/17-titulo-desarrollo-web` · `17a1192` | sí | solo el de Shiki | 10 · 0 · 0 | sí | sí (25) | — |
| 18 | `design/18-etiquetas-ot` · `f46a299` | sí | solo el de Shiki | 10 · 0 · 0 (`/404`: 10 · 0 · 0) | sí | sí (26) | — |
| 19 | `design/19-carga-por-ancla` · `e570b2d` | nueva (§13.3) | solo el de Shiki | 10 · 0 · 0 (`/404`: 10 · 0 · 0) | sí | sí (25) | Fuera del plan, pedido por el propietario: carga con ancla (§13.3, punto 3) |

Cómo leer la tabla:

- **Rama · commit**: ramas apiladas, cada una desde la anterior, con un commit por PR (el mensaje es el del plan, salvo el del PR 19) y `git status` limpio después. Los 20 commits (00–19) llevan la identidad de Git del entorno (ni el nombre ni el correo del propietario) y las líneas de atribución que indicaba el entorno al hacerlos.
- **Huella coincide**: `git rev-parse HEAD:src HEAD:public HEAD:tailwind.config.js` da los tres valores del PR; los archivos cambiados y los +/− son los de la línea «Archivos» del PR. Tras cada PR, además, el bloque del §0.2 dio `OK · 0 · 0 · 0 · 1`. El PR 19 no está en el plan y no tiene huella prevista: su árbol es el del PR 18 con `src/scripts/animations.ts` cambiado (+6 −0); `public` y `tailwind.config.js` son idénticos a los del PR 18 (`4f681b5c963b431febd93fa5ac74971164ea78c5` / `2650470e5889795bddb68793680053160032a2c3` / `2c9749561b6e457933ae613c527ac18024c65787`).
- **Build**: `pnpm build` sin errores y con el único aviso conocido (Shiki y CSP).
- **`check.mjs`**: escenarios · incidencias · violaciones de axe en `/` (en 00, 13, 18 y 19 también en `/404`, entre paréntesis).
- **Zonas como el plan**: las zonas que debían cambiar cambian (en las 4 capturas que dice el plan) y las que debían quedar idénticas tienen 0 píxeles distintos. En el PR 19 no cambia ninguna: las 8 zonas dan 0 píxeles.
- **Cifras como el plan**: filas comparadas (número entre paréntesis) con «Resultado esperado» del PR y, en las que el PR no menciona, con el estado anterior medido; las de tiempo, con la tolerancia del §0.4. En el estado 00, las 26 filas son iguales a la columna «Antes» del §9.3. En el PR 19, las 25 filas se comparan con el estado 18.

### 13.2 Cifras antes y después (misma sesión)

| Cifra | `main` | PR-18 | Igual que el plan (§9.3) |
|---|---|---|---|
| Contraste mínimo: claro (375 / 1280) · oscuro (375 / 1280) | 4,54 / 4,57 · 5,17 / 5,17 | 5,86 / 5,50 · 5,17 / 5,17 | sí |
| Menú: peor contraste durante el scroll (0–499 px · ≥ 500 px; claro 375 / 1280 · oscuro 375 / 1280) | 1,83 / 2,82 · 1,56 / 2,00 · 6,00 / 6,00 · 5,18 / 5,08 | 8,96 / 8,89 · 12,06 / 15,10 · 7,41 / 7,41 · 12,48 / 13,75 | sí |
| Textos de menos de 16 px en móvil (375 px) | 48 | 0 | sí |
| Objetivos de menos de 44 px (375 / 1280) · de menos de 24 px | 15 / 15 · 0 | 3 / 3 · 0 | sí |
| Foco poco visible, paradas < 1 / total (1280 claro · 1280 oscuro · 375 claro) | 3/19 · 3/19 · 4/19 | 0/19 · 0/19 · 0/19 | sí |
| Entrada: nombre / puesto escritos a 375 px · desplazamiento máx. de los bloques (375 / 1280) | 2,7 s / 3,7 s · 20 / 0 px | 1,0 s / 1,5 s · 0 / 0 px | sí, dentro de la tolerancia del §0.4 |
| CLS durante la entrada (375 / 1280) | 0,034 / 0,002 | 0,002 / 0,000 | sí |
| Lighthouse (móvil · escritorio): rendimiento/accesibilidad/buenas prácticas/SEO | 99/100/100/100 · 100/100/100/100 | 99/100/100/100 · 100/100/100/100 | puntuaciones y CLS sí; LCP ±0,01 s; FCP de `main` en móvil distinto (ver más abajo) |
| Peso con gzip -9: JS / CSS / HTML (bytes) | 46.328 / 6.379 / 11.865 | 46.311 / 6.318 / 11.695 | sí |

Notas:

- **Las 26 filas del §9.3**: en el estado 00, todas iguales a la columna «Antes». En el estado 18, 25 iguales y una dentro de la tolerancia: el nombre se escribe en 1,0 s a 375 px (el plan decía 0,9 s; el puesto, 1,5 s en los dos).
- **Lighthouse** (local, sin compresión ni CDN; mediana de 5 pasadas por perfil; el PR-18 y `main` en la misma sesión, uno detrás de otro):

| Perfil | Estado | Rendimiento / Accesibilidad / Buenas prácticas / SEO | FCP | LCP | TBT | CLS | Speed Index |
|---|---|---|---|---|---|---|---|
| Móvil | `main` | 99 / 100 / 100 / 100 | 1,21 s | 1,84 s | 1 ms | 0,015 | 1,21 s |
| Móvil | PR-18 | 99 / 100 / 100 / 100 | 1,29 s | 1,83 s | 0 ms | 0,001 | 1,29 s |
| Escritorio | `main` | 100 / 100 / 100 / 100 | 0,33 s | 0,44 s | 0 ms | 0,001 | 0,38 s |
| Escritorio | PR-18 | 100 / 100 / 100 / 100 | 0,33 s | 0,44 s | 0 ms | 0,000 | 0,35 s |

  - Ninguna puntuación baja y el LCP no empeora: en móvil 1,84 s → 1,83 s; en escritorio 0,44 s → 0,44 s.
  - Rendimiento en móvil: 99 en `main` y en el PR-18. El PR-18 dio 100 en 1 de 5 pasadas y `main` en 0 de 5. No se da el caso de la duda 5 del §11 (mediana de 100 en `main` y de 99 en el PR-18); no hizo falta parar.
  - El FCP de `main` en móvil salió 1,21 s (el plan: 1,07 s). Es la carrera de la fuente que describe el §9.3 (el FCP simulado cae en una de dos bandas); no es un criterio del plan.

**PR 19 frente al PR 18** (otra sesión de medida, ambos uno detrás de otro):

- Las 25 filas de `cifras.py` son iguales salvo el peso con gzip -9: JS 46.311 → 46.370 (+59), CSS 6.318 → 6.327 (+9), HTML 11.695 → 11.696 (+1).
- La compilación cambia en el JS de `Layout` (el arreglo), en los dos HTML (solo el nombre de ese archivo y el del CSS) y en el CSS (+20 bytes sin comprimir): Tailwind detecta la palabra `resize` de la cadena de eventos del arreglo y genera `.resize{resize:both}`, que ningún elemento usa.
- Lighthouse (local, mediana de 5 pasadas por perfil):

| Perfil | Estado | Rendimiento / Accesibilidad / Buenas prácticas / SEO | FCP | LCP | TBT | CLS | Speed Index |
|---|---|---|---|---|---|---|---|
| Móvil | PR-18 | 99 / 100 / 100 / 100 | 1,30 s | 1,84 s | 6 ms | 0,001 | 1,30 s |
| Móvil | PR-19 | 99 / 100 / 100 / 100 | 1,30 s | 1,84 s | 0 ms | 0,001 | 1,30 s |
| Escritorio | PR-18 | 100 / 100 / 100 / 100 | 0,33 s | 0,44 s | 0 ms | 0,000 | 0,36 s |
| Escritorio | PR-19 | 100 / 100 / 100 / 100 | 0,33 s | 0,44 s | 0 ms | 0,000 | 0,35 s |

### 13.3 Desviaciones respecto al plan

1. **Ejecución con scripts, no a mano.** Los pasos de cada PR se aplicaron con `aplicar-plan.py` (§12.2). Además, unos scripts propios, fuera del repositorio y que no están en ningún commit, leían del plan lo que debía salir (rama, archivos, +/−, huellas, mensaje del commit, tabla «Resultado esperado», zonas) y paraban ante cualquier diferencia. Hicieron solo lo que dice el §0.3: crear la rama, aplicar el PR, comprobar, commitear.
2. **`hashload.mjs` dio 2 mediciones no válidas** (PR-06 y PR-12): la página no saltó a `#sobre-mi` (`scrollY` en 0) y salió «7 de 13» en el PR-06 y «6 de 13» en el PR-12, valores sin sentido porque nunca se llegó a bajar a esos bloques. La herramienta no lo comprueba. Se repitió solo esa medición, sobre la misma compilación, hasta obtener una con `scrollY` > 1000 (en el PR-12, a la primera repetición), y se guardó la no válida. No se repitió ninguna otra cifra. **Propuesta para el plan**: que `hashload.mjs` dé la pasada por no válida si `scrollY` < 1000.
3. **La carga directa con ancla (`/#sobre-mi`) fallaba a veces, también en `main`: corregida en el PR 19** (hallazgo, no está en el plan; la corrección la pidió el propietario).
   - **Cómo se vio.** Para saber si el fallo era de la herramienta o de la página se cargó `/#sobre-mi` 220 veces en `main` y 220 en el PR-18 (Chromium sin caché, en este contenedor; en tandas alternadas y repitiendo `hashload.mjs` ×20 en cada estado), con el criterio «la página llega a más de 1000 px». No saltó al ancla en **9 cargas de `main` (4,1 %)** y en **17 del PR-18 (7,7 %)**. La diferencia no es concluyente (p ≈ 0,16 bilateral), aunque el PR-18 tuvo más fallos que `main` en las cuatro tandas. Ese criterio escondía un segundo modo de fallo (la página se para a medias); se sustituyó por el estricto de más abajo.
   - **Causa** (confirmada con trazas de `scrollTo` en cada carga y en el código de GSAP instalado, `node_modules/gsap/ScrollTrigger.js`). `ScrollTrigger` vuelve a calcular posiciones en `DOMContentLoaded`, `load`, `resize` y `visibilitychange` (los dos primeros, solo si GSAP ya está registrado cuando llegan); en cada recálculo lleva el scroll a 0 y lo restaura. El navegador va a la sección con desplazamiento suave (`scroll-behavior: smooth` en `Layout.astro`). En la tanda con trazas (60 cargas por estado; tiempos en ms desde que arranca la página), el primer movimiento del scroll llegó entre 57 y 134 ms (mediana 96) en las 107 cargas que no fallaron, y `load` entre 33 y 105 ms. Con GSAP ya registrado, el resultado depende de cuándo llegue `load`: si el salto no ha empezado o acaba de empezar, `scrollTo(0, 0)` lo cancela y la página se queda **arriba**; con el desplazamiento en curso, lo interrumpe y se queda **a medias**; después de terminar, el recálculo restaura la posición y no hay fallo. Si GSAP se registra después de `load`, no hay recálculo en `load` y tampoco fallo. En las 13 cargas con trazas que fallaron (la página terminó en y = 0 o 2), `load` llegó entre 49 y 92 ms y `ScrollTrigger` llamó a `scrollTo(0, 0)` entre 0 y 1 ms después; en las 107 que no fallaron no hubo ninguna llamada a `scrollTo(0, 0)`. En esa tanda con trazas, la mediana de `load` en las cargas que no fallaron fue de 47 ms en `main` y de 54,5 ms en el PR-18; no se ha determinado si esa diferencia es real ni a qué se debería.
   - **Corrección (PR 19).** En `src/scripts/animations.ts`, con ancla en la dirección se quita `load` de los eventos de recálculo automático (`ScrollTrigger.config({ autoRefreshEvents: "visibilitychange,DOMContentLoaded,resize" })`); sin ancla no cambia nada. `ScrollTrigger` interpreta esa cadena con `indexOf`, así que `DOMContentLoaded` no vuelve a activar `load` (comprobado). Se probó antes volver a saltar a la sección después de `load` (`scrollIntoView`): en 60 cargas normales bajó los fallos de 7 a 1, pero no evita que `load` interrumpa el desplazamiento y en la carga que falló la página terminó arriba aunque se pidió el salto; se descartó a favor de no recalcular en `load`.
   - **Resultado** (criterio estricto: el borde superior de la sección queda en el borde superior de la ventana, ±2 px, o en el máximo scroll si no llega; A y B alternadas):

| Prueba (Chromium sin caché, en este contenedor; A y B alternadas) | Cargas por lado | Estado 18 (sin el arreglo) | Estado 19 (con el arreglo) |
|---|---|---|---|
| Carga normal a `#sobre-mi`, 1280 px | 150 | 5 se quedan arriba, 145 correctas | 150 correctas |
| Carga normal a `#sobre-mi`, 375 px | 40 | 1 se queda arriba, 39 correctas | 40 correctas |
| Carga normal a `#experiencia`, 1280 px | 40 | 3 se quedan arriba, 37 correctas | 40 correctas |
| Carga normal a `#proyectos`, 1280 px | 40 | 2 se quedan arriba, 38 correctas | 40 correctas |
| Imágenes retrasadas 400 ms (`load` con el desplazamiento en curso), `#sobre-mi`, 1280 px | 12 | 12 se paran a medias (y 1974–2197 de 3166) | 12 correctas |
| Ídem, `#proyectos`, 1280 px | 8 | 8 se paran a medias (y 1697–1786 de 2116) | 8 correctas |
| Ídem, `#sobre-mi`, 375 px | 8 | 8 se paran a medias (y 2838–3187 de 5037) | 8 correctas |
| Ídem, `#experiencia`, 1280 px | 8 | 5 se paran 3–10 px antes de la sección, 3 correctas | 8 correctas |
| Ídem, `#experiencia`, 375 px | 8 | 8 se paran 7–16 px antes de la sección | 8 correctas |
| Imágenes retrasadas 1500 ms (`load` con el desplazamiento ya terminado), `#sobre-mi`, 1280 px | 12 | 12 correctas | 12 correctas |

   - En las cargas normales, 11 de 270 fallan sin el arreglo (4,1 %) y 0 de 270 con él (Fisher bilateral, p ≈ 0,0009). Las pruebas con imágenes retrasadas 400 ms reproducen el caso de `load` con el desplazamiento en curso; con 1500 ms, `load` llega cuando ya terminó y no hay fallo en ninguno. El retraso de red es simulado. Con la fuente retrasada 1200 ms, la página termina con el scroll 48 px más abajo de la sección tanto con el arreglo como sin él (el diseño se acorta 48 px al cargarse la fuente, después del salto): es un efecto aparte, que no cambia el PR 19 y que se corrigió después en el PR 21 (§13.6).
   - **Casos límite** (5 cargas por lado; el arreglo no cambia nada):

| Caso (5 cargas por lado) | Estado 18 | Estado 19 |
|---|---|---|
| Sin ancla | y 0 (objetivo 0) · animaciones listas 5/5 · errores 0 | y 0 (objetivo 0) · animaciones listas 5/5 · errores 0 |
| Ancla inexistente (`#nope`) | y 0 (objetivo 0) · animaciones listas 5/5 · errores 0 | y 0 (objetivo 0) · animaciones listas 5/5 · errores 0 |
| Ancla mal codificada (`#%E0%A4%A`) | y 0 (objetivo 0) · animaciones listas 5/5 · errores 0 | y 0 (objetivo 0) · animaciones listas 5/5 · errores 0 |
| Solo `#` | y 0 (objetivo 0) · animaciones listas 5/5 · errores 0 | y 0 (objetivo 0) · animaciones listas 5/5 · errores 0 |
| `#sobre%20mi` (no coincide con ningún id) | y 0 (objetivo 0) · animaciones listas 5/5 · errores 0 | y 0 (objetivo 0) · animaciones listas 5/5 · errores 0 |
| `#sobre-mi` con movimiento reducido | y 3166 (objetivo 3166) · animaciones listas 0/5 · errores 0 | y 3166 (objetivo 3166) · animaciones listas 0/5 · errores 0 |
| `#experiencia` con movimiento reducido | y 574 (objetivo 574) · animaciones listas 0/5 · errores 0 | y 574 (objetivo 574) · animaciones listas 0/5 · errores 0 |

   - **Recarga y «atrás» con ancla en la dirección** (20 ejecuciones por variante). Con ancla, el navegador unas veces conserva la posición guardada y otras va a la ancla, con o sin el arreglo y también sin ningún script; el arreglo no cambia las proporciones. (Una primera tanda de 5 ejecuciones por lado había parecido mostrar una diferencia; con 20 no.)

| Variante (20 ejecuciones) | Salto inicial a la ancla | Recargar desde 1200 px: se queda en 1200 · va a la ancla | «Atrás» desde 1500 px: se queda en 1500 · va a la ancla |
|---|---|---|---|
| Estado 18 | 19 de 20 | 7 · 13 | 6 · 14 |
| Estado 19 | 20 de 20 | 6 · 14 | 6 · 14 |
| Navegador solo (estado 18 con los scripts bloqueados) | 20 de 20 | 9 · 10 (y 1 en 3214 px) | 2 · 18 |

   - En la fila «Navegador solo», una de las 20 recargas acabó en 3214 px y las demás que fueron a la ancla, en 3166 px. La diferencia (48 px) coincide con el cambio de diseño al cargarse la fuente que se midió más arriba; esa ejecución no se analizó más.

   - **Bloques animados** (`data-fade-in`, 13 por carga; el diseño los revela con el borde superior a 100 px del borde inferior de la ventana y la medida da 117–119 px en las pruebas sin cambio de diseño):

| Prueba | Cargas por lado | Estado 18: ocultos a la vista · sin opacidad 1 al final · margen de aparición mediana (mín–máx) px · cambio de diseño máx. px | Estado 19: lo mismo |
|---|---|---|---|
| `#experiencia`, 1280 px | 3 | 0 · 0 · 119 (112–123) · 0 | 0 · 0 · 119 (111–124) · 0 |
| `#experiencia`, 1280 px, imágenes retrasadas 400 ms | 3 | 0 · 0 · 119 (111–124) · 0 | 0 · 0 · 119 (111–124) · 0 |
| `#experiencia`, 1280 px, fuente retrasada 1200 ms | 3 | 0 · 0 · 116 (111–125) · 48 | 0 · 0 · 165 (135–171) · 48 |
| `#experiencia`, 375 px | 3 | 0 · 0 · 117 (111–120) · 0 | 0 · 0 · 117 (112–120) · 0 |
| `#experiencia`, 375 px, fuente retrasada 1200 ms | 3 | 0 · 0 · 117 (111–120) · 0 | 0 · 0 · 118 (111–120) · 0 |

   - **Contrapartida.** Sin el recálculo de `load`, las posiciones de los bloques que faltan por aparecer se calculan al arrancar GSAP. Si el diseño cambia entre el arranque y `load` (con la fuente retrasada 1200 ms a 1280 px, hasta 48 px), esos bloques aparecen unas decenas de píxeles después de lo previsto (mediana 165 px frente a 116). En las demás pruebas no hubo cambio de diseño ni diferencia, y en ninguna quedó un bloque sin aparecer.
   - **Otras comprobaciones del PR 19.** `tsc --noEmit` con la configuración estricta del proyecto: sin errores. `hashload.mjs` ×20: 20 pasadas válidas (`scrollY` 3166) y bloques ocultos tras subir: 0 de 13. La compilación del commit es idéntica, archivo a archivo, a la que se usó en las pruebas A/B.
4. **`lh.mjs` escribe `lh/` en el directorio actual.** Hay que ejecutarlo desde la carpeta de las herramientas (`V`), no desde la raíz del repositorio, o ensucia el árbol. El §9.2 no lo dice; conviene añadirlo.
5. **Un fallo del script propio de la ejecución en el PR-01** (no del plan): al leer `git status --porcelain` se perdía el primer carácter de la ruta y se detuvo con un «no coincide» falso antes de commitear. Se restauraron los 2 archivos, se borró la rama vacía `design/01-foco` y se rehízo el PR-01 desde cero; no queda rastro en las ramas.
6. **Dependencias**: `node_modules` no estaba en la copia; se instaló con `pnpm install --frozen-lockfile --prefer-offline`. `package.json`, `pnpm-lock.yaml`, `vercel.json` y `astro.config.mjs` no cambian (comprobado con el bloque del §0.2), tampoco en el PR 19.
7. **Añadido al §9.2**, no pedido por el plan: la repetición de `hashload.mjs` ×20 y las pruebas de carga con ancla del punto 3.

### 13.4 No verificado y limitaciones

- **Navegadores**: solo Chromium (Playwright, Linux). No se ha visto en Firefox ni en Safari. En concreto, la píldora del menú se forma con `animation-timeline: scroll()` y su versión sin soporte no se ha mirado. El arreglo del PR 19 depende del momento de `load` y del desplazamiento suave a la ancla, que pueden variar entre navegadores.
- **Dispositivos y lectores de pantalla**: no hay dispositivos reales (320–1536 px son ventanas de Chromium) ni se ha probado con lectores de pantalla; solo axe-core (0 violaciones) y el recorrido con Tab.
- **Vercel y producción**: al escribir este apartado no se había subido nada, así que no se había visto el *preview* ni la web publicada. La CSP solo se ha comprobado con `astro preview` local. Lighthouse es local, sin compresión ni CDN.
- **Contraste**: lo mide `medir.mjs` sobre el fondo real renderizado; no se ha contrastado con una herramienta externa.
- **Tiempos de entrada**: una pasada por estado (tolerancia ±0,15 s). La carga con ancla (§13.3) no se ha medido con red real: el retraso de imágenes y fuentes es simulado.
- **CV**: no se ha abierto ni modificado; el enlace de «Ver CV» sigue donde estaba (§0.2, c).

### 13.5 Pendiente y decisiones del propietario

- **Vetos del §11**: ninguno aplicado; los 18 PR están tal como los describe el plan.
- **Carga directa con ancla**: hecha en el PR 19 a petición del propietario (§13.3, punto 3).
- **Subida y fusión**: el propietario las pidió para cuando todo estuviera verificado. Al escribir este apartado, las ramas solo estaban en la copia local del repositorio.
- **Dudas abiertas del §11** (siguen abiertas; ninguna bloquea):
  1. 375×667: la última acción queda en 680 de 667 px, como dice el plan.
  2. `og:image` y 3. JSON-LD: sin tocar.
  4. `HoverScale`: se mantiene (×1,02).
  5. Lighthouse móvil 100 frente a 99: en esta ejecución no se dio el caso (§13.2).
  6. Línea larga en Sobre mí: 2 párrafos siguen sobre 80 caracteres por línea a 1280 px (había 3); la variante con `max-w-xl` sigue sin probar.
- **Observación visual** (sin decisión): a 768 px el enlace de GitHub queda solo en una segunda fila bajo las acciones del Hero. Ocurre igual en el prototipo B que eligió el propietario; no es una desviación del plan.

### 13.6 Seguimiento tras la fusión: desfase de 48 px y título bajo el menú (PR 21)

Con los 21 PR fusionados en `main` y publicados, la comprobación en producción (red real, Chromium) encontró que al entrar por `/#sobre-mi` o `/#proyectos` a 1280 px la página queda 48 px por debajo del inicio de la sección: 39 de 40 cargas en `#sobre-mi` y 19 de 20 en `#proyectos`; `#experiencia` a 1280 px (20 cargas) y `#sobre-mi` a 375 px (20) salieron bien. Es el efecto que el §13.3 había visto con la fuente retrasada y dejó como «aparte». Además, el título de la sección queda bajo el menú fijo (que llega a 62 px), igual que antes del rediseño. Se corrige en el PR 21 (`design/21-ancla-sin-desfase`), que solo toca `src/layouts/Layout.astro`:

1. **Salto inicial instantáneo.** Con ancla en la dirección, el script del `<head>` pone `scroll-behavior: auto` en `<html>` y lo quita un fotograma después de `load`; el desplazamiento suave del CSS vuelve para los clics del menú. Causa observada: la fuente llega después de que el navegador empiece el desplazamiento suave a la ancla y, al cambiarla, el contenido de encima se acorta (la sección sube 48 px); en las pruebas, un desplazamiento suave ya iniciado no se reajusta y uno instantáneo sí.
2. **Margen de desplazamiento.** `scroll-padding-top: 5rem` (el menú llega a 62 px) y `scroll-padding-bottom: 1rem`. El de arriba deja la sección, o el elemento enfocado, por debajo del menú: el título queda a unos 80 px del borde al llegar por ancla o por un clic del menú. El de abajo evita que el anillo de foco (2 px más 3 px de separación) quede cortado por el borde inferior: con solo el de arriba, tres botones de las tarjetas de proyectos quedaban con su borde inferior en el de la ventana al tabular a 1280 px (cifra de `foco.mjs`: 2,08 → 1,32 y mínimo 1,58 → 1,29).

**Resultados** (Chromium; A = `main` tras la fusión, B = PR 21; A y B alternadas en contextos nuevos sin caché; retraso de fuente e imágenes simulado). Correcta: la sección queda a su `scroll-padding-top` del borde superior (±2 px) o en el máximo desplazamiento.

| Prueba | Cargas por lado | A: `main` fusionado | B: con el cambio |
|---|---|---|---|
| Sin retrasos, `#sobre-mi`, 1280 px | 20 | 20 correctas | 20 correctas |
| Fuente +250 ms, `#sobre-mi`, 1280 px | 10 | 0 correctas, 10 desplazadas (desviación 48 px) | 10 correctas |
| Fuente +250 ms, `#proyectos`, 1280 px | 10 | 0 correctas, 10 desplazadas (desviación 48 px) | 10 correctas |
| Fuente +250 ms, `#experiencia`, 1280 px | 10 | 10 correctas | 10 correctas |
| Fuente +1200 ms, `#sobre-mi`, 1280 px | 6 | 0 correctas, 6 desplazadas (desviación 48 px) | 6 correctas |
| Fuente +250 ms e imágenes +400 ms, `#sobre-mi`, 1280 px | 10 | 0 correctas, 10 desplazadas (desviación 48 px) | 10 correctas |
| Imágenes +1500 ms, `#sobre-mi`, 1280 px | 6 | 6 correctas | 6 correctas |
| Fuente +250 ms, `#sobre-mi`, 375 px | 10 | 10 correctas | 10 correctas |
| Fuente +250 ms, `#proyectos`, 375 px | 10 | 10 correctas | 10 correctas |
| Fuente +250 ms, `#experiencia`, 375 px | 10 | 10 correctas | 10 correctas |
| Movimiento reducido, fuente +250 ms, `#sobre-mi`, 1280 px | 8 | 8 correctas | 8 correctas |
| Movimiento reducido, fuente +250 ms, `#proyectos`, 1280 px | 8 | 8 correctas | 8 correctas |

B acierta 118 de 118 cargas; A acierta 82 de 118, y sus 36 fallos son todos «48 px más abajo».

- **Menú.** Clic en cada enlace, entrando con o sin ancla, a 1280 y 375 px: el desplazamiento sigue siendo suave (en B, de 18 a 66 posiciones intermedias por clic, como en A), acaba en su sitio y con movimiento reducido es instantáneo. El título de la sección queda a 80 px del borde (en A, a 0 px, bajo el menú).
- **Recarga y «atrás» con ancla en la dirección.** En B el navegador recupera siempre la posición guardada (sin retrasos: 20 de 20 recargas y 20 de 20 «atrás»; con la fuente +250 ms: 10 de 10 y 10 de 10). En A, unas veces la recupera y otras va a la ancla (9 de 20 y 7 de 20; con la fuente +250 ms, 6 de 10 y 4 de 10).
- **Casos límite** (5 cargas por lado: sin ancla, `#nope`, `#%E0%A4%A`, `#` y `#sobre%20mi`): iguales en A y B (`y` 0, animaciones listas 5/5, sin errores). Con movimiento reducido, `#sobre-mi` y `#experiencia` llegan a su sitio en las dos (B: 3086 y 494; A: 3166 y 574).
- **Teclado.** Con Mayús+Tab a 1280 px, 0 de 19 paradas quedan tapadas por el menú (en A, 1: el botón «Ver demo» de una tarjeta). Con Tab, `foco.mjs` da los mismos valores que en el estado 19 a 1280 px (claro y oscuro) y mejora dos filas a 375 px (LinkedIn y GitHub, 1,31 y 1,34 → 2,08; mínimo 1,31 → 1,57).
- **Lo demás, sin cambios.** `check.mjs` (10 escenarios): 0 incidencias, 0 violaciones de axe y 0 de CSP; zonas idénticas (0 píxeles); `hashload.mjs`: 0 de 13 bloques ocultos tras subir; entrada del Hero y CLS iguales; peso con gzip -9: JS igual, CSS +13 B y HTML +176 B. Lighthouse local (3 pasadas por perfil, A y B en la misma sesión): iguales (móvil 99/100/100/100 y escritorio 100/100/100/100 en las dos).
- **Contrapartida.** Con ancla en la dirección, hasta que la página termina de cargar los clics del menú saltan en lugar de deslizarse. El ajuste del PR 19 (`autoRefreshEvents`) no se ha tocado.
- **No verificado.** Firefox y Safari (el desplazamiento suave a la ancla y el momento de `load` pueden variar), dispositivos reales y red real después del cambio: las pruebas de arriba usan retrasos simulados.
