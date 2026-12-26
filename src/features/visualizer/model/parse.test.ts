import { describe, expect, it } from 'vitest';
import { parseValues } from './parse';

describe('parseValues', () => {
  it('accepts commas, semicolons and spaces', () => {
    expect(parseValues(' 170, 45;75  90 ')).toEqual({ values: [170, 45, 75, 90] });
  });

  it('points at the piece that is wrong', () => {
    expect(parseValues('170, 45, -3')).toEqual({ error: { kind: 'invalid', token: '-3' } });
    expect(parseValues('1, 2.5')).toEqual({ error: { kind: 'invalid', token: '2.5' } });
    expect(parseValues('1, 1000000')).toEqual({ error: { kind: 'tooLarge', token: '1000000' } });
  });

  it('keeps between 2 and 12 numbers', () => {
    expect(parseValues('7')).toEqual({ error: { kind: 'tooFew' } });
    expect(parseValues('')).toEqual({ error: { kind: 'tooFew' } });
    expect(parseValues(Array(13).fill(1).join(' '))).toEqual({ error: { kind: 'tooMany' } });
  });
});
