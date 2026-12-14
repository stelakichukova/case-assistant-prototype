import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the built site work from any GitHub Pages address,
// for example https://<user>.github.io/case-assistant-prototype/
export default defineConfig({
  plugins: [react()],
  base: './',
});
