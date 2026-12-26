import type { Algorithm, Step } from '@/features/visualizer';
import { BucketStage } from './components/bucket-stage';
import { CountingStage } from './components/counting-stage';
import { bucketListings } from './listings/buckets';
import { countingListings } from './listings/counting';
import { passCount } from './model/digits';
import { narrate } from './model/narrate';
import { traceBuckets } from './model/trace-buckets';
import { traceCounting } from './model/trace-counting';
import type { RadixMessages } from './text/messages';

/** The variables of the code at a step. A dash is a variable that is not set yet. */
const variablesOf = (text: RadixMessages, step: Step, values: readonly number[]) => [
  { name: text.variables.max, value: Math.max(...values) },
  { name: text.variables.exp, value: step.exp || '–' },
  { name: 'n', value: step.hot === undefined ? '–' : (values[step.hot] as number) },
  { name: text.variables.digit, value: step.digit ?? '–' },
];

/** Radix sort with buckets, told in one language. */
export const radixBuckets = (text: RadixMessages): Algorithm => ({
  trace: traceBuckets,
  narrate: (step, values) => narrate(text, step, values, passCount(values)),
  passNames: (passes) => text.places.slice(0, passes),
  Stage: BucketStage,
  listings: bucketListings,
  variables: (step, values) => variablesOf(text, step, values),
});

/** Radix sort with counting sort on each pass, told in one language. */
export const radixCounting = (text: RadixMessages): Algorithm => ({
  ...radixBuckets(text),
  trace: traceCounting,
  Stage: CountingStage,
  listings: countingListings,
  variables: (step, values) => [
    ...variablesOf(text, step, values),
    { name: 'count[digit]', value: step.digit === undefined ? '–' : (step.counts?.[step.digit] ?? 0) },
  ],
});
