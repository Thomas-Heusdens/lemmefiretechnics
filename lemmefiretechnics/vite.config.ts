import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  ssr: {
    // CommonJS package with no ESM named exports: bundle it into the prerender build
    // (vite build --ssr) instead of importing it from node_modules at runtime.
    noExternal: ['react-helmet-async'],
  },
});
