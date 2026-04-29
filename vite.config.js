import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import compression from 'vite-plugin-compression'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    compression({ algorithm: 'gzip', ext: '.gz', threshold: 1024 }),
    compression({ algorithm: 'brotliCompress', ext: '.br', threshold: 1024 })
  ],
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
          // Three / R3F / drei → grouped with the dynamic SolarSystem chunk (lazy)
          if (id.includes('/node_modules/three/') || id.includes('@react-three')) return 'three'
          if (id.includes('i18next')) return 'i18n'
          if (id.includes('lucide-react')) return 'icons'
          // react, react-dom, react-router → vendor (avoid splitting React internals)
          return 'vendor'
        }
      }
    }
  }
})
