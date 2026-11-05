import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Set VITE_BASE=/repo-name/ when deploying to a GitHub Pages project site
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss()],
})
