import {defineConfig} from 'vitest/config'
import {fileURLToPath} from 'node:url'
export default defineConfig({
    resolve: {alias: {'content-collections': fileURLToPath(new URL('./.content-collections/generated/index.js', import.meta.url))}},
    test: {environment: 'jsdom', globals: true, setupFiles: ['./src/__tests__/setup.ts'], include: ['src/**/*.test.{ts,tsx}']},
})
