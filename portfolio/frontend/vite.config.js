import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    watch: {
      ignored: ['**/public/assets/**', '**/*.png', '**/*.jpg', '**/*.jpeg', '**/*.webp']
    }
  },
  build: {
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          animations: ['framer-motion', 'gsap', '@studio-freight/lenis'],
          icons: ['react-icons']
        }
      }
    }
  }
});
