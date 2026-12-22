import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Engineering-Universe/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    // 404.html is a second page: GitHub Pages serves it for unknown URL paths.
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        notFound: resolve(import.meta.dirname, '404.html')
      }
    }
  }
})