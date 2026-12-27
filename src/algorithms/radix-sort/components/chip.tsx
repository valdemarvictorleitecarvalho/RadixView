import type { Step } from '@/features/visualizer';
import type { Point } from '../model/layout';

type Props = Readonly<{
  id: number;
  n: number;
  /** Digits of the largest value, so every number lines up to the right. */
  width: number;
  step: Step;
  at: Point;
  size: { width: number; height: number; font: number };
}>;

/** Class of the digit of a number at one place, seen from the step in play. */
function digitClass(n: number, place: number, step: Step): string {
  const missing = place >= String(n).length;
  if (place === step.pass && step.exp) return 'dg on';
  if (!missing) return 'dg';
  // Zeros up to the place in play, so a short number never shows a hole.
  return step.exp && place < step.pass ? 'dg lead' : 'dg gone';
}

/** One number on the stage. Two nested boxes, so each axis eases on its own and the flight curves. */
export function Chip({ id, n, width, step, at, size }: Props) {
  const zone = step.places[id]?.zone;
  return (
    <div className="mx" style={{ transform: `translateX(${at.x}px)`, zIndex: step.hot === id ? 20 : 5 }}>
      <div
        className="my"
        style={{ transform: `translateY(${at.y}px)`, width: size.width, height: size.height }}
      >
        <div
          className={step.hot === id ? 'chip hot' : 'chip'}
          style={{ fontSize: size.font }}
          data-n={n}
          data-zone={zone}
        >
          <span className="val">
            {Array.from({ length: width }, (_, index) => width - 1 - index).map((place) => (
              <span key={place} className={digitClass(n, place, step)}>
                {Math.floor(n / 10 ** place) % 10}
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
