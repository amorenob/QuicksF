import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './': rutas relativas, así la web funciona en la raíz de un dominio o en una subcarpeta.
export default defineConfig({
  base: './',
  plugins: [react()],
})
