import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [reactRouter()],
  resolve: { tsconfigPaths: true },
  // Never inline a file as `data:`: the security policy of the host only allows files of the site itself.
  build: { assetsInlineLimit: 0 },
});
