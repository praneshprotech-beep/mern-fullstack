import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, ['BACKEND_URL', 'backend_url', 'VITE_API_URL'])
  const backendUrl = env.BACKEND_URL || env.backend_url || env.VITE_API_URL || ''

  return {
    plugins: [react(), tailwindcss()],
    define: {
      'import.meta.env.BACKEND_URL': JSON.stringify(backendUrl),
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
  }
})
