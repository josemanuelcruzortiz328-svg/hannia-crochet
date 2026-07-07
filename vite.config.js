import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base:
//   - Vercel (sirve en la raíz)           -> '/'
//   - GitHub Pages (sirve en subcarpeta)  -> '/hannia-crochet/'
//   - dev local                           -> '/'
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: process.env.VERCEL ? '/' : command === 'build' ? '/hannia-crochet/' : '/',
  server: { port: 5173, host: true, allowedHosts: true, open: false },
  preview: { port: 4173, host: true, allowedHosts: true },
}))
