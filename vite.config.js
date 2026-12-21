import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/sigma-calendar-heatmap-plugin/',
  server: {
    port: 3002,
    // Loopback only. Never bind the dev server to 0.0.0.0 / `host: true` (CVE-2026-140097).
    host: 'localhost',
    cors: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
})
