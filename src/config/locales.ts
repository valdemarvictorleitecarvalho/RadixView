/** Every language of the site. `segment` is the first part of its address, and English has none. */
export const locales = {
  en: { segment: '', lang: 'en', name: 'English' },
  'pt-br': { segment: 'pt-br', lang: 'pt-BR', name: 'Português' },
  es: { segment: 'es', lang: 'es', name: 'Español' },
} as const;

/** Taken from the list above, so a language that is not described does not compile. */
export type Locale = keyof typeof locales;

/** Languages that get pages. */
export const enabledLocales: readonly Locale[] = ['en', 'pt-br', 'es'];

/** Used when nothing says which language the visitor reads. */
export const defaultLocale: Locale = 'en';

/** Address of the home in a language. It always ends with a slash. */
export const homeAddress = (locale: Locale) => `/${locales[locale].segment}/`.replace('//', '/');
