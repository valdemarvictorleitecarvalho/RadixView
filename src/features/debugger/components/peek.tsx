import { Fragment } from 'react';
import { around, type Line } from '../model/listing';
import './debugger.css';

/** Lets a long line wrap before a `.`, as a chain of calls is written, instead of only at its spaces. */
const breakable = (code: string) =>
  code.split(/(?=\.)/).map((part, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: a part is its position
    <Fragment key={index}>
      {index > 0 && <wbr />}
      {part}
    </Fragment>
  ));

/** The running line, beside the narration. */
export function Peek({
  lines,
  running,
  label,
}: Readonly<{ lines: readonly Line[]; running: readonly string[]; label: string }>) {
  return (
    <section className="peek" aria-label={label}>
      {around(lines, running).map((line) => (
        <div key={line.number} className={line.running ? 'ln on' : 'ln'}>
          <span>{line.number}</span>
          <code>{breakable(line.code)}</code>
        </div>
      ))}
    </section>
  );
}
