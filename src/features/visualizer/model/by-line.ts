import type { Trace } from './types';

/**
 * One step for each line that runs. Until the last line of a step, the screen still shows the moment before it, so a
 * number only moves on the line that moves it.
 */
export function byLine(trace: Trace): Trace {
  return {
    passes: trace.passes,
    steps: trace.steps.flatMap((step, index) => {
      const before = trace.steps[index - 1];
      return step.lines.map((line, at) => ({
        ...step,
        ...(before && at < step.lines.length - 1 && { places: before.places, counts: before.counts }),
        lines: [line],
      }));
    }),
  };
}
