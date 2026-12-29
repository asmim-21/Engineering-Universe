import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages can't send response headers, so the policy ships as a <meta> tag.
// Everything is self-hosted, so nothing beyond 'self' is needed.
const CSP = [
  "default-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'"
].join('; ')

// Build only: Vite's dev server relies on inline scripts and styles.
const cspMeta = {
  name: 'csp-meta',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' }
  ]
}

export default defineConfig({
  base: '/Engineering-Universe/',
  plugins: [react(), cspMeta],
  build: {
    outDir: 'dist',
    // Never inline assets as data: URLs, which the CSP would block.
    assetsInlineLimit: 0,
    rolldownOptions: {
      // 404.html is a second page: GitHub Pages serves it for unknown URL paths.
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        notFound: resolve(import.meta.dirname, '404.html')
      },
      output: {
        // Split React and each universe's topics into their own cacheable files.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            ...['software', 'computer', 'programming'].map((id) => ({
              name: id,
              test: new RegExp(`data[\\\\/]topics[\\\\/]${id}[\\\\/]`)
            }))
          ]
        }
      }
    }
  }
})
