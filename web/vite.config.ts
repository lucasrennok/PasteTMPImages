import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Porta 3000 para manter os links gerados pelo app (http://localhost:3000/paste/<id>)
export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  preview: { port: 3000 },
});
