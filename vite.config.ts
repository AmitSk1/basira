import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// קובץ HTML יחיד: נפתח בלחיצה כפולה, בלי שרת ובלי התקנה
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  test: { include: ['tests/unit/**/*.test.ts'] },
})
