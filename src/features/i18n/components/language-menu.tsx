import { BR, ES, US } from 'country-flag-icons/react/3x2';
import { useRef } from 'react';
import { Link, useLocation } from 'react-router';
import { enabledLocales, type Locale, locales } from '@/config/locales';
import { Icon } from '@/shared/ui/icon';
import { chooseLocale } from '../model/choose-locale';
import { localizedPath } from '../model/resolve-locale';

const flags = { en: US, 'pt-br': BR, es: ES } satisfies Record<Locale, unknown>;

function Flag({ locale }: Readonly<{ locale: Locale }>) {
  const Drawing = flags[locale];
  return <Drawing aria-hidden="true" className="flag" />;
}

/**
 * Menu with one link per language, each to the same page. The browser popover brings Escape, closing on an outside
 * click and the return of focus. The flag is never alone: the language name is always there too.
 */
export function LanguageMenu({ current, label }: Readonly<{ current: Locale; label: string }>) {
  const { pathname } = useLocation();
  const menu = useRef<HTMLUListElement>(null);

  return (
    <>
      <button
        type="button"
        popoverTarget="language-menu"
        className="soft lang"
        aria-label={`${label}: ${locales[current].name}`}
      >
        <Flag locale={current} />
        <span>{locales[current].name}</span>
        <Icon name="caret" />
      </button>
      <ul ref={menu} id="language-menu" popover="auto" className="menu">
        {enabledLocales.map((locale) => (
          <li key={locale}>
            <Link
              to={localizedPath(pathname, locale)}
              lang={locales[locale].lang}
              hrefLang={locales[locale].lang}
              aria-current={locale === current ? 'true' : undefined}
              onClick={() => {
                chooseLocale(locale);
                menu.current?.hidePopover();
              }}
            >
              <Flag locale={locale} />
              {locales[locale].name}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
