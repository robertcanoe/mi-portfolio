# Arquitectura

Cómo está hecho el portfolio por dentro y por qué. Para abrirlo, comprobarlo y publicarlo, mira [Desarrollo](desarrollo.md).

- [De un vistazo](#de-un-vistazo)
- [Carpetas](#carpetas)
- [Animaciones](#animaciones)
- [Tema claro y oscuro](#tema-claro-y-oscuro)
- [Diseño](#diseño)
- [Buscadores y redes](#buscadores-y-redes)
- [Seguridad](#seguridad)
- [Decisiones que conviene conocer](#decisiones-que-conviene-conocer)

## De un vistazo

[Astro](https://astro.build) 7 genera un sitio **estático**: HTML ya hecho, sin servidor ni base de datos.

```mermaid
flowchart LR
    G[GitHub<br/>rama main] -->|cada cambio| V[Vercel<br/>compila con Astro]
    V --> W[robertcanoe.dev<br/>HTML, CSS e imágenes]
    P[Visitante] --> W
    W -.->|solo si admite movimiento| A[GSAP]
```

## Carpetas

```text
src/
├── components/         Una por sección, además del menú, el pie, el botón de tema y la tarjeta de proyecto
│   ├── animations/     Entrada, realce y máquina de escribir: solo marcado y estilos
│   └── icons/          Sol y luna
├── layouts/            La cabecera del documento, los metadatos y los estilos globales
├── pages/              Inicio, 404 y mapa del sitio
├── scripts/            Las animaciones
└── styles/             Tailwind
public/                 Fotos, logos, iconos, CV y robots.txt
scripts/                Plantilla de la imagen para redes y capturas de esta documentación
```

## Animaciones

Son un añadido. El HTML lleva todo el contenido, y el movimiento solo aparece si se puede y se quiere:

```mermaid
flowchart TB
    A[Se abre la página] --> B{¿Hay JavaScript?}
    B -->|no| V[Se ve todo, quieto]
    B -->|sí| C{¿El sistema pide<br/>menos movimiento?}
    C -->|sí| V
    C -->|no| D{¿GSAP llega<br/>en 3 segundos?}
    D -->|no| V
    D -->|sí| E[Los bloques entran<br/>al llegar a ellos]
```

- Un script mínimo en el `<head>` marca que hay JavaScript y pone el límite de tres segundos.
- `src/scripts/animations.ts` descarga [GSAP](https://gsap.com) solo cuando hace falta.
- La **máquina de escribir** deja siempre el texto completo en la página: los lectores de pantalla y los buscadores lo leen entero.
- Lo que ya ha aparecido no se vuelve a ocultar al subir.

## Tema claro y oscuro

El tema es una clase, `.dark`, que se pone antes de pintar nada para que no haya un destello. Se usa el del sistema hasta que se pulsa el botón; entonces se guarda en `localStorage`.

## Diseño

Tailwind CSS 3 por PostCSS, con la escala de grises cambiada por `slate`: neutros fríos y azul para lo que se puede pulsar. El fondo lleva una rejilla de 40 píxeles que se desvanece, hecha solo con CSS.

La tipografía es [Onest](https://fontsource.org/fonts/onest), servida desde el propio dominio.

## Buscadores y redes

- Metadatos para compartir el enlace, con una imagen propia.
- Datos estructurados de tipo `Person` en `Layout.astro`.
- `sitemap.xml`, que se genera al compilar, y `robots.txt`.

## Seguridad

- **Política de contenidos (CSP).** Astro la genera con la huella de cada script y estilo: solo se ejecuta lo propio, sin excepciones. Si se añade algo de fuera (analítica, vídeos, tipografías) hay que ampliarla en `astro.config.mjs`, o el navegador lo bloqueará.
- Va en una etiqueta `<meta>`, así que solo protege lo que viene detrás de ella en la página, y no sirve para impedir que otra web la incruste. De eso se encarga `X-Frame-Options`.
- **Cabeceras.** `vercel.json` añade `nosniff`, `Referrer-Policy`, `X-Frame-Options` y `Permissions-Policy`, y fija cuánto se guarda cada cosa en el navegador.
- **El CV** se revalida en cada descarga y no aparece en los buscadores.
- **Sin secretos.** El proyecto no usa variables de entorno, y cualquier `.env` queda fuera de Git y de Docker.

## Decisiones que conviene conocer

- **Sin adaptador de Vercel.** No hay nada que ejecutar en un servidor: el resultado se podría publicar en cualquier sitio.
- **Las imágenes se guardan un año en el navegador.** Al cambiar una hay que cambiarle el nombre.
- **Al entrar con un ancla**, como `/#proyectos`, el salto es instantáneo. Con el desplazamiento suave, la tipografía que llega tarde dejaba la página unos píxeles más abajo.
- **`css-what` y `css-select` van forzados** (`pnpm.overrides`) por avisos de seguridad en paquetes que solo se usan indirectamente.
