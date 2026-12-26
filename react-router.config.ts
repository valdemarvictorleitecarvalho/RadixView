import type { Config } from '@react-router/dev/config';

export default {
  appDirectory: 'src/app',
  // Every page is a static file, so the host needs no server.
  ssr: false,
  prerender: ['/'],
} satisfies Config;
