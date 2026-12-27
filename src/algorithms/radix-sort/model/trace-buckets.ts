import type { Place, Step, Trace } from '@/features/visualizer';
import { digitAt, passCount } from './digits';

/** Radix sort with ten buckets: each value goes to the bucket of its digit, then they come back from 0 to 9. */
export function traceBuckets(values: readonly number[]): Trace {
  const steps: Step[] = [];
  const places: Place[] = values.map((_, index) => ({ zone: 'array', index }));
  const snap = (step: Omit<Step, 'places'>) => steps.push({ ...step, places: [...places] });
  const passes = passCount(values);
  let order = values.map((_, id) => id);

  for (let pass = 0, exp = 1; pass < passes; pass++, exp *= 10) {
    snap({ kind: 'pass', pass, exp, lines: ['pass', 'buckets'] });
    const buckets: number[][] = Array.from({ length: 10 }, () => []);
    for (const id of order) {
      const digit = digitAt(values[id] as number, exp);
      const bucket = buckets[digit] as number[];
      places[id] = { zone: 'bucket', bucket: digit, index: bucket.length };
      bucket.push(id);
      snap({ kind: 'push', pass, exp, lines: ['digit', 'push'], hot: id, digit });
    }
    order = [];
    for (const [digit, bucket] of buckets.entries()) {
      for (const id of bucket) {
        places[id] = { zone: 'array', index: order.length };
        order.push(id);
        snap({ kind: 'collect', pass, exp, lines: ['collect'], hot: id, digit });
      }
    }
  }
  snap({ kind: 'done', pass: Math.max(passes - 1, 0), exp: 0, lines: ['done'] });
  return { steps, passes };
}
