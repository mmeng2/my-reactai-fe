import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ command, mode }) => {
  const envs = loadEnv(mode, process.cwd(), 'DEV');
  const { DEV_TARGET } = envs;

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      host: 'localhost',
      port: 9000,
      proxy: {
        '/api/v1/': {
          target: DEV_TARGET,
          secure: false,
          changeOrigin: true, // 是否跨域
        },
      },
    },
  };
});
