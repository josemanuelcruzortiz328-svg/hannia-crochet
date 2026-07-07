import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base: en build apunta a la subruta de GitHub Pages; en dev queda en '/'.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/hannia-crochet/' : '/',
  server: { port: 5173, host: true, allowedHosts: true, open: false },
  preview: { port: 4173, host: true, allowedHosts: true },
}))
