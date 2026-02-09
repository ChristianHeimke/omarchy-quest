import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Change 'omarchy-quest' to your actual repo name
  base: '/omarchy-quest/',
})
