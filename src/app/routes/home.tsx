import { useLocation } from 'react-router';
import { messagesFor } from '@/config/text';
import { localeFromPath } from '@/features/i18n';

/** Title and description of the home, in its language. */
export function meta({ location }: { location: { pathname: string } }) {
  const { title, description } = messagesFor(localeFromPath(location.pathname)).meta;
  return [{ title }, { name: 'description', content: description }];
}

/** The home page: the radix sort. */
export default function Home() {
  const text = messagesFor(localeFromPath(useLocation().pathname));
  return (
    <main>
      <h1>{text.meta.title}</h1>
    </main>
  );
}
