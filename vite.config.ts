import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// https://vite.dev/config/
export default defineConfig({
  base: '/countdown/',
  root: 'src/',
  publicDir: '../static/',
  plugins: [svelte()],
  server: {
    host: true,
    port: 3000,
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    sourcemap: true,
  },
});
