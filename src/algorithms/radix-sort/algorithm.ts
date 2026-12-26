import type { Algorithm } from '@/features/visualizer';
import { BucketStage } from './components/bucket-stage';
import { passCount } from './model/digits';
import { narrate } from './model/narrate';
import { traceBuckets } from './model/trace-buckets';
import type { RadixMessages } from './text/messages';

/** Radix sort with buckets, told in one language. */
export const radixBuckets = (text: RadixMessages): Algorithm => ({
  trace: traceBuckets,
  narrate: (step, values) => narrate(text, step, values, passCount(values)),
  passNames: (passes) => text.places.slice(0, passes),
  Stage: BucketStage,
});
