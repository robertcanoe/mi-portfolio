# Portfolio de Roberto Cano Estévez

Sitio personal de una sola página ([robertcanoe.dev](https://robertcanoe.dev)): presentación, experiencia, proyectos y habilidades. Actualmente: **Ingeniero de Sistemas SCADA en Indra Group**.

## Tecnologías

- [Astro 7](https://astro.build) generando un sitio **estático** (sin adaptador ni código de servidor), con TypeScript estricto.
- [Tailwind CSS 3](https://tailwindcss.com) integrado por PostCSS; tema claro/oscuro por clase (`.dark`).
- [GSAP](https://gsap.com) para las animaciones de entrada (se descarga solo si la persona admite movimiento).
- Tipografía [Onest](https://fontsource.org/fonts/onest) (`@fontsource-variable/onest`).
- Despliegue en [Vercel](https://vercel.com) (`vercel.json` define las cabeceras de seguridad y la caché).

## Requisitos

- **Node.js 24 LTS** (Astro 7 exige ≥ 22.23.4, pero Node 22 deja de recibir parches de seguridad el 30-04-2027). En Vercel, la versión se elige en los ajustes del proyecto (*Node.js Version*).
- **pnpm 10.28.0**, fijado en el campo `packageManager` de `package.json`. Con Corepack (`corepack enable`) se usa esa versión automáticamente.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `pnpm install` | Instala las dependencias (usa `pnpm-lock.yaml`). |
| `pnpm dev` | Servidor de desarrollo en <http://localhost:4321>. |
| `pnpm build` | Genera el sitio estático en `dist/`. |
| `pnpm preview` | Sirve `dist/` tal y como lo verá el navegador (la 404 devuelve estado 404). |

### Con Docker (solo desarrollo)

```bash
docker compose up --build        # http://localhost:4321
docker compose up --build -V     # tras cambiar dependencias (renueva el volumen de node_modules)
```

El código fuente se monta en el contenedor, así que los cambios se recargan al guardar. `node_modules` es el del contenedor. El puerto se publica solo en `127.0.0.1`: el servidor de desarrollo no es accesible desde otros equipos de la red (en Linux hace falta Docker Engine 28.3.3 o posterior: las versiones anteriores podían dejar que otros equipos de la red llegaran igualmente). Para probar desde el móvil, usa `pnpm dev --host` sin Docker y solo en una red de confianza.

## Estructura

```
src/
  components/        Secciones (Hero, Experience, Projects, AboutMe), Header, Footer, ThemeToggle
    animations/      FadeIn, HoverScale y TypeWriter: solo marcado y estilos
  layouts/Layout.astro   <head> (metadatos, JSON-LD, tema), estilos globales
  pages/             index.astro, 404.astro, sitemap.xml.ts
  scripts/animations.ts  animaciones con GSAP (importación dinámica)
  styles/global.css  directivas de Tailwind
public/              imágenes, iconos, CV (PDF), robots.txt, og-image.png
scripts/og-image.html    plantilla de la imagen para redes sociales
```

## Dónde se edita cada cosa

| Contenido | Archivo |
| --- | --- |
| Título, subtítulo, descripción y enlaces de la portada | `src/components/Hero.astro` |
| Experiencia y formación | `src/components/Experience.astro` (lista `EXPERIENCE`) |
| Proyectos (`web` para el sitio publicado, con `webLabel` si el botón no debe decir «Ver web», y `repo` para el código; el primero de la lista sale a todo el ancho) | `src/components/Projects.astro` (lista `PROJECTS`) |
| Texto "Sobre mí" y habilidades | `src/components/AboutMe.astro` (lista `SKILLS`) |
| Título, descripción, JSON-LD y metadatos sociales | `src/pages/index.astro` y `src/layouts/Layout.astro` |
| Fecha de última modificación del sitemap | `src/pages/sitemap.xml.ts` (`lastmod`) |
| CV | Sustituir `public/assets/docs/CV-RobertoCanoEstevez.pdf` (es público: revisa los datos personales que incluye) |

> **Espacios en las plantillas**: Astro 7 elimina el espacio que va junto a un salto de línea al lado de una etiqueta en línea (`<span>`, `<a>`, `<strong>`…); Astro 5 lo conservaba. Si partes un párrafo en varias líneas, deja el espacio en la misma línea que la etiqueta o escribe `{" "}` (hay ejemplos en `AboutMe.astro`).

Cuando cambie el puesto o el texto de la portada, conviene actualizar también la imagen social:

```bash
chromium --headless --no-sandbox --hide-scrollbars --window-size=1200,630 \
  --virtual-time-budget=3000 --screenshot=public/og-image.png \
  "file://$PWD/scripts/og-image.html"
```

## Animaciones y accesibilidad

El HTML ya contiene todo el contenido: sin JavaScript, con `prefers-reduced-motion: reduce` o si GSAP tarda más de 3 s, la página se ve completa y sin animar. Para ello:

- Un script mínimo en el `<head>` aplica el tema y añade `js` a `<html>`; si en 3 s no llega `anim-ready`, añade `anim-skip` y el CSS deja de ocultar los bloques animados.
- `src/scripts/animations.ts` carga GSAP bajo demanda y añade `anim-ready` al arrancar.
- El tema elegido se guarda en `localStorage` solo cuando se pulsa el botón; mientras tanto se sigue el del sistema.

## Seguridad

- **CSP** mediante `<meta>` generado por Astro (`security.csp` en `astro.config.mjs`): solo recursos propios, sin `unsafe-inline`. Si se añade un recurso externo (analítica, fuentes, vídeo…) hay que ampliar las directivas o el navegador lo bloqueará. Al ir en `<meta>`, solo protege lo que viene detrás en el `<head>` (lo anterior es estático y el JSON-LD se escapa) y no admite `frame-ancestors`, que cubre `X-Frame-Options`.
- **Cabeceras** (`vercel.json`): `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, caché inmutable para `/_astro/*` y, para el CV (`/assets/docs/*`), revalidación en cada descarga y `X-Robots-Tag: noindex`. El resto de `/assets/*` lo cachea Vercel un año como inmutable: si sustituyes una imagen, cámbiale también el nombre.
- **Dependabot** (`.github/dependabot.yml`): una actualización semanal agrupada, sin saltos de versión mayor; las actualizaciones de seguridad no se ven afectadas.
- **Secretos**: el proyecto no usa variables de entorno. `.gitignore` excluye cualquier `.env*` salvo `.env.example` (que no debe llevar valores reales) y `.dockerignore` los deja todos fuera de la imagen.
- **Avisos de seguridad**: ver `SECURITY.md`.

## Auditoría

`AUDIT_AND_IMPROVEMENT_PLAN.md` recoge la auditoría técnica, las mejoras aplicadas, cómo se verificó cada una y lo que queda pendiente.
