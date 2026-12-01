import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Varias páginas, cada una con su index.html: la web de marca (inicio y marcas), el portafolio profesional y los recursos.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        portafolio: resolve(import.meta.dirname, 'portafolio/index.html'),
        marcas: resolve(import.meta.dirname, 'marcas/index.html'),
        recursos: resolve(import.meta.dirname, 'recursos/index.html'),
        marcaPersonal: resolve(import.meta.dirname, 'recursos/marca-personal/index.html'),
      },
    },
  },
})
