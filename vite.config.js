import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Relative base path so Electron can load dist/index.html via file:// when packaged
  base: './',
  server: {
    port: 5173,
    strictPort: true,
  },
});
