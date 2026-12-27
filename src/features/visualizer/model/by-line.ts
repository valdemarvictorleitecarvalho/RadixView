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
        ...(before && at < step.lines.length - 1 && { places: before.places }),
        // The header of the loop runs before the counters are zeroed.
        ...(before && line === 'pass' && { counts: before.counts }),
        lines: [line],
      }));
    }),
  };
}

/** The step that shows the same moment in the other rhythm. `coarse` is the trace by number. */
export function sameMoment(coarse: Trace, at: number, toLines: boolean): number {
  // The start is the start in both rhythms.
  if (at === 0) return 0;
  let lines = 0;
  for (const [index, step] of coarse.steps.entries()) {
    lines += step.lines.length;
    if (toLines && index === at) return lines - 1;
    if (!toLines && at < lines) return index;
  }
  return 0;
}
