import { describe, expect, it } from 'vitest';
import { byLine, sameMoment } from './by-line';
import type { Trace } from './types';

const trace: Trace = {
  passes: 1,
  steps: [
    { kind: 'a', pass: 0, exp: 1, lines: ['pass'], places: [{ zone: 'array', index: 0 }] },
    {
      kind: 'push',
      pass: 0,
      exp: 1,
      lines: ['digit', 'push'],
      places: [{ zone: 'bucket', bucket: 3, index: 0 }],
    },
  ],
};

describe('byLine', () => {
  it('moves a number only on the line that moves it', () => {
    const fine = byLine(trace).steps;
    expect(fine.map((step) => step.lines)).toEqual([['pass'], ['digit'], ['push']]);
    expect(fine.map((step) => step.places[0]?.zone)).toEqual(['array', 'array', 'bucket']);
  });
});

describe('sameMoment', () => {
  it('keeps the moment in both directions', () => {
    expect(sameMoment(trace, 1, true)).toBe(2);
    expect(sameMoment(trace, 1, false)).toBe(1);
    expect(sameMoment(trace, 2, false)).toBe(1);
    expect(sameMoment(trace, 0, true)).toBe(0);
  });
});
