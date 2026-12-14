import { defineConfig } from 'vite';

export default defineConfig({
  root: 'pages',
  base: './',
  publicDir: false,
  build: {
    outDir: '../dist-pages',
    emptyOutDir: true,
  },
});
