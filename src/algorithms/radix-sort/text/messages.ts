import type { PlayerText } from '@/features/player';
import type { VisualizerText } from '@/features/visualizer';

/** All text of the radix sort page. One file for each language fills it. */
export type RadixMessages = {
  controls: VisualizerText;
  player: PlayerText;
  /** Names of the four ready examples. */
  examples: { classic: string; repeated: string; zeros: string; large: string };
  /** Names of the places, from units up. */
  places: readonly [string, string, string, string, string, string];
  variables: { max: string; exp: string; digit: string };
  modes: { label: string; buckets: string; counting: string };
  challenge: {
    bucket: (n: number) => string;
    counter: (n: number) => string;
    right: (digit: number) => string;
    wrong: (n: number, place: string, digit: number) => string;
  };
  say: {
    pass: (pass: number, place: string) => string;
    push: (n: number, place: string, digit: number) => string;
    /** For a number too short to reach the place. */
    pushShort: (n: number, place: string) => string;
    collect: (digit: number, n: number, index: number) => string;
    done: (passes: number, sorted: string) => string;
    count: (n: number, place: string, digit: number) => string;
    sum: (digit: number, total: number) => string;
    place: (n: number, index: number) => string;
    copy: () => string;
  };
};
