import { useState } from 'react';
import {
  CODE_LANGUAGE_NAMES,
  CODE_LANGUAGES,
  type CodeLanguage,
  isRunning,
  type Listings,
} from '../model/listing';
import './debugger.css';

/** Names of the panel's controls, in the language of the page. */
export type DebuggerText = {
  heading: string;
  peek: string;
  language: string;
  rhythm: string;
  byNumber: string;
  byLine: string;
  show: string;
  hide: string;
};

/** A variable of the code and its value in the step. */
export type Variable = {
  name: string;
  value: string | number;
  /** Also shown beside the narration, where it is seen without opening the code. */
  beside?: boolean;
};

type Props = Readonly<{
  listings: Listings;
  language: CodeLanguage;
  onLanguage: (language: CodeLanguage) => void;
  byLine: boolean;
  onByLine: (byLine: boolean) => void;
  running: readonly string[];
  variables: readonly Variable[];
  text: DebuggerText;
}>;

/** The whole listing with the running line marked, the variables, and how fine the steps are. */
export function CodePanel({
  listings,
  language,
  onLanguage,
  byLine,
  onByLine,
  running,
  variables,
  text,
}: Props) {
  // Only a phone hides the code; wider screens always show it.
  const [open, setOpen] = useState(false);

  return (
    <section className={open ? 'code-panel open' : 'code-panel'} aria-labelledby="code-heading">
      <h2 id="code-heading">{text.heading}</h2>
      <button type="button" className="soft reveal" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? text.hide : text.show}
      </button>
      <div className="code-body">
        <fieldset className="switch">
          <legend className="sr">{text.language}</legend>
          <i style={{ transform: `translateX(${CODE_LANGUAGES.indexOf(language) * 100}%)` }} />
          {CODE_LANGUAGES.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === language}
              onClick={() => onLanguage(option)}
            >
              {CODE_LANGUAGE_NAMES[option]}
            </button>
          ))}
        </fieldset>
        {/* biome-ignore lint/a11y/noNoninteractiveTabindex: the code scrolls sideways, and the keyboard must reach it */}
        <section className="code" data-own-keys tabIndex={0} aria-label={CODE_LANGUAGE_NAMES[language]}>
          {listings[language].map((line, index) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: a line is its position
              key={index}
              className={isRunning(line, running) ? 'ln on' : 'ln'}
              data-key={line[1]}
            >
              <span>{index + 1}</span>
              <code>{line[0]}</code>
            </div>
          ))}
        </section>
        <dl className="vars">
          {variables.map(({ name, value }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <fieldset className="rhythm">
          <legend>{text.rhythm}</legend>
          {[false, true].map((fine) => (
            <button
              key={String(fine)}
              type="button"
              className="soft"
              aria-pressed={fine === byLine}
              onClick={() => onByLine(fine)}
            >
              {fine ? text.byLine : text.byNumber}
            </button>
          ))}
        </fieldset>
      </div>
    </section>
  );
}
