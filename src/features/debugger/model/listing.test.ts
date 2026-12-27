import { describe, expect, it } from 'vitest';
import { around, type Line } from './listing';

const lines: Line[] = [['a'], ['b', 'x'], ['c'], ['d', 'y']];

describe('around', () => {
  it('shows the last running line between its neighbours', () => {
    expect(around(lines, ['x'])).toEqual([
      { number: 1, code: 'a', running: false },
      { number: 2, code: 'b', running: true },
      { number: 3, code: 'c', running: false },
    ]);
  });

  it('stays inside the listing at both ends', () => {
    expect(around(lines, ['y']).map((line) => line.number)).toEqual([2, 3, 4]);
    expect(around(lines, []).map((line) => line.number)).toEqual([1, 2, 3]);
  });
});

it('drops the indentation that the three lines share', () => {
  const nested: Line[] = [['    for'], ['      digit', 'x'], ['    }']];
  expect(around(nested, ['x']).map((line) => line.code)).toEqual(['for', '  digit', '}']);
});
