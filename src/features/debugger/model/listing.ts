/** Languages the code can be read in. */
export const CODE_LANGUAGES = ['java', 'javascript', 'python'] as const;

export type CodeLanguage = (typeof CODE_LANGUAGES)[number];

export const CODE_LANGUAGE_NAMES: Record<CodeLanguage, string> = {
  java: 'Java',
  javascript: 'JavaScript',
  python: 'Python',
};

/** A line of code and, when a step runs it, the key that the step names it by. */
export type Line = readonly [code: string, key?: string];

/** The same algorithm in each language. Equivalent lines share a key. */
export type Listings = Record<CodeLanguage, readonly Line[]>;

/** Whether a line is running in a step that runs these keys. */
export const isRunning = ([, key]: Line, keys: readonly string[]) => key !== undefined && keys.includes(key);

/** The running line and its two neighbours, to show beside the stage. The line numbers start at one. */
export function around(lines: readonly Line[], keys: readonly string[]) {
  const last = lines.findLastIndex((line) => isRunning(line, keys));
  const start = Math.min(Math.max(last - 1, 0), lines.length - 3);
  const shown = lines.slice(start, start + 3);
  // The indentation that all of them share says nothing here and takes room.
  const indent = Math.min(...shown.map(([code]) => code.length - code.trimStart().length));
  return shown.map((line, offset) => ({
    number: start + offset + 1,
    code: line[0].slice(indent),
    running: start + offset === last,
  }));
}
