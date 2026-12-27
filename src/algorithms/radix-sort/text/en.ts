import type { RadixMessages } from './messages';

export const en: RadixMessages = {
  controls: {
    title: 'Radix sort, step by step',
    numbers: 'Numbers, separated by commas',
    shuffle: 'Random numbers',
    sort: 'Sort',
    examples: 'Ready examples',
    errors: {
      invalid: (token) => `"${token}" is not a whole number without a sign.`,
      tooLarge: (token) => `${token} is over 999999, the largest that fits here.`,
      tooFew: () => 'Type at least 2 numbers.',
      tooMany: () => 'Type at most 12 numbers.',
    },
    challenge: 'Challenge',
    answers: 'Choose from 0 to 9',
    code: {
      heading: 'The code, line by line',
      peek: 'Running line',
      language: 'Code language',
      rhythm: 'Step',
      byNumber: 'by number',
      byLine: 'by line',
      show: 'Show the code',
      hide: 'Hide the code',
    },
  },
  player: {
    previous: 'Previous step',
    play: 'Play',
    pause: 'Pause',
    next: 'Next step',
    timeline: 'Timeline',
    speed: 'Speed',
    goToPass: (pass) => `Go to the pass: ${pass}`,
  },
  examples: { classic: 'Classic', repeated: 'Repeated', zeros: 'With zeros', large: 'Six digits' },
  places: ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands'],
  variables: { max: 'max', exp: 'exp', digit: 'digit' },
  modes: { label: 'How to group the numbers', buckets: 'Buckets', counting: 'Counting' },
  challenge: {
    bucket: (n) => `Which bucket does ${n} go to?`,
    counter: (n) => `Which counter does ${n} raise?`,
    right: (digit) => `Yes, it is ${digit}.`,
    wrong: (n, place, digit) => `No: the ${place} digit of ${n} is ${digit}, so it is ${digit}.`,
  },
  say: {
    count: (n, place, digit) => `${n}: its ${place} digit is ${digit}, so counter ${digit} goes up by one.`,
    sum: (digit, total) => {
      const held = total === 1 ? 'is 1 number' : `are ${total} numbers`;
      return `Add the previous one: up to digit ${digit} there ${held}.`;
    },
    place: (n, index) => `From the end: ${n} goes to position ${index} of the output.`,
    copy: () => 'Copy the output back to the array.',
    pass: (pass, place) => `Pass ${pass}: look only at the ${place} digit.`,
    push: (n, place, digit) => `${n}: its ${place} digit is ${digit}, so it goes to bucket ${digit}.`,
    pushShort: (n, place) => `${n} has no ${place} digit, so it counts as 0 and goes to bucket 0.`,
    collect: (digit, n, index) => `Collect from bucket ${digit}: ${n} goes back to position ${index}.`,
    done: (passes, sorted) => {
      if (passes === 0) return `Done. All zeros, there was nothing to sort: ${sorted}.`;
      const unit = passes > 1 ? 'passes' : 'pass';
      return `Done. Sorted in ${passes} ${unit}: ${sorted}.`;
    },
  },
};
