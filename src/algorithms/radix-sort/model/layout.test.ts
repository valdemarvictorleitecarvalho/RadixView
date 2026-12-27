import { describe, expect, it } from 'vitest';
import { layoutFor } from './layout';

describe('layoutFor', () => {
  it.each([288, 358, 720, 1200])('keeps twelve numbers of six digits inside %i pixels', (width) => {
    for (const mode of ['buckets', 'counting'] as const) {
      const layout = layoutFor({ width, count: 12, digits: 6, deepest: 12, mode });
      const places = Array.from({ length: 12 }, (_, index) => [
        { zone: 'array', index } as const,
        { zone: 'output', index } as const,
        // Only the bucket mode puts values inside a bucket.
        ...(mode === 'buckets' ? [{ zone: 'bucket', bucket: index % 10, index: 11 } as const] : []),
      ]).flat();
      for (const place of places) {
        const { x, y } = layout.position(place);
        expect(x).toBeGreaterThanOrEqual(0);
        expect(x + layout.chip.width).toBeLessThanOrEqual(width);
        expect(y).toBeGreaterThanOrEqual(0);
      }
      expect(layout.chip.font * 0.6 * 6).toBeLessThanOrEqual(layout.chip.width);
    }
  });

  it('wraps the buckets in two rows on a phone', () => {
    const phone = layoutFor({ width: 358, count: 8, digits: 3, deepest: 3, mode: 'buckets' });
    expect(phone.box(5).left).toBe(phone.box(0).left);
    expect(phone.box(5).top).toBeGreaterThan(phone.box(0).top);
  });

  it.each([288, 358, 720, 1200])('has one geometry at %i pixels, whatever the list and the mode', (width) => {
    const shape = (count: number, digits: number, deepest: number, mode: 'buckets' | 'counting') => {
      const layout = layoutFor({ width, count, digits, deepest, mode });
      const pitch = layout.slot('array', 1).x - layout.slot('array', 0).x;
      return { height: layout.height, row: layout.chip.height, pitch, mode };
    };
    const classic = shape(8, 3, 6, 'buckets');
    for (const [count, digits, deepest] of [
      [8, 2, 3],
      [7, 3, 4],
      [8, 6, 2],
    ] as const) {
      expect(shape(count, digits, deepest, 'buckets')).toEqual(classic);
      const counting = shape(count, digits, 1, 'counting');
      // Two rows of counters share what the output takes, and may lose a pixel to rounding.
      expect(Math.abs(counting.height - classic.height)).toBeLessThanOrEqual(1);
      expect(counting.pitch).toBe(classic.pitch);
    }
  });
});
