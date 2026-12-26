import { describe, expect, it } from 'vitest';
import type { Step } from '@/features/visualizer';
import { traceBuckets } from './trace-buckets';
import { traceCounting } from './trace-counting';

/** The values in the order the array shows them. */
const arrayOf = (values: number[], step: Step) =>
  values
    .map((value, id) => ({ value, id, index: (step.places[id] as { index: number }).index }))
    .sort((a, b) => a.index - b.index)
    .map(({ id }) => id);

describe('traceCounting', () => {
  const values = [33, 12, 33, 21, 12, 3];

  it('ends exactly as the buckets do, ties in the same order', () => {
    const last = (trace: ReturnType<typeof traceCounting>) => arrayOf(values, trace.steps.at(-1) as Step);
    expect(last(traceCounting(values))).toEqual(last(traceBuckets(values)));
    expect(last(traceCounting(values))).toEqual([5, 1, 4, 3, 0, 2]);
  });

  it('adds the counters up to the number of values', () => {
    const sums = traceCounting(values).steps.filter((step) => step.kind === 'sum' && step.pass === 0);
    expect(sums.at(-1)?.counts?.[9]).toBe(values.length);
  });

  it('has nothing to do for zeros', () => {
    expect(traceCounting([0, 0]).steps.map((step) => step.kind)).toEqual(['done']);
  });
});
