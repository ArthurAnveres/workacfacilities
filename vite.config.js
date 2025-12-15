import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  /**
   * IMPORTANTE para GitHub Pages:
   * Seu site está em: https://arthuranveres.github.io/workacfacilities/
   * Então o base PRECISA ser exatamente '/workacfacilities/'.
   */
  base: '/workacfacilities/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})

