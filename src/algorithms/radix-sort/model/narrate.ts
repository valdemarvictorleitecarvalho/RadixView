import type { Step } from '@/features/visualizer';
import type { RadixMessages } from '../text/messages';

/** The sentence of a step, in the language of `text`. */
export function narrate(text: RadixMessages, step: Step, values: readonly number[], passes: number): string {
  const n = values[step.hot ?? 0] as number;
  const place = text.places[step.pass] as string;
  const digit = step.digit ?? 0;
  switch (step.kind) {
    case 'pass':
      return text.say.pass(step.pass + 1, place);
    case 'push':
      return String(n).length > step.pass ? text.say.push(n, place, digit) : text.say.pushShort(n, place);
    case 'collect': {
      const at = step.places[step.hot ?? 0];
      return text.say.collect(digit, n, at && at.zone !== 'bucket' ? at.index : 0);
    }
    default:
      return text.say.done(passes, [...values].sort((a, b) => a - b).join(', '));
  }
}
