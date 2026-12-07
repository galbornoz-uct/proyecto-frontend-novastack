import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: '../aplicacion',
    emptyOutDir: true,
    rolldownOptions: {
      input: {
        principal: fileURLToPath(new URL('./index.html', import.meta.url)),
        mapa: fileURLToPath(new URL('./mapa.html', import.meta.url)),
        clima: fileURLToPath(new URL('./clima.html', import.meta.url)),
      },
    },
  },
})
