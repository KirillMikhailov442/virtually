import svgReact from '@acusti/vite-plugin-svg-react'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'

const rootEnvDir = fileURLToPath(new URL('../../', import.meta.url))

const envPort = (name: string | undefined, fallback: number): number => Number(name) || fallback

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, rootEnvDir, '')
  const devPort = envPort(process.env.WEB_DEV_PORT ?? env.WEB_DEV_PORT, 5173)
  const previewPort = envPort(process.env.WEB_PREVIEW_PORT ?? env.WEB_PREVIEW_PORT, 4173)

  return {
    base: '/app/',
    plugins: [
      tanstackRouter({
        routesDirectory: './src/app/routes',
      }),
      react(),
      svgReact(),
    ],
    resolve: {
      tsconfigPaths: true,
    },
    server: {
      port: devPort,
    },
    preview: {
      port: previewPort,
    },
  }
})
