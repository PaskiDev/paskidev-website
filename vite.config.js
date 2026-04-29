import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), mdx()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  },
  build: {
    target: 'es2017',
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (!id.includes('node_modules')) return undefined
          // Three.js by itself — biggest win
          if (id.includes('/node_modules/three/')) return 'three'
          // i18n stack
          if (id.includes('i18next')) return 'i18n'
          if (id.includes('lucide-react')) return 'icons'
          // Everything else (react, react-dom, scheduler, react-three, react-router, mdx…)
          // stays in a single vendor chunk to avoid React-internals ordering bugs
          return 'vendor'
        }
      }
    }
  }
})
