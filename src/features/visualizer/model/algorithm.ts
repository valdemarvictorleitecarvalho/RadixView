import type { ComponentType } from 'react';
import type { DebuggerText, Listings, Variable } from '@/features/debugger';
import type { ParseError } from './parse';
import type { Step, Trace } from './types';

/** What a stage receives to draw one step. */
export type StageProps = Readonly<{
  values: readonly number[];
  trace: Trace;
  step: Step;
}>;

/** A question before a step: where will the value go? */
export type Challenge = {
  /** Whether a step of this kind can be asked about. */
  asks: (step: Step) => boolean;
  question: (step: Step, values: readonly number[]) => string;
  /** Says whether the guess was right, and why. */
  feedback: (step: Step, values: readonly number[], guess: number) => string;
};

/** A pass as the timeline names it: `label` is what fits on screen. */
export type PassName = { name: string; label: string };

/**
 * Everything that makes one algorithm. The visualizer and the player know only this, so another algorithm is a new
 * object of this type on its own page.
 */
export type Algorithm = {
  trace: (values: readonly number[]) => Trace;
  /** One sentence that explains a step. */
  narrate: (step: Step, values: readonly number[]) => string;
  /** One name per pass, for the timeline, with the text it has room to show. */
  passNames: (passes: number) => readonly PassName[];
  Stage: ComponentType<StageProps>;
  challenge: Challenge;
  /** The code of the algorithm. Each step names the lines it runs. */
  listings: Listings;
  /** The variables of that code at a step. */
  variables: (step: Step, values: readonly number[]) => readonly Variable[];
};

/** Text of the controls around the stage. */
export type VisualizerText = {
  title: string;
  numbers: string;
  shuffle: string;
  sort: string;
  examples: string;
  errors: Record<ParseError['kind'], (token: string) => string>;
  code: DebuggerText;
  challenge: string;
  answers: string;
};
