// vite.config.js
import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        chicken: resolve(__dirname, 'chicken.html'),
        silenceisgolden: resolve(__dirname, 'marysgovernance.html'),
        // nested: resolve(__dirname, 'portfolio/index.html'),
      },
    },
  },
})