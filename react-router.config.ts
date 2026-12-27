import type { Config } from '@react-router/dev/config';
import { enabledLocales, homeAddress } from './src/config/locales';

export default {
  appDirectory: 'src/app',
  // Every page is a static file, so the host needs no server.
  ssr: false,
  // With the final slash, because that is the address the language menu links to.
  prerender: enabledLocales.map(homeAddress),
} satisfies Config;
