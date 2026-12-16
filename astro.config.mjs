import { defineConfig } from 'astro/config'

// Sitio estático: no hay rutas dinámicas ni lógica de servidor, así que no hace falta adaptador.
// Tailwind CSS se aplica mediante PostCSS (postcss.config.mjs + src/styles/global.css).
export default defineConfig({
  site: "https://robertcanoe.dev",
})
