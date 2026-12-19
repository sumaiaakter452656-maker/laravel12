import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { fileURLToPath } from 'node:url';

const r = p => fileURLToPath(new URL(p, import.meta.url));

// Standalone preview of the ShopSphere frontend (no Laravel needed).
// `npm run dev` → http://localhost:5173   `npm run build:single` → one self-contained HTML file.
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  resolve: {
    alias: {
      '@inertiajs/react': r('./src/inertia-shim.jsx'),
      '@': r('../resources/js'),
      // Make sure files outside /preview resolve React from here.
      react: r('./node_modules/react'),
      'react-dom': r('./node_modules/react-dom'),
    },
  },
  server: { fs: { allow: ['..'] } },
  build: { outDir: 'dist', chunkSizeWarningLimit: 2000 },
}));
