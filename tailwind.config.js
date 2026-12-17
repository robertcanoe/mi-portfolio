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
