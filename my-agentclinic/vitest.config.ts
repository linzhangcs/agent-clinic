import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    exclude: [...configDefaults.exclude, 'e2e/**', 'visual-history/**'],
    globals: true,
    setupFiles: ['./test/setup.ts'],
  },
})
