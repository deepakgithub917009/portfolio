import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('three')) {
            return 'three';
          }
          if (id.includes('framer-motion')) {
            return 'animations';
          }
        }
      }
    },
    chunkSizeWarningLimit: 1000,
    minify: 'terser',
    terserOptions: { compress: { drop_console: true } },
  },
  server: { hmr: { host: 'localhost' } }
})
