/** Limits of what can be sorted on screen. */
export const LIMITS = { fewest: 2, most: 12, largest: 999_999 } as const;

/** Why a list of numbers was refused. `token` is the piece that is wrong, when there is one. */
export type ParseError = { kind: 'tooFew' | 'tooMany' | 'invalid' | 'tooLarge'; token?: string };

/** The numbers, or the reason they were refused. */
export type Parsed = { values: number[] } | { error: ParseError };

/** Reads a list typed by hand: commas, semicolons or spaces between whole numbers from 0 up to the limit. */
export function parseValues(text: string): Parsed {
  const tokens = text.split(/[\s,;]+/).filter(Boolean);
  for (const token of tokens) {
    if (!/^\d+$/.test(token)) return { error: { kind: 'invalid', token } };
    if (Number(token) > LIMITS.largest) return { error: { kind: 'tooLarge', token } };
  }
  if (tokens.length < LIMITS.fewest) return { error: { kind: 'tooFew' } };
  if (tokens.length > LIMITS.most) return { error: { kind: 'tooMany' } };
  return { values: tokens.map(Number) };
}
