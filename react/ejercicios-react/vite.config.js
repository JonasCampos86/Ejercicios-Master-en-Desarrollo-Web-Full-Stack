import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Usa rutas relativas en los enlaces generados en html
  server: {host: true, // Permite acceder desde cualquier dispositivo de tu red (responsive en móvil/tablet)
    watch: {
      usePolling: true, // Recomendado para WSL: detecta cambios en archivos
    },
  }
})
