import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/code-snippet/', // Change if your repo name is different
  server: {
    port: 3000, // Optional: change to 3000 if you prefer
  },
})
