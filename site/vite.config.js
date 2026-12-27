import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  publicDir: '../assets',
  plugins: [react(), {
    name: 'portfolio-favicon',
    transformIndexHtml(html, { server }) {
      return server ? html.replace('./assets/logo.png', './logo.png') : html
    },
  }],
  build: { copyPublicDir: false },
})
