import { useLocation } from 'react-router';
import { RadixPage } from '@/algorithms/radix-sort';
import { messagesFor } from '@/config/text';
import { localeFromPath } from '@/features/i18n';

/** Title and description of the home, in its language. */
export function meta({ location }: { location: { pathname: string } }) {
  const { title, description } = messagesFor(localeFromPath(location.pathname)).meta;
  return [{ title }, { name: 'description', content: description }];
}

/** The home page: the radix sort. */
export default function Home() {
  const locale = localeFromPath(useLocation().pathname);
  return <RadixPage key={locale} locale={locale} />;
}
