import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [react()],
  build: {
    assetsDir: 'app',
    rollupOptions: {
      input: 'dev.html',
    },
  },
})
