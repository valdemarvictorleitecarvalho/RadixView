import { around, type Line } from '../model/listing';
import './debugger.css';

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
          <code>{line.code}</code>
        </div>
      ))}
    </section>
  );
}
