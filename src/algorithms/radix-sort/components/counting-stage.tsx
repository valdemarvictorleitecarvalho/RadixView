import type { StageProps } from '@/features/visualizer';
import { layoutFor } from '../model/layout';
import { Chip } from './chip';
import { useWidth } from './use-width';
import './stage.css';

/** The array, ten counters and the output array. */
export function CountingStage({ values, step }: StageProps) {
  const [element, width] = useWidth();
  const digits = String(Math.max(...values)).length;
  const layout = layoutFor({ width, count: values.length, digits, deepest: 1, mode: 'counting' });

  return (
    <div
      className="stage"
      ref={element}
      style={width ? { height: layout.height } : undefined}
      aria-hidden="true"
    >
      {width > 0 && (
        <>
          {(['array', 'output'] as const).map((zone) =>
            values.map((_, index) => {
              const { x, y } = layout.slot(zone, index);
              return (
                <div
                  // biome-ignore lint/suspicious/noArrayIndexKey: a slot is its position
                  key={`${zone}-${index}`}
                  className="slot"
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                    width: layout.chip.width,
                    height: layout.chip.height,
                  }}
                >
                  <span>{zone === 'array' ? `a[${index}]` : `output[${index}]`}</span>
                </div>
              );
            }),
          )}
          {Array.from({ length: 10 }, (_, digit) => {
            const box = layout.box(digit);
            const count = step.counts?.[digit] ?? 0;
            const active = step.digit === digit;
            return (
              // biome-ignore lint/suspicious/noArrayIndexKey: a counter is its digit
              <div key={digit} className={active ? 'bin on' : 'bin'} style={box} data-bucket={digit}>
                <output className={active ? 'counter on' : 'counter'}>{count}</output>
                <b className="empty" data-d={digit} />
              </div>
            );
          })}
          {values.map((n, id) => (
            <Chip
              // A new list brings new numbers, which appear in place instead of flying from the old ones.
              // biome-ignore lint/suspicious/noArrayIndexKey: a value is known by its list and its position in it
              key={`${values.join()}/${id}`}
              id={id}
              n={n}
              width={digits}
              step={step}
              at={layout.position(step.places[id] as (typeof step.places)[number])}
              size={layout.chip}
            />
          ))}
        </>
      )}
    </div>
  );
}
