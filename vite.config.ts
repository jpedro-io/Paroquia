import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  root: 'src',
  base: './',
  build: {
    outDir: '../dist',
    sourcemap: true,
    rollupOptions: {
      input: {
        main: join(__dirname, 'src/index.html'),
      },
    },
  },
  plugins: [tsconfigPaths()],
  resolve: {
    alias: {
      '@': join(__dirname, 'src'),
    },
  },
  server: {
    port: 3000,
  },
});