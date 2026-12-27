import { describe, expect, it } from 'vitest';
import { passNames } from './pass-names';

const places = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands'];

describe('passNames', () => {
  it('shows the names while they fit', () => {
    expect(passNames(places, 3).map((pass) => pass.label)).toEqual(['ones', 'tens', 'hundreds']);
  });

  it('shows the value of exp when they do not, and keeps the names', () => {
    const many = passNames(places, 6);
    expect(many.map((pass) => pass.label)).toEqual(['1', '10', '100', '1k', '10k', '100k']);
    expect(many[5]?.name).toBe('hundred thousands');
  });
});
