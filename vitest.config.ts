import { defineConfig } from 'vitest/config'; // or 'vite'

export default defineConfig({
  test: {
    globals: true, // 👈 Enable global testing APIs
    environment: 'jsdom',
  },
});
