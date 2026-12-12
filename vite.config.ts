import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site from /stack-a-face/. Override with
  // BASE_PATH=/ when deploying to a custom domain or another host.
  base: process.env.BASE_PATH ?? '/stack-a-face/',
})
