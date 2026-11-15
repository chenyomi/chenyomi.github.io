import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages project site: https://chenyomi.github.io/frontend-interview-bank/
  base: process.env.VITE_BASE || '/frontend-interview-bank/',
  server: {
    host: '127.0.0.1',
    port: 3847,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 3847,
    strictPort: true,
  },
});
