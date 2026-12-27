import { useState } from 'react';
import { digitAt } from '../model/digits';
import type { LessonText } from '../text/lesson';
import './lesson.css';

const SAMPLE = 4827;

/** Choose a place and see which digit of a number a pass would read. */
function DigitDemo({ pick, places }: Readonly<{ pick: string; places: readonly string[] }>) {
  const [exp, setExp] = useState(1);
  const digits = String(SAMPLE).length;

  return (
    <figure className="demo">
      <p className="sample" aria-hidden="true">
        {[...String(SAMPLE)].map((digit, index) => (
          <span key={digit} className={10 ** (digits - 1 - index) === exp ? 'on' : undefined}>
            {digit}
          </span>
        ))}
      </p>
      <fieldset>
        <legend>{pick}</legend>
        {Array.from({ length: digits }, (_, place) => 10 ** place).map((option, place) => (
          <button
            key={option}
            type="button"
            className="soft"
            aria-pressed={option === exp}
            onClick={() => setExp(option)}
          >
            {places[place]}
          </button>
        ))}
      </fieldset>
      <output>
        ({SAMPLE} / {exp}) % 10 = {digitAt(SAMPLE, exp)}
      </output>
    </figure>
  );
}

const ONES_SORTED = [21, 11, 22, 12];
const byTens = (a: number, b: number) => digitAt(a, 10) - digitAt(b, 10);

/** The same pass on the tens, done keeping ties in order and done reversing them. */
function StableDemo({ text }: Readonly<{ text: LessonText['stable'] }>) {
  const [stable, setStable] = useState(true);
  // `sort` is stable; reversing first flips every tie, as a careless pass might.
  const result = (stable ? [...ONES_SORTED] : ONES_SORTED.toReversed()).sort(byTens);

  return (
    <figure className="demo">
      <p>
        {text.before}: <b>{ONES_SORTED.join(', ')}</b>
      </p>
      <fieldset>
        <legend className="sr">{text.result}</legend>
        {[true, false].map((option) => (
          <button
            key={String(option)}
            type="button"
            className="soft"
            aria-pressed={option === stable}
            onClick={() => setStable(option)}
          >
            {option ? text.keeps : text.breaks}
          </button>
        ))}
      </fieldset>
      <output>
        {text.result}: {result.join(', ')}
      </output>
    </figure>
  );
}

/** The text that explains the algorithm, with its small demonstrations. */
export function Lesson({ text, places }: Readonly<{ text: LessonText; places: readonly string[] }>) {
  return (
    <article className="lesson">
      <h2>{text.title}</h2>
      {text.opening.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {text.sections.map((section) => (
        <section key={section.heading}>
          <h3>{section.heading}</h3>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.demo === 'digit' && <DigitDemo pick={text.digit.pick} places={places} />}
          {section.demo === 'stable' && <StableDemo text={text.stable} />}
        </section>
      ))}
    </article>
  );
}
