import { useEffect, useReducer } from 'react';
import { initialPlayer, playerReducer } from '../model/player';

/** Time between two steps at normal speed: a little more than a number takes to move. */
export const STEP_MS = 1100;

/** Controls that use the arrows and the space themselves. The timeline is not one: there they mean the same. */
export const OWN_KEYS = 'input:not([type="range"]), textarea, select, [contenteditable], [data-own-keys]';

/** State of the playback, its clock and its keyboard: space plays, arrows step, shift with arrows jumps a pass. */
export function usePlayer(length: number, starts: readonly number[]) {
  const [state, send] = useReducer(playerReducer, null, () => initialPlayer(length, starts));

  useEffect(() => {
    if (!state.playing) return;
    const timer = setInterval(() => send({ type: 'tick' }), STEP_MS / state.speed);
    return () => clearInterval(timer);
  }, [state.playing, state.speed]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as Element;
      if (event.ctrlKey || event.metaKey || event.altKey || target.closest(OWN_KEYS)) return;
      if (event.key === ' ' && !target.closest('button, a')) send({ type: 'toggle' });
      else if (event.key === 'ArrowRight') send({ type: event.shiftKey ? 'nextPass' : 'next' });
      else if (event.key === 'ArrowLeft') send({ type: event.shiftKey ? 'previousPass' : 'previous' });
      else return;
      event.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return [state, send] as const;
}
