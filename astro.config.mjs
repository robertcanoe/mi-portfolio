import { defineConfig } from 'astro/config'
import tailwind from "@astrojs/tailwind"

// Sitio estático: no hay rutas dinámicas ni lógica de servidor, así que no hace falta adaptador.
export default defineConfig({
  site: "https://robertcanoe.dev",
  integrations: [tailwind()],
})
