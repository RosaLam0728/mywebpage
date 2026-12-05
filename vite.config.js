import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative asset paths so the built site works on GitHub Pages
// (served from /mywebpage/) as well as locally via vite preview.
export default defineConfig({
  plugins: [react()],
  base: './',
});
