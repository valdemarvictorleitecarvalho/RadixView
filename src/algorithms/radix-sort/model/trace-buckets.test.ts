import { describe, expect, it } from 'vitest';
import type { Step } from '@/features/visualizer';
import { traceBuckets } from './trace-buckets';

/** The array as a step shows it, when every value is in it. */
const arrayOf = (values: number[], step: Step) =>
  values
    .map((value, id) => ({ value, place: step.places[id] }))
    .sort((a, b) => (a.place as { index: number }).index - (b.place as { index: number }).index)
    .map(({ value }) => value);

describe('traceBuckets', () => {
  const values = [170, 45, 75, 90, 802, 24, 2, 66];
  const { steps, passes } = traceBuckets(values);

  it('ends sorted after one pass per digit', () => {
    expect(passes).toBe(3);
    expect(arrayOf(values, steps.at(-1) as Step)).toEqual([2, 24, 45, 66, 75, 90, 170, 802]);
  });

  it('moves one value at a time', () => {
    for (const [index, step] of steps.entries()) {
      const before = steps[index - 1];
      if (!before) continue;
      const moved = step.places.filter(
        (place, id) => JSON.stringify(place) !== JSON.stringify(before.places[id]),
      );
      expect(moved.length).toBeLessThanOrEqual(1);
    }
  });

  it('keeps the order of values that share a digit', () => {
    const tied = traceBuckets([21, 11, 1]).steps.filter((step) => step.kind === 'collect' && step.pass === 0);
    expect(tied.map((step) => step.hot)).toEqual([0, 1, 2]);
  });

  it('makes no pass for zeros, and one for small equal numbers', () => {
    expect(traceBuckets([0, 0]).passes).toBe(0);
    expect(traceBuckets([0, 0]).steps.map((step) => step.kind)).toEqual(['done']);
    expect(traceBuckets([5, 5, 5]).passes).toBe(1);
  });
});
