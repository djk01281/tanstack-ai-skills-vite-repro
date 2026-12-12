import { defineConfig } from 'vite'
import { skillsCatalogPlugin } from '@tanstack/ai-skills/node'

export default defineConfig({
  plugins: [skillsCatalogPlugin({ dir: 'skills' })],
  build: {
    lib: { entry: 'src/entry.js', formats: ['es'], fileName: 'out' },
    minify: false,
  },
})
