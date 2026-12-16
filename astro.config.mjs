import { defineConfig } from 'astro/config'

// Sitio estático: no hay rutas dinámicas ni lógica de servidor, así que no hace falta adaptador.
// Tailwind CSS se aplica mediante PostCSS (postcss.config.mjs + src/styles/global.css).
export default defineConfig({
  site: "https://robertcanoe.dev",
  security: {
    // Content Security Policy en un <meta> por página. Astro añade `script-src` y `style-src`
    // con los hashes de sus scripts y estilos; aquí se completa el resto de directivas.
    // (`frame-ancestors` no funciona en <meta>: se cubre con X-Frame-Options en vercel.json.)
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self'",
        "font-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
    },
  },
})
