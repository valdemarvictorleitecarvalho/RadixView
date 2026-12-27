import {
  type CSSProperties,
  type ReactNode,
  type SyntheticEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { CODE_LANGUAGES, type CodeLanguage, CodePanel, Peek } from '@/features/debugger';
import { OWN_KEYS, PlayerDock, type PlayerText, usePlayer } from '@/features/player';
import { readPreference, savePreference } from '@/shared/lib/storage';
import { Dropdown } from '@/shared/ui/dropdown';
import { Glide } from '@/shared/ui/glide';
import { Icon } from '@/shared/ui/icon';
import type { Algorithm, VisualizerText } from '../model/algorithm';
import { byLine, sameMoment } from '../model/by-line';
import { type ParseError, parseValues } from '../model/parse';
import type { Step, Trace } from '../model/types';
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
  /** What is read below the visualizer, beside the code. */
  lesson?: ReactNode;
}>;

const CODE_KEY = 'code-language';

const startsOf = (algorithm: Algorithm, values: readonly number[], fine: boolean) => {
  const coarse = algorithm.trace(values);
  const trace = fine ? byLine(coarse) : coarse;
  const starts = trace.steps.flatMap((step, index) =>
    step.pass === (trace.steps[index - 1]?.pass ?? -1) ? [] : [index],
  );
  return { trace, starts: trace.passes ? starts.slice(0, trace.passes) : [] };
};

const random = () => Array.from({ length: 8 }, () => Math.floor(Math.random() * 1000));

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Input, narration, stage and player of one algorithm. */
export function Visualizer({ algorithm, text, playerText, examples, controls, lesson }: Props) {
  const [fine, setFine] = useState(false);
  const [language, setLanguage] = useState<CodeLanguage>('java');
  const [challenging, setChallenging] = useState(false);
  const [feedback, setFeedback] = useState<{ trace: Trace; at: number; text: string }>();
  const [values, setValues] = useState<readonly number[]>(examples[0].values);
  const [draft, setDraft] = useState(examples[0].values.join(', '));
  const [error, setError] = useState<ParseError>();
  const { trace, starts } = useMemo(() => startsOf(algorithm, values, fine), [algorithm, values, fine]);
  const [state, send] = usePlayer(trace.steps.length, starts);
  const playNext = useRef(false);

  const resumeAt = useRef(0);
  /** The trace that the player has been told about. */
  const [loaded, setLoaded] = useState(trace);

  useEffect(() => {
    send({ type: 'load', length: trace.steps.length, starts, play: playNext.current, at: resumeAt.current });
    setLoaded(trace);
    playNext.current = false;
    resumeAt.current = 0;
  }, [trace, starts, send]);

  // The steps that a challenge holds back: the first one of each move that can be guessed.
  const stops = useMemo(() => {
    if (!challenging) return [];
    const { asks } = algorithm.challenge;
    return trace.steps.flatMap((step, index) => {
      const before = trace.steps[index - 1];
      return asks(step) && !(before && asks(before) && before.hot === step.hot) ? [index] : [];
    });
  }, [algorithm, trace, challenging]);

  useEffect(() => send({ type: 'stops', stops }), [stops, send]);

  useEffect(() => {
    const saved = CODE_LANGUAGES.find((option) => option === readPreference(CODE_KEY));
    if (saved) setLanguage(saved);
  }, []);

  const chooseLanguage = (next: CodeLanguage) => {
    savePreference(CODE_KEY, next);
    setLanguage(next);
  };

  // For one render after a new sort, the player still points into the old one, so its step is not taken from it.
  const at = loaded === trace ? Math.min(state.at, trace.steps.length - 1) : resumeAt.current;
  const step = trace.steps[at] as (typeof trace.steps)[number];
  const { Stage } = algorithm;

  const asked = stops.includes(at + 1) ? trace.steps[at + 1] : undefined;

  const answer = (guess: number) => {
    if (!asked) return;
    // By line, the number only moves on the last line of its move.
    let to = at + 1;
    const sameMove = (step?: Step) =>
      step?.hot === asked.hot && step !== undefined && algorithm.challenge.asks(step);
    while (sameMove(trace.steps[to + 1])) to += 1;
    setFeedback({ trace, at: to, text: algorithm.challenge.feedback(asked, values, guess) });
    send({ type: 'answer', to });
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (/^\d$/.test(event.key) && !(event.target as Element).closest(OWN_KEYS)) answer(Number(event.key));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const load = (next: readonly number[]) => {
    setDraft(next.join(', '));
    setError(undefined);
    setFeedback(undefined);
    playNext.current = !reducedMotion();
    setValues([...next]);
  };

  const submit = (event: SyntheticEvent) => {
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
        <Dropdown
          className="examples"
          items={examples.map((example) => ({
            key: example.name,
            current: example.values.join() === values.join(),
            render: ({ onClick, ...props }) => (
              <button
                {...props}
                type="button"
                onClick={() => {
                  onClick();
                  load(example.values);
                }}
              >
                {example.name}
              </button>
            ),
          }))}
        >
          {text.examples}
        </Dropdown>
        <button
          type="button"
          className="soft challenge-toggle"
          aria-pressed={challenging}
          onClick={() => {
            setChallenging(!challenging);
            setFeedback(undefined);
          }}
        >
          {text.challenge}
        </button>
        {controls}
      </div>
      {error && (
        <p className="error" id="numbers-error" role="alert">
          {text.errors[error.kind](error.token ?? '')}
        </p>
      )}
      <div className="intro">
        <div className="told">
          <p className="say" aria-live={state.playing ? 'off' : 'polite'}>
            {algorithm.narrate(step, values)}
          </p>
          <dl className="now">
            {algorithm
              .variables(step, values)
              .filter((variable) => variable.beside)
              .map(({ name, value }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
          </dl>
        </div>
        <Peek lines={algorithm.listings[language]} running={step.lines} label={text.code.peek} />
      </div>
      {challenging && (
        <div className="challenge">
          {/* Both sentences are announced: what became of the last guess and what is asked now. */}
          <output>
            <span>{feedback?.trace === trace && feedback.at === at ? feedback.text : ''}</span>
            <span className="question">{asked ? algorithm.challenge.question(asked, values) : ''}</span>
          </output>
          <fieldset>
            <legend className="sr">{text.answers}</legend>
            {Array.from({ length: 10 }, (_, digit) => (
              // `aria-disabled` keeps the focus on the button between two questions.
              // biome-ignore lint/suspicious/noArrayIndexKey: an answer is its digit
              <button key={digit} type="button" aria-disabled={!asked} onClick={() => answer(digit)}>
                {digit}
              </button>
            ))}
          </fieldset>
        </div>
      )}
      <Glide className="stage-area">
        <Stage values={values} trace={trace} step={step} />
      </Glide>
      <PlayerDock
        blocked={asked !== undefined}
        state={{ ...state, at, starts }}
        send={send}
        passes={algorithm.passNames(trace.passes)}
        text={playerText}
      />
      <div className="below">
        <CodePanel
          listings={algorithm.listings}
          language={language}
          onLanguage={chooseLanguage}
          byLine={fine}
          onByLine={(next) => {
            if (next === fine) return;
            resumeAt.current = sameMoment(algorithm.trace(values), at, next);
            setFine(next);
          }}
          running={step.lines}
          variables={algorithm.variables(step, values)}
          text={text.code}
        />
        {lesson}
      </div>
    </div>
  );
}
