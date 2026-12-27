import type { ReactNode } from 'react';
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from 'react-router';
import { enabledLocales, locales } from '@/config/locales';
import { localeFromPath, localeScript } from '@/features/i18n';
import { themeColors, themeScript } from '@/features/theme';
import './app.css';

/** Files that the browser should know about before it reads the page. */
export const links = () => [{ rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }];

const headScript = `${localeScript(enabledLocales)};${themeScript}`;

/** The HTML document shared by every page, prerendered at build time. */
export function Layout({ children }: Readonly<{ children: ReactNode }>) {
  const { lang } = locales[localeFromPath(useLocation().pathname)];
  return (
    // The head script sets data-theme before React runs, so the attribute differs from the HTML on purpose.
    <html lang={lang} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content={themeColors.light} suppressHydrationWarning />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: our own constants, and they must run before the first paint */}
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

/** Adds nothing around the page: each route draws its own frame. */
export default function App() {
  return <Outlet />;
}
