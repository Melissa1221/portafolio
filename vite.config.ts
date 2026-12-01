import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Varias páginas: la principal y la sección de recursos (cada una con su index.html).
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        recursos: resolve(import.meta.dirname, 'recursos/index.html'),
        marcaPersonal: resolve(import.meta.dirname, 'recursos/marca-personal/index.html'),
      },
    },
  },
})
