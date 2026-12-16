# Entorno de desarrollo del portfolio (Astro dev server).
# Astro 7 exige Node >= 22.23.4.
FROM node:22-slim

# La versión de pnpm sale del campo "packageManager" de package.json (Corepack).
RUN corepack enable

WORKDIR /app

# Primero solo los ficheros de dependencias, para aprovechar la caché de capas.
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

EXPOSE 4321

# --host: escucha en todas las interfaces para que el puerto publicado sea accesible desde fuera del contenedor.
CMD ["pnpm", "dev", "--host"]
