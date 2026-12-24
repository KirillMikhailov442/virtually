import { fileURLToPath } from 'node:url';

import svgReact from '@acusti/vite-plugin-svg-react';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

const rootEnvDir = fileURLToPath(new URL('../../', import.meta.url));

const envPort = (name: string | undefined, fallback: number): number => Number(name) || fallback;

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, rootEnvDir, '');
  const devPort = envPort(process.env.WEB_DEV_PORT ?? env.WEB_DEV_PORT, 5173);
  const previewPort = envPort(process.env.WEB_PREVIEW_PORT ?? env.WEB_PREVIEW_PORT, 4173);
  const apiProxyTarget = process.env.API_PROXY_TARGET ?? env.API_PROXY_TARGET ?? 'http://localhost:8000';

  return {
    base: '/app/',
    plugins: [react(), svgReact()],
    css: {
      preprocessorOptions: {
        scss: {
          loadPaths: [fileURLToPath(new URL('./src', import.meta.url))],
          additionalData: '@use "app/styles/breakpoints" as *;',
        },
      },
    },
    resolve: {
      tsconfigPaths: true,
    },
    server: {
      port: devPort,
      proxy: {
        '/api': {
          target: apiProxyTarget,
          changeOrigin: true,
        },
      },
    },
    preview: {
      port: previewPort,
    },
  };
});
