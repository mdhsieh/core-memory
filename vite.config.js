import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  optimizeDeps: {
    include: ['3d-force-graph']
  }
})
