import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  /**
   * IMPORTANTE para Domínio Personalizado:
   * Como agora você usa workacfacilities.com.br, o base deve ser a raiz '/'
   */
  base: '/', 
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})