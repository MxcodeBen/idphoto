import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// For local dev: base defaults to '/'
// For GitHub Pages build: set BASE_PATH=/idphoto/ in the build command
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  plugins: [react()],
  base,
  server: {
    port: 3000,
    open: true,
  },
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
