# Cambiar el contenido

Dónde se toca cada cosa. Todo son listas y textos dentro de los propios componentes, así que basta con buscar la frase y cambiarla.

- [Dónde está cada cosa](#dónde-está-cada-cosa)
- [Cambiar de puesto](#cambiar-de-puesto)
- [Añadir una experiencia](#añadir-una-experiencia)
- [Añadir un proyecto](#añadir-un-proyecto)
- [Añadir una tecnología](#añadir-una-tecnología)
- [Cambiar el CV o una imagen](#cambiar-el-cv-o-una-imagen)
- [Imagen para las redes](#imagen-para-las-redes)

## Dónde está cada cosa

| Contenido | Fichero |
| --- | --- |
| Nombre, puesto, resumen y enlaces | [`src/components/Hero.astro`](../src/components/Hero.astro) |
| Formación y experiencia | [`src/components/Experience.astro`](../src/components/Experience.astro), lista `EXPERIENCE` |
| Proyectos | [`src/components/Projects.astro`](../src/components/Projects.astro), lista `PROJECTS` |
| Sobre mí y tecnologías | [`src/components/AboutMe.astro`](../src/components/AboutMe.astro), lista `SKILLS` |
| Título y descripción para buscadores | [`src/pages/index.astro`](../src/pages/index.astro) |
| Datos personales para buscadores | [`src/layouts/Layout.astro`](../src/layouts/Layout.astro), `schema` |
| Fecha del mapa del sitio | [`src/pages/sitemap.xml.ts`](../src/pages/sitemap.xml.ts), `lastmod` |

## Cambiar de puesto

El puesto actual sale en varios sitios. Al cambiarlo, repásalos todos:

1. `Hero.astro`: el puesto, la etiqueta «Actualmente en…» y el resumen.
2. `Experience.astro`: la entrada nueva y la fecha de fin de la anterior.
3. `AboutMe.astro`: el primer párrafo.
4. `index.astro`: el título y la descripción.
5. `Layout.astro`: `jobTitle` y `worksFor`, la descripción por defecto y el texto de la imagen para redes.
6. La [imagen para las redes](#imagen-para-las-redes) y el CV.

## Añadir una experiencia

Al principio de `EXPERIENCE`:

```ts
{
  title: "Puesto",
  company: "Empresa",
  location: "Córdoba",
  startDate: "Junio 2026",
  endDate: "Actualidad",
  current: true,            // punto azul y etiqueta «Actual». Quítalo de la anterior
  summary: "Una frase",     // opcional
  description: ["Qué he hecho", "Y qué más"],
},
```

## Añadir un proyecto

1. Guarda su portada en `public/assets/images/projects`, una en claro y otra en oscuro, en WebP y con proporción 16:9. Si es la del repositorio del proyecto, que lleva las esquinas transparentes, recórtala por dentro: de 1600 × 900 a 1568 × 882.
2. Añádelo a `PROJECTS`. El primero de la lista sale a todo el ancho y, si el número de proyectos es par, el último también, para que no quede ningún hueco:

   ```ts
   {
     title: "Nombre",
     description: "Qué es y qué hace.",
     image: "/assets/images/projects/img_nombre-light.webp",
     imageDark: "/assets/images/projects/img_nombre-dark.webp",
     alt: "Qué se ve en la portada",
     tags: ["C#", ".NET"],
     repo: "https://github.com/robertcanoe/…",
     web: "https://…",       // solo si está publicado
     webLabel: "Jugar",      // si el botón no debe decir «Ver web»
   },
   ```

Hace falta `web` o `repo`: si no hay ninguno, la compilación falla y lo dice.

## Añadir una tecnología

Guarda el logo en `public/assets/logos/tech`, en SVG, y añádelo a `SKILLS`. Si no se ve bien sobre fondo oscuro, pon otra versión en `logoDark`. Las etiquetas de automatización industrial están en el mismo fichero, más abajo.

## Cambiar el CV o una imagen

- **El CV** está en `public/assets/docs`. Se puede sustituir con el mismo nombre: el navegador comprueba en cada visita si ha cambiado.
- **Una imagen**, en cambio, se guarda un año en el navegador. Al sustituirla, ponle otro nombre y cámbialo donde se use.

## Imagen para las redes

Es `public/og-image.png`, la que aparece al compartir el enlace. Se genera con la plantilla `scripts/og-image.html`:

```bash
chromium --headless --no-sandbox --hide-scrollbars --window-size=1200,630 \
  --virtual-time-budget=3000 --screenshot=public/og-image.png \
  "file://$PWD/scripts/og-image.html"
```
