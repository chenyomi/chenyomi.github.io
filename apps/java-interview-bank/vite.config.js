import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages project site: https://chenyomi.github.io/java-interview-bank/
  base: process.env.VITE_BASE || '/java-interview-bank/',
  server: {
    host: '127.0.0.1',
    port: 3848,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 3848,
    strictPort: true,
  },
});
