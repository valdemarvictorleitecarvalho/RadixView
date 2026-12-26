import { index, type RouteConfig, route } from '@react-router/dev/routes';
import { enabledLocales, locales } from '../config/locales';

// The same file serves every language. Each needs its own id because React Router uses the file as the default.
export default enabledLocales.map((locale) =>
  route(locales[locale].segment, 'routes/locale.tsx', { id: `locale-${locale}` }, [
    index('routes/home.tsx', { id: `home-${locale}` }),
  ]),
) satisfies RouteConfig;
