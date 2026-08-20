// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  output: 'static', // Pre-renderizar páginas estáticas
  prefetch: true, // Habilitar prefetching
  build: {
  }
});
