/** The sand bucket of the first version, redrawn, with its green gradient. */
export function Logo() {
  return (
    <svg
      aria-hidden="true"
      width="44"
      height="44"
      viewBox="0 0 24 24"
      fill="none"
      stroke="url(#sand)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="sand" gradientUnits="userSpaceOnUse" x1="1" y1="12" x2="21" y2="12">
          <stop offset="0" stopColor="#9dffab" />
          <stop offset="1" stopColor="#00b49c" />
        </linearGradient>
      </defs>
      <ellipse cx="12" cy="7" rx="8" ry="2.6" />
      <path d="M8 5.6c1.6-.2 2-2.6 4.2-2.6 1.8 0 2 1.9 4.2 2.4" />
      <path d="M4 7l1.9 12.4c.4 2.4 11.8 2.4 12.2 0L20 7" />
      <path d="M4.6 10.6C.4 16.4 5.4 19.4 14.6 11.6" />
    </svg>
  );
}
