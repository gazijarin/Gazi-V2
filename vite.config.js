import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import infoPage from './info/vite-plugin-info.mjs'

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(), infoPage()],
  server: {
    host: true,
    port: 5173
  }
})
