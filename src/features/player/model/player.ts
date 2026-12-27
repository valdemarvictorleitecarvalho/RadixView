/** Playback speeds, in the order the button goes through them. */
export const SPEEDS = [1, 2, 0.5] as const;

/** Where the playback is. `starts` has the first step of each pass, so the player knows nothing of any algorithm. */
export type PlayerState = {
  at: number;
  playing: boolean;
  speed: (typeof SPEEDS)[number];
  length: number;
  starts: readonly number[];
  /** Steps that are only reached by answering, when going forward one step at a time. */
  stops: readonly number[];
};

/** What can be asked of the player. */
export type PlayerAction =
  | {
      type: 'toggle' | 'pause' | 'tick' | 'next' | 'previous' | 'nextPass' | 'previousPass' | 'speed';
    }
  | { type: 'answer'; to: number }
  | { type: 'seek'; at: number }
  | { type: 'load'; length: number; starts: readonly number[]; play?: boolean; at?: number }
  | { type: 'stops'; stops: readonly number[] };

/** A player at the first step, paused. */
export const initialPlayer = (length: number, starts: readonly number[]): PlayerState => ({
  at: 0,
  playing: false,
  speed: 1,
  length,
  starts,
  stops: [],
});

const clamp = (at: number, length: number) => Math.min(Math.max(at, 0), length - 1);

/** Moving by hand always pauses, so the screen stays where the person put it. */
const goTo = (state: PlayerState, at: number): PlayerState => ({
  ...state,
  at: clamp(at, state.length),
  playing: false,
});

/** Next state of the player. */
export function playerReducer(state: PlayerState, action: PlayerAction): PlayerState {
  const { at, length, starts } = state;
  switch (action.type) {
    case 'toggle':
      // Playing again from the end starts over.
      return { ...state, playing: !state.playing, at: !state.playing && at >= length - 1 ? 0 : at };
    case 'pause':
      return { ...state, playing: false };
    case 'tick': {
      if (state.stops.includes(at + 1)) return { ...state, playing: false };
      const next = clamp(at + 1, length);
      return { ...state, at: next, playing: state.playing && next < length - 1 };
    }
    case 'next':
      return goTo(state, state.stops.includes(at + 1) ? at : at + 1);
    case 'answer':
      // By line, one move takes more than one step.
      return goTo(state, action.to);
    case 'stops':
      return { ...state, stops: action.stops };
    case 'previous':
      return goTo(state, at - 1);
    case 'nextPass':
      return goTo(state, starts.find((start) => start > at) ?? length - 1);
    case 'previousPass':
      return goTo(state, starts.findLast((start) => start < at) ?? 0);
    case 'seek':
      return goTo(state, action.at);
    case 'speed':
      return { ...state, speed: SPEEDS[(SPEEDS.indexOf(state.speed) + 1) % SPEEDS.length] ?? 1 };
    case 'load':
      return {
        ...state,
        length: action.length,
        starts: action.starts,
        at: clamp(action.at ?? 0, action.length),
        playing: action.play ?? false,
      };
  }
}
