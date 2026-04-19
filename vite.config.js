// vite.config.js
// Vite build configuration for LeadSense
// No changes needed here for basic deployment

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Base URL — change if deploying to a subdirectory (e.g. '/leadsense/')
  base: '/',
  build: {
    // Output directory — Vercel/Netlify automatically uses 'dist'
    outDir: 'dist',
  }
})
