import { useSyncExternalStore } from 'react';
import { Icon } from '@/shared/ui/icon';
import { chooseTheme, currentTheme, subscribeToTheme } from '../model/theme';

/** Switches between the light and the dark theme. */
export function ThemeToggle({ label }: Readonly<{ label: string }>) {
  const theme = useSyncExternalStore(subscribeToTheme, currentTheme, () => 'light' as const);

  return (
    <button
      type="button"
      className="soft only"
      aria-label={label}
      aria-pressed={theme === 'dark'}
      onClick={() => chooseTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
    </button>
  );
}
