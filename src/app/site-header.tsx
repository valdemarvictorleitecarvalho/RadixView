import { Link } from 'react-router';
import { homeAddress, type Locale } from '@/config/locales';
import type { Messages } from '@/config/text';
import { LanguageMenu } from '@/features/i18n';
import { ThemeToggle } from '@/features/theme';
import { Logo } from '@/shared/ui/logo';

/** Brand, language and theme. */
export function SiteHeader({ locale, text }: Readonly<{ locale: Locale; text: Messages['header'] }>) {
  return (
    <header className="bar">
      <Link className="brand" to={homeAddress(locale)} aria-label={text.home}>
        <Logo />
        <span>RadixView</span>
      </Link>
      <div className="tools">
        <LanguageMenu current={locale} label={text.language} />
        <ThemeToggle label={text.theme} />
      </div>
    </header>
  );
}
