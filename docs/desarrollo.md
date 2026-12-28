# Desarrollo

Cómo abrir el portfolio en tu ordenador, comprobarlo, publicarlo y documentarlo. El diseño del código está en [Arquitectura](arquitectura.md).

- [Abrirlo](#abrirlo)
- [Con Docker](#con-docker)
- [Comprobarlo](#comprobarlo)
- [Publicarlo](#publicarlo)
- [Dependencias](#dependencias)
- [Versiones](#versiones)
- [Capturas de la documentación](#capturas-de-la-documentación)
- [Normas](#normas)

## Abrirlo

Con **Node.js 24** y **pnpm 10**. La versión de pnpm está fijada en `package.json`; con `corepack enable` se usa esa sola.

| Orden | Qué hace |
| --- | --- |
| `pnpm install` | Instala las dependencias |
| `pnpm dev` | Abre la web en <http://localhost:4321>, y la recarga al guardar |
| `pnpm build` | Genera el sitio en `dist/` |
| `pnpm preview` | Sirve `dist/` como lo verá el navegador |

Astro 7 pide Node 22.23.4 o posterior, pero Node 22 deja de recibir correcciones el 30 de abril de 2027.

Para probarlo desde el móvil, `pnpm dev --host`, y solo en una red de confianza.

## Con Docker

```bash
docker compose up --build
```

El código se comparte con el contenedor, así que los cambios se recargan al guardar. Después de cambiar dependencias, añade `-V` para renovar las suyas.

El servidor solo se ve desde el propio equipo. En Linux hace falta Docker Engine 28.3.3 o posterior: los anteriores podían dejar que otros equipos de la red llegaran igualmente.

## Comprobarlo

```bash
pnpm build && pnpm preview
```

A mano conviene mirar, después de un cambio visible: los dos temas, el ancho de un móvil (375 píxeles), el recorrido con la tecla Tab, la página sin JavaScript y la consola, donde salen los bloqueos de la política de contenidos.

## Publicarlo

Está en [Vercel](https://vercel.com), conectado a este repositorio: cada cambio que llega a `main` se publica solo en [robertcanoe.dev](https://robertcanoe.dev), y cada rama tiene su vista previa. La versión de Node se elige en los ajustes del proyecto en Vercel.

## Dependencias

Dependabot propone cada semana un solo cambio con todas las actualizaciones, sin saltos de versión mayor, y otro aparte con las de seguridad.

## Versiones

Tres números, como **2.1.0**: rediseño, novedades y arreglos. El [historial](../CHANGELOG.md) explica cuándo sube cada uno.

Para publicar una:

1. Sube `version` en `package.json`.
2. Añade la versión al principio de `CHANGELOG.md`, con su fecha y lo que cambia para quien visita la web.
3. Cambia **Versión actual** en el `README.md`.
4. Comprueba que todo coincide:

   ```bash
   .github/scripts/version.py check
   ```

5. Llévalo a `main`: GitHub crea la versión con sus novedades. Cada número se publica una sola vez.

## Capturas de la documentación

```bash
pnpm build && pnpm preview
node scripts/capturas/capturas.mjs http://localhost:4321
```

Hace las capturas de ordenador y de móvil en los dos temas y compone la portada. La primera vez descarga Playwright en una carpeta temporal: no se añade al proyecto.

`.github/scripts/check-docs.py` avisa de enlaces rotos y de imágenes que sobran.

## Normas

- El contenido se tiene que leer sin JavaScript.
- Todo cambio se mira en los dos temas, con contraste AA y con el teclado.
- Las imágenes, en WebP; los logos, en SVG.
- Nada de fuera sin ampliar la política de contenidos, y con una buena razón.
