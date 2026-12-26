import { afterEach, describe, expect, it, vi } from 'vitest';
import { forgetPreference, readPreference, savePreference } from './storage';

const blocked = () => {
  throw new Error('blocked');
};

afterEach(() => vi.unstubAllGlobals());

describe('preferences', () => {
  it('are saved, read and forgotten', () => {
    savePreference('k', 'v');
    expect(readPreference('k')).toBe('v');
    forgetPreference('k');
    expect(readPreference('k')).toBeNull();
  });

  it('never break the page when the browser blocks storage', () => {
    vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked, removeItem: blocked });
    expect(readPreference('k')).toBeNull();
    expect(() => savePreference('k', 'v')).not.toThrow();
    expect(() => forgetPreference('k')).not.toThrow();
  });
});
