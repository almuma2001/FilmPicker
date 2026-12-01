import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración básica de Vite para que entienda archivos React (.jsx)
export default defineConfig({
  plugins: [react()],
})
