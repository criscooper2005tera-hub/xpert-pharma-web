import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
    // Increase chunk size warning to 600KB
    chunkSizeWarningLimit: 600,
  },
  server: {
    proxy: {
      '/scrape': {
        target: 'https://xpertpharma.com.mx',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/scrape/, '')
      }
    }
  }
})
