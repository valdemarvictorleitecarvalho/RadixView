import { useMemo, useState } from 'react';
import type { Locale } from '@/config/locales';
import { type Example, Visualizer } from '@/features/visualizer';
import { radixBuckets, radixCounting } from './algorithm';
import { Lesson } from './components/lesson';
import { lessonFor, radixMessages } from './text';
import './components/modes.css';

/** The page of the radix sort: the visualizer and, below it, the lesson. */
export function RadixPage({ locale }: Readonly<{ locale: Locale }>) {
  const text = radixMessages(locale);
  const [counting, setCounting] = useState(false);
  const algorithm = useMemo(
    () => (counting ? radixCounting : radixBuckets)(radixMessages(locale)),
    [locale, counting],
  );
  const examples: [Example, ...Example[]] = [
    { name: text.examples.classic, values: [170, 45, 75, 90, 802, 24, 2, 66] },
    { name: text.examples.repeated, values: [33, 12, 33, 21, 12, 3, 21, 33] },
    { name: text.examples.zeros, values: [500, 7, 0, 40, 405, 70, 4] },
    { name: text.examples.large, values: [918273, 4, 556000, 120045, 99, 700001, 31415, 8] },
  ];

  return (
    <main>
      <Visualizer
        algorithm={algorithm}
        text={text.controls}
        playerText={text.player}
        examples={examples}
        controls={
          <fieldset className="modes">
            <legend className="sr">{text.modes.label}</legend>
            {[false, true].map((option) => (
              <button
                key={String(option)}
                type="button"
                aria-pressed={option === counting}
                onClick={() => setCounting(option)}
              >
                {option ? text.modes.counting : text.modes.buckets}
              </button>
            ))}
          </fieldset>
        }
        lesson={<Lesson text={lessonFor(locale)} places={text.places} />}
      />
    </main>
  );
}
