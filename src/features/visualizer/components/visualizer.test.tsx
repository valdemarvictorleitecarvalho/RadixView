import { fireEvent, render, screen } from '@testing-library/react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import type { Algorithm } from '../model/algorithm';
import { Visualizer } from './visualizer';

/** An algorithm that is not radix sort: it reads each value once. The visualizer must play it without changes. */
const reading: Algorithm = {
  trace: (values) => ({
    passes: 1,
    steps: values.map((_, id) => ({
      kind: 'read',
      pass: 0,
      exp: 1,
      lines: [],
      hot: id,
      places: values.map((_, index) => ({ zone: 'array', index })),
    })),
  }),
  narrate: (step, values) => `reading ${values[step.hot ?? 0]}`,
  passNames: () => [{ name: 'only pass', label: 'only pass' }],
  Stage: ({ step }) => <p>stage at {step.hot}</p>,
  listings: { java: [['a'], ['b'], ['c']], javascript: [['a'], ['b'], ['c']], python: [['a'], ['b'], ['c']] },
  variables: () => [],
  challenge: { asks: () => false, question: () => '', feedback: () => '' },
};

const text = {
  title: 'Fake',
  numbers: 'Numbers',
  shuffle: 'Shuffle',
  sort: 'Sort',
  examples: 'Examples',
  errors: {
    invalid: (token: string) => `bad ${token}`,
    tooLarge: (token: string) => `large ${token}`,
    tooFew: () => 'few',
    tooMany: () => 'many',
  },
  challenge: 'Challenge',
  answers: 'Answers',
  code: {
    heading: 'Code',
    peek: 'Running',
    language: 'Language',
    rhythm: 'Rhythm',
    byNumber: 'number',
    byLine: 'line',
    show: 'Show',
    hide: 'Hide',
  },
};
const playerText = {
  previous: 'Previous',
  play: 'Play',
  pause: 'Pause',
  next: 'Next',
  timeline: 'Timeline',
  speed: 'Speed',
  goToPass: (pass: string) => `Go to ${pass}`,
};

beforeAll(() => vi.stubGlobal('matchMedia', () => ({ matches: true })));

const open = () =>
  render(
    <Visualizer
      algorithm={reading}
      text={text}
      playerText={playerText}
      examples={[{ name: 'a', values: [3, 9] }]}
    />,
  );

describe('Visualizer', () => {
  it('plays an algorithm it has never seen', () => {
    open();
    expect(screen.getByText('reading 3')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByText('reading 9')).toBeInTheDocument();
    expect(screen.getByText('stage at 1')).toBeInTheDocument();
    expect(screen.getByText('only pass')).toBeInTheDocument();
  });

  it('explains a refused list and keeps the sort that was there', () => {
    open();
    fireEvent.change(screen.getByLabelText('Numbers'), { target: { value: '170, 45, -3' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sort' }));
    expect(screen.getByRole('alert')).toHaveTextContent('bad -3');
    expect(screen.getByText('reading 3')).toBeInTheDocument();
  });
});
