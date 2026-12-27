import { Outlet, useLocation } from 'react-router';
import { messagesFor } from '@/config/text';
import { localeFromPath } from '@/features/i18n';
import { SiteFooter } from '../site-footer';
import { SiteHeader } from '../site-header';

/** Header and footer around every page of one language. */
export default function LocaleFrame() {
  const locale = localeFromPath(useLocation().pathname);
  const text = messagesFor(locale);
  return (
    <div className="wrap">
      <SiteHeader locale={locale} text={text.header} />
      <Outlet />
      <SiteFooter text={text.footer} />
    </div>
  );
}
