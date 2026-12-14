import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.FIGMA_PUBLIC_URL ? process.env.FIGMA_PUBLIC_URL + '/' : '/',
  server: {
    host: process.env.FIGMA_DEV_SERVER_HOST,
    port: Number(process.env.PORT) || 5173,
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
})
