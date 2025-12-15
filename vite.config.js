import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Configuração para GitHub Pages
  // Se o repositório não estiver na raiz, descomente e ajuste o base:
  // base: '/nome-do-repositorio/',
  base: process.env.NODE_ENV === 'production' ? '/' : '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})

