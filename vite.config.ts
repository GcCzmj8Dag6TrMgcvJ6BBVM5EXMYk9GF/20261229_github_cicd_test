import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  base: "/20261229_github_cicd_test/",
  plugins: [react()],
  test: { 
    environment: "jsdom",
    globals: true,
  },
})
