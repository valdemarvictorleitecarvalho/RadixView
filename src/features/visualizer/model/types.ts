/** Where one value is at a moment of the sort. */
export type Place =
  | { zone: 'array'; index: number }
  | { zone: 'bucket'; bucket: number; index: number }
  | { zone: 'output'; index: number };

/** One moment of a sort: everything the screen needs to draw it, so going back is just reading an older one. */
export type Step = {
  /** What happens: each algorithm names its own kinds. */
  kind: string;
  /** Pass of the sort, from zero. */
  pass: number;
  /** `1`, `10`, `100`… and zero once the sort is over. */
  exp: number;
  /** Keys of the code lines that this step runs, in order. */
  lines: readonly string[];
  /** Where each value is, by its position in the input. */
  places: readonly Place[];
  /** The value that moves or is read. */
  hot?: number;
  /** The digit, bucket or counter in play. */
  digit?: number;
  /** Counters, for the algorithms that have them. */
  counts?: readonly number[];
};

/** A whole sort, ready to be played. */
export type Trace = {
  steps: readonly Step[];
  /** Number of passes. */
  passes: number;
};
