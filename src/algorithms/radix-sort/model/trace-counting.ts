import type { Place, Step, Trace } from '@/features/visualizer';
import { digitAt, passCount } from './digits';

/**
 * Radix sort with counting sort on each pass: count the digits, add the counters up, place each value from the end of
 * the array so ties keep their order, and copy the output back.
 */
export function traceCounting(values: readonly number[]): Trace {
  const steps: Step[] = [];
  const places: Place[] = values.map((_, index) => ({ zone: 'array', index }));
  let counts: number[] = new Array(10).fill(0);
  const snap = (step: Omit<Step, 'places' | 'counts'>) =>
    steps.push({ ...step, places: [...places], counts: [...counts] });
  const passes = passCount(values);
  let order = values.map((_, id) => id);

  for (let pass = 0, exp = 1; pass < passes; pass++, exp *= 10) {
    counts = new Array(10).fill(0);
    snap({ kind: 'pass', pass, exp, lines: ['pass', 'init'] });
    const digits = values.map((value) => digitAt(value, exp));
    for (const id of order) {
      const digit = digits[id] as number;
      counts[digit] = (counts[digit] as number) + 1;
      snap({ kind: 'count', pass, exp, lines: ['count'], hot: id, digit });
    }
    for (let digit = 1; digit < 10; digit++) {
      counts[digit] = (counts[digit] as number) + (counts[digit - 1] as number);
      snap({ kind: 'sum', pass, exp, lines: ['sum'], digit });
    }
    const output: number[] = [];
    for (const id of order.toReversed()) {
      const digit = digits[id] as number;
      const index = (counts[digit] as number) - 1;
      counts[digit] = index;
      output[index] = id;
      places[id] = { zone: 'output', index };
      snap({ kind: 'place', pass, exp, lines: ['decrement', 'place'], hot: id, digit });
    }
    order = output;
    for (const [index, id] of order.entries()) places[id] = { zone: 'array', index };
    snap({ kind: 'copy', pass, exp, lines: ['copy'] });
  }
  snap({ kind: 'done', pass: Math.max(passes - 1, 0), exp: 0, lines: ['done'] });
  return { steps, passes };
}
