import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { CODE_LANGUAGES, type CodeLanguage, type Listings } from '@/features/debugger';
import { traceBuckets } from '../model/trace-buckets';
import { traceCounting } from '../model/trace-counting';
import { bucketListings } from './buckets';
import { countingListings } from './counting';

const folder = mkdtempSync(join(tmpdir(), 'listings-'));
afterAll(() => rmSync(folder, { recursive: true, force: true }));

const CASES = [
  [170, 45, 75, 90, 802, 24, 2, 66],
  [0, 0],
  [5, 5, 5],
  [999999, 0, 100000, 99999],
];

/** A program around a listing that prints each case sorted, one per line. */
const programs: Record<CodeLanguage, { file: string; command: string; wrap: (code: string) => string }> = {
  javascript: {
    file: 'main.mjs',
    command: process.execPath,
    wrap: (code) => `${code}\nfor (const a of ${JSON.stringify(CASES)}) console.log(radixSort(a).join(' '));`,
  },
  python: {
    file: 'main.py',
    command: 'python3',
    wrap: (code) => `${code}\nfor a in ${JSON.stringify(CASES)}:\n    print(*radix_sort(a))`,
  },
  java: {
    file: 'Main.java',
    command: 'java',
    wrap: (code) => `import java.util.*;
public class Main {
${code}
  public static void main(String[] args) {
    for (int[] a : new int[][] {${CASES.map((a) => `{${a}}`)}}) {
      StringJoiner line = new StringJoiner(" ");
      for (int n : radixSort(a)) line.add(String.valueOf(n));
      System.out.println(line);
    }
  }
}`,
  },
};

const sorted = CASES.map((a) => [...a].sort((x, y) => x - y).join(' ')).join('\n');

function check(listings: Listings, language: CodeLanguage) {
  const { file, command, wrap } = programs[language];
  const path = join(folder, file);
  writeFileSync(path, wrap(listings[language].map(([code]) => code).join('\n')));
  expect(execFileSync(command, [path], { encoding: 'utf8' }).trim()).toBe(sorted);
}

describe.each(CODE_LANGUAGES)('the %s listing', (language) => {
  it('sorts with buckets', { timeout: 30_000 }, () => check(bucketListings, language));

  it('sorts with counting', { timeout: 30_000 }, () => check(countingListings, language));

  it.each([
    ['buckets', bucketListings, traceBuckets],
    ['counting', countingListings, traceCounting],
  ] as const)('has a line for every key that a %s step runs', (_, listings, trace) => {
    const keys = listings[language].map(([, key]) => key);
    for (const step of trace([21, 3]).steps) for (const line of step.lines) expect(keys).toContain(line);
  });
});
