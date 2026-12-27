import type { Dispatch } from 'react';
import { Icon } from '@/shared/ui/icon';
import type { PlayerAction, PlayerState } from '../model/player';
import './player-dock.css';

/** Names of the controls, in the language of the page. */
export type PlayerText = {
  previous: string;
  play: string;
  pause: string;
  next: string;
  timeline: string;
  speed: string;
  /** Name of the button that jumps to a pass. */
  goToPass: (pass: string) => string;
};

type Props = Readonly<{
  state: PlayerState;
  send: Dispatch<PlayerAction>;
  /** One name per pass, in the order of `state.starts`, and the text that fits the segment. */
  passes: readonly { name: string; label: string }[];
  text: PlayerText;
  /** A question waits for an answer, so there is no going forward. */
  blocked?: boolean;
}>;

/** Previous, play, next, a timeline split by pass, and the speed. */
export function PlayerDock({ state, send, passes, text, blocked }: Props) {
  const { at, playing, speed, length, starts } = state;
  const current = starts.findLastIndex((start) => start <= at);

  return (
    <div className="dock">
      <button
        type="button"
        className="key"
        aria-label={text.previous}
        onClick={() => send({ type: 'previous' })}
      >
        <Icon name="previous" />
      </button>
      <button
        type="button"
        className="key play"
        aria-label={playing ? text.pause : text.play}
        disabled={blocked}
        onClick={() => send({ type: 'toggle' })}
      >
        <Icon name={playing ? 'pause' : 'play'} />
      </button>
      <button
        type="button"
        className="key"
        aria-label={text.next}
        disabled={blocked}
        onClick={() => send({ type: 'next' })}
      >
        <Icon name="next" />
      </button>
      <div className="line">
        {passes.map(({ name, label }, pass) => {
          const start = starts[pass] ?? 0;
          const end = starts[pass + 1] ?? length - 1;
          const done = Math.min(Math.max((at - start) / Math.max(end - start, 1), 0), 1);
          return (
            <div key={name} className={pass === current ? 'seg on' : 'seg'}>
              <button
                type="button"
                // The name starts with what is on screen, so that a voice command for it finds the button.
                aria-label={label === name ? text.goToPass(name) : `${label}, ${text.goToPass(name)}`}
                onClick={() => send({ type: 'seek', at: start })}
              >
                {label}
              </button>
              <i>
                <u style={{ transform: `scaleX(${done})` }} />
              </i>
            </div>
          );
        })}
        <input
          type="range"
          min={0}
          max={length - 1}
          value={at}
          aria-label={text.timeline}
          onChange={(event) => send({ type: 'seek', at: Number(event.target.value) })}
        />
      </div>
      <button
        type="button"
        className="key speed"
        aria-label={`${text.speed}: ${speed}×`}
        onClick={() => send({ type: 'speed' })}
      >
        {speed}×
      </button>
    </div>
  );
}
