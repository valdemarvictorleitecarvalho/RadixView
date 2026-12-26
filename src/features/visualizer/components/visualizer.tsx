import {
  type CSSProperties,
  type FormEvent,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { PlayerDock, type PlayerText, usePlayer } from '@/features/player';
import { Icon } from '@/shared/ui/icon';
import type { Algorithm, VisualizerText } from '../model/algorithm';
import { type ParseError, parseValues } from '../model/parse';
import './visualizer.css';

/** A ready list of numbers, to try a case without typing it. */
export type Example = { name: string; values: readonly number[] };

/** How long a number takes to move at normal speed. */
const MOVE_MS = 720;

type Props = Readonly<{
  algorithm: Algorithm;
  text: VisualizerText;
  playerText: PlayerText;
  examples: readonly [Example, ...Example[]];
  /** Extra controls beside the input. */
  controls?: ReactNode;
}>;

const startsOf = (algorithm: Algorithm, values: readonly number[]) => {
  const trace = algorithm.trace(values);
  const starts = trace.steps.flatMap((step, index) =>
    step.pass === (trace.steps[index - 1]?.pass ?? -1) ? [] : [index],
  );
  return { trace, starts: trace.passes ? starts.slice(0, trace.passes) : [] };
};

const random = () => Array.from({ length: 8 }, () => Math.floor(Math.random() * 1000));

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Input, narration, stage and player of one algorithm. */
export function Visualizer({ algorithm, text, playerText, examples, controls }: Props) {
  const [values, setValues] = useState<readonly number[]>(examples[0].values);
  const [draft, setDraft] = useState(examples[0].values.join(', '));
  const [error, setError] = useState<ParseError>();
  const { trace, starts } = useMemo(() => startsOf(algorithm, values), [algorithm, values]);
  const [state, send] = usePlayer(trace.steps.length, starts);
  const playNext = useRef(false);

  useEffect(() => {
    send({ type: 'load', length: trace.steps.length, starts, play: playNext.current });
    playNext.current = false;
  }, [trace, starts, send]);

  // For one render after a new sort, the player still points into the old one.
  const at = Math.min(state.at, trace.steps.length - 1);
  const step = trace.steps[at] as (typeof trace.steps)[number];
  const { Stage } = algorithm;

  const load = (next: readonly number[]) => {
    setDraft(next.join(', '));
    setError(undefined);
    playNext.current = !reducedMotion();
    setValues([...next]);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const parsed = parseValues(draft);
    if ('error' in parsed) setError(parsed.error);
    else load(parsed.values);
  };

  return (
    <div className="visualizer" style={{ '--move': `${MOVE_MS / state.speed}ms` } as CSSProperties}>
      <h1 className="sr">{text.title}</h1>
      <div className="controls">
        <form className="query" onSubmit={submit} noValidate>
          <label className="sr" htmlFor="numbers">
            {text.numbers}
          </label>
          <input
            id="numbers"
            value={draft}
            inputMode="numeric"
            autoComplete="off"
            spellCheck={false}
            aria-invalid={error !== undefined}
            aria-describedby={error ? 'numbers-error' : undefined}
            onChange={(event) => {
              setDraft(event.target.value);
              // Editing while it plays goes back to the start.
              if (state.playing) send({ type: 'seek', at: 0 });
            }}
          />
          <button type="button" className="dice" aria-label={text.shuffle} onClick={() => load(random())}>
            <Icon name="dice" />
          </button>
          <button type="submit" className="sort">
            {text.sort}
          </button>
        </form>
        <fieldset className="examples">
          <legend className="sr">{text.examples}</legend>
          {examples.map((example) => (
            <button key={example.name} type="button" className="soft" onClick={() => load(example.values)}>
              {example.name}
            </button>
          ))}
        </fieldset>
        {controls}
      </div>
      {error && (
        <p className="error" id="numbers-error" role="alert">
          {text.errors[error.kind](error.token ?? '')}
        </p>
      )}
      <div className="intro">
        <p className="say" aria-live={state.playing ? 'off' : 'polite'}>
          {algorithm.narrate(step, values)}
        </p>
      </div>
      <div className="stage-area">
        <Stage key={values.join()} values={values} trace={trace} step={step} />
      </div>
      <PlayerDock
        state={{ ...state, at, starts }}
        send={send}
        passes={algorithm.passNames(trace.passes)}
        text={playerText}
      />
    </div>
  );
}
