import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/**
 * Configuración de Vite: servidor de desarrollo y compilación de la web
 * estática en `dist/`. `base: './'` deja rutas relativas para que funcione
 * en cualquier alojamiento (también en una subcarpeta).
 */
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2022',
    // Three.js pesa más de los 500 KB del aviso por defecto; el presupuesto
    // real (320 KB con gzip) está en docs/OBJETIVOS.md.
    chunkSizeWarningLimit: 1200,
  },
  preview: { port: 4173 },
});
