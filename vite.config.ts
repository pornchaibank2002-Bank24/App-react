import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const lucideEsm = fileURLToPath(new URL('./node_modules/lucide-react/dist/esm/lucide-react.js', import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      'lucide-react': lucideEsm,
    },
  },
  build: {
    copyPublicDir: !isSsrBuild,
  },
}))