import type { Algorithm, Challenge, Step } from '@/features/visualizer';
import { BucketStage } from './components/bucket-stage';
import { CountingStage } from './components/counting-stage';
import { bucketListings } from './listings/buckets';
import { countingListings } from './listings/counting';
import { passCount } from './model/digits';
import { narrate } from './model/narrate';
import { passNames } from './model/pass-names';
import { traceBuckets } from './model/trace-buckets';
import { traceCounting } from './model/trace-counting';
import type { RadixMessages } from './text/messages';

/** The variables of the code at a step. A dash is a variable that is not set yet. */
const variablesOf = (text: RadixMessages, step: Step, values: readonly number[]) => [
  { name: text.variables.max, beside: true, value: Math.max(...values) },
  { name: text.variables.exp, beside: true, value: step.exp || '–' },
  { name: 'n', value: step.hot === undefined ? '–' : (values[step.hot] as number) },
  { name: text.variables.digit, beside: true, value: step.digit ?? '–' },
];

/** Asks where a value goes before the step of the given kind shows it. */
const challengeOf = (text: RadixMessages, kind: 'push' | 'count'): Challenge => ({
  asks: (step) => step.kind === kind,
  question: (step, values) =>
    text.challenge[kind === 'push' ? 'bucket' : 'counter'](values[step.hot ?? 0] as number),
  feedback: (step, values, guess) => {
    const digit = step.digit ?? 0;
    return guess === digit
      ? text.challenge.right(digit)
      : text.challenge.wrong(values[step.hot ?? 0] as number, text.places[step.pass] as string, digit);
  },
});

/** Radix sort with buckets, told in one language. */
export const radixBuckets = (text: RadixMessages): Algorithm => ({
  trace: traceBuckets,
  narrate: (step, values) => narrate(text, step, values, passCount(values)),
  passNames: (passes) => passNames(text.places, passes),
  Stage: BucketStage,
  challenge: challengeOf(text, 'push'),
  listings: bucketListings,
  variables: (step, values) => variablesOf(text, step, values),
});

/** Radix sort with counting sort on each pass, told in one language. */
export const radixCounting = (text: RadixMessages): Algorithm => ({
  ...radixBuckets(text),
  trace: traceCounting,
  Stage: CountingStage,
  challenge: challengeOf(text, 'count'),
  listings: countingListings,
  variables: (step, values) => [
    ...variablesOf(text, step, values),
    { name: 'count[digit]', value: step.digit === undefined ? '–' : (step.counts?.[step.digit] ?? 0) },
  ],
});
