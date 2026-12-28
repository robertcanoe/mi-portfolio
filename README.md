<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/capturas/portada-dark.webp">
    <img src="docs/capturas/portada-light.webp" alt="Roberto Cano, sistemas SCADA y desarrollo web. El portfolio en un ordenador y en un móvil">
  </picture>
</p>

# Portfolio de Roberto Cano Estévez

Mi web personal: quién soy, mi experiencia, mis proyectos y con qué trabajo, en una sola página. Está publicada en [robertcanoe.dev](https://robertcanoe.dev).

[![CI](https://github.com/robertcanoe/mi-portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/robertcanoe/mi-portfolio/actions/workflows/ci.yml)
[![Versión](https://img.shields.io/github/v/release/robertcanoe/mi-portfolio?label=versi%C3%B3n&color=1D4ED8)](https://github.com/robertcanoe/mi-portfolio/releases/latest)
![Astro 7](https://img.shields.io/badge/Astro-7-BC52EE)
![TypeScript](https://img.shields.io/badge/TypeScript-estricto-3178C6)
![Sitio estático](https://img.shields.io/badge/servidor-ninguno-38B28A)

Versión actual: **2.1.0** · [Ver la web](https://robertcanoe.dev) · [Novedades](CHANGELOG.md) · [Documentación](docs/README.md)

## Qué hay en la web

| Parte | Qué cuenta |
| --- | --- |
| **Presentación** | A qué me dedico, con el contacto, el CV y los enlaces a LinkedIn y GitHub |
| **Formación y experiencia** | Dónde he trabajado y qué he hecho en cada sitio |
| **Proyectos** | Lo que he construido, con su código y, si está publicado, la web |
| **Sobre mí** | Un poco de mí, y las tecnologías con las que trabajo |

Tiene tema claro y oscuro, se recorre con el teclado y se lee entera aunque no haya JavaScript.

## Empezar

Con Node.js 24 y pnpm 10:

```bash
git clone https://github.com/robertcanoe/mi-portfolio.git
cd mi-portfolio
pnpm install
pnpm dev
```

Se abre en <http://localhost:4321>. También se puede usar [con Docker](docs/desarrollo.md#con-docker).

## Documentación

| Para el día a día | Por dentro |
| --- | --- |
| [La web, parte por parte](docs/guia.md), con capturas | [Arquitectura](docs/arquitectura.md) |
| [Cambiar el contenido](docs/contenido.md) | [Desarrollo y publicación](docs/desarrollo.md) |
| [Historial de versiones](CHANGELOG.md) | [Informes](docs/README.md#informes) |

¿Has visto un fallo de seguridad? [Así se avisa](SECURITY.md). Los logotipos de las tecnologías son de sus dueños, y la tipografía, [Onest](https://fontsource.org/fonts/onest), tiene licencia SIL Open Font License.

**Sin licencia:** todos los derechos reservados. El código se puede leer, pero no reutilizar.
