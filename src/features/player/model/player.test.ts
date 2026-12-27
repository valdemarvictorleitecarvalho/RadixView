import { describe, expect, it } from 'vitest';
import { initialPlayer, type PlayerAction, playerReducer } from './player';

const run = (...actions: PlayerAction[]) => actions.reduce(playerReducer, initialPlayer(10, [0, 4, 7]));

describe('playerReducer', () => {
  it('never leaves the steps', () => {
    expect(run({ type: 'previous' }).at).toBe(0);
    expect(run({ type: 'seek', at: 99 }).at).toBe(9);
  });

  it('comes back to the same step', () => {
    expect(run({ type: 'seek', at: 5 }, { type: 'previous' }, { type: 'next' }).at).toBe(5);
  });

  it('jumps between passes', () => {
    expect(run({ type: 'nextPass' }).at).toBe(4);
    expect(run({ type: 'seek', at: 8 }, { type: 'nextPass' }).at).toBe(9);
    expect(run({ type: 'seek', at: 5 }, { type: 'previousPass' }).at).toBe(4);
    expect(run({ type: 'previousPass' }).at).toBe(0);
  });

  it('plays to the end and stops there, and starts over when asked again', () => {
    const end = run({ type: 'seek', at: 8 }, { type: 'toggle' }, { type: 'tick' });
    expect(end).toMatchObject({ at: 9, playing: false });
    expect(playerReducer(end, { type: 'toggle' })).toMatchObject({ at: 0, playing: true });
  });

  it('pauses when moved by hand', () => {
    expect(run({ type: 'toggle' }, { type: 'next' }).playing).toBe(false);
    expect(run({ type: 'toggle' }, { type: 'pause' }).playing).toBe(false);
  });

  it('goes through the speeds', () => {
    const speed: PlayerAction = { type: 'speed' };
    expect(run(speed).speed).toBe(2);
    expect(run(speed, speed).speed).toBe(0.5);
    expect(run(speed, speed, speed).speed).toBe(1);
  });

  it('loads another sort keeping the speed', () => {
    const loaded = run({ type: 'speed' }, { type: 'load', length: 3, starts: [0], play: true, at: 1 });
    expect(loaded).toMatchObject({ length: 3, at: 1, playing: true, speed: 2 });
    expect(playerReducer(loaded, { type: 'load', length: 5, starts: [] })).toMatchObject({
      at: 0,
      playing: false,
    });
  });
});

it('only passes a stop when it is answered', () => {
  const stops: PlayerAction = { type: 'stops', stops: [1] };
  expect(run(stops, { type: 'next' }).at).toBe(0);
  expect(run(stops, { type: 'toggle' }, { type: 'tick' })).toMatchObject({ at: 0, playing: false });
  expect(run(stops, { type: 'answer', to: 2 }).at).toBe(2);
});
