// vite.config.js
import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        chicken: resolve(__dirname, 'chicken.html'),
        marysgovernance: resolve(__dirname, 'marysgovernance.html'),
        silenceisgolden: resolve(__dirname, 'silenceisgolden.html'),
        bebescave: resolve(__dirname, 'bebescave.html'),
        worksonpaper: resolve(__dirname, 'worksonpaper.html'),
        statementonvandalism: resolve(__dirname, 'vandalism.html'),
        grandguignol: resolve(__dirname, 'grandguignol.html'),
        notFound: resolve(__dirname, '404.html'),
        // nested: resolve(__dirname, 'portfolio/index.html'),
      },
    },
  },
});
