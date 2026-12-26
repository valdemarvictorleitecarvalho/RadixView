const strokes = {
  caret: 'M6 9l6 6 6-6',
  moon: 'M20 14.5A8.5 8.5 0 019.5 4 8.5 8.5 0 1020 14.5z',
  sun: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  dice: 'M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zM8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01',
  external: 'M7 17L17 7M9 7h8v8',
};

const fills = {
  previous: 'M6 5h2.4v14H6zM19 5.8v12.4a1 1 0 01-1.6.8l-8-6.2a1 1 0 010-1.6l8-6.2a1 1 0 011.6.8z',
  play: 'M8 5.5v13a1 1 0 001.5.9l10.3-6.5a1 1 0 000-1.8L9.500 4.600A1 1 0 008 5.500z',
  pause: 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z',
  next: 'M15.6 5H18v14h-2.4zM5 5.8v12.4a1 1 0 001.6.8l8-6.2a1 1 0 000-1.6l-8-6.2a1 1 0 00-1.6.8z',
  github:
    'M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.4 9.4 0 015 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.8V21c0 .3.2.6.7.5A10 10 0 0012 2z',
  linkedin:
    'M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zm1 7v8h2.6v-8zm1.3-4a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM11 10v8h2.6v-4.2c0-1.1.5-1.8 1.5-1.8s1.3.7 1.3 1.8V18H19v-4.8c0-2.2-1.2-3.4-3-3.4-1.2 0-2 .6-2.4 1.3V10z',
};

/** Names of the icons of the site. */
export type IconName = keyof typeof strokes | keyof typeof fills;

/** A decorative icon. Whoever uses it names the control around it. */
export function Icon({ name }: Readonly<{ name: IconName }>) {
  const stroked = name in strokes;
  return (
    <svg
      aria-hidden="true"
      className="icon"
      viewBox="0 0 24 24"
      fill={stroked ? 'none' : 'currentColor'}
      stroke={stroked ? 'currentColor' : 'none'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={{ ...strokes, ...fills }[name]} />
    </svg>
  );
}
