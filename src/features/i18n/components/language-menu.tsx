import { BR, ES, US } from 'country-flag-icons/react/3x2';
import { Link, useLocation } from 'react-router';
import { enabledLocales, type Locale, locales } from '@/config/locales';
import { Dropdown } from '@/shared/ui/dropdown';
import { chooseLocale } from '../model/choose-locale';
import { localizedPath } from '../model/resolve-locale';

const flags = { en: US, 'pt-br': BR, es: ES } satisfies Record<Locale, unknown>;

function Flag({ locale }: Readonly<{ locale: Locale }>) {
  const Drawing = flags[locale];
  return <Drawing aria-hidden="true" className="flag" />;
}

/** Menu with one link per language, each to the same page. The flag is never alone: the name is always there too. */
export function LanguageMenu({ current, label }: Readonly<{ current: Locale; label: string }>) {
  const { pathname } = useLocation();

  return (
    <Dropdown
      className="lang"
      align="end"
      label={`${label}: ${locales[current].name}`}
      items={enabledLocales.map((locale) => ({
        key: locale,
        current: locale === current,
        render: ({ onClick, ...props }) => (
          <Link
            {...props}
            to={localizedPath(pathname, locale)}
            lang={locales[locale].lang}
            hrefLang={locales[locale].lang}
            onClick={() => {
              chooseLocale(locale);
              onClick();
            }}
          >
            <Flag locale={locale} />
            {locales[locale].name}
          </Link>
        ),
      }))}
    >
      <Flag locale={current} />
      <span>{locales[current].name}</span>
    </Dropdown>
  );
}
