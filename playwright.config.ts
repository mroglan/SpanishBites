import {defineConfig} from '@playwright/test'

export default defineConfig({
    testDir: './e2e',
    use: {baseURL: 'http://127.0.0.1:3000', browserName: 'chromium'},
    projects: [
        {name: 'desktop', use: {viewport: {width: 1440, height: 900}}},
        {name: 'mobile', use: {viewport: {width: 390, height: 844}}},
    ],
})
