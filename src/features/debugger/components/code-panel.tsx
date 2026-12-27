import { useState } from 'react';
import { Segmented } from '@/shared/ui/segmented';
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

/** Each line with its number, which is what tells it apart from another line with the same text. */
const numbered = (lines: Listings[CodeLanguage]) => lines.map((line, index) => ({ line, number: index + 1 }));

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
        <Segmented
          className="light languages"
          label={text.language}
          options={CODE_LANGUAGES.map((option) => ({ value: option, name: CODE_LANGUAGE_NAMES[option] }))}
          value={language}
          onChange={onLanguage}
        />
        {/* The code scrolls sideways, and the keyboard must reach it, so a region that is not a control takes focus. */}
        <section
          className="code"
          data-own-keys
          // biome-ignore lint/a11y/noNoninteractiveTabindex: see above
          tabIndex={0} // NOSONAR: see above
          aria-label={CODE_LANGUAGE_NAMES[language]}
        >
          {numbered(listings[language]).map(({ line, number }) => (
            <div key={number} className={isRunning(line, running) ? 'ln on' : 'ln'} data-key={line[1]}>
              <span>{number}</span>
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
        <Segmented
          className="rhythm"
          labelled
          label={text.rhythm}
          options={[
            { value: 'number', name: text.byNumber },
            { value: 'line', name: text.byLine },
          ]}
          value={byLine ? 'line' : 'number'}
          onChange={(rhythm) => onByLine(rhythm === 'line')}
        />
      </div>
    </section>
  );
}
