import { useMemo } from 'react';
import type { StageProps } from '@/features/visualizer';
import { layoutFor } from '../model/layout';
import { Chip } from './chip';
import { useWidth } from './use-width';
import './stage.css';

/** The array on top and ten buckets below, each one a giant numeral that fills with sand. */
export function BucketStage({ values, trace, step }: StageProps) {
  const [element, width] = useWidth();
  const digits = String(Math.max(...values)).length;
  const deepest = useMemo(
    () =>
      Math.max(
        1,
        ...trace.steps.flatMap((s) => s.places.map((p) => (p.zone === 'bucket' ? p.index + 1 : 0))),
      ),
    [trace],
  );
  const layout = layoutFor({ width, count: values.length, digits, deepest, mode: 'buckets' });

  return (
    <div
      className="stage"
      ref={element}
      style={width ? { height: layout.height } : undefined}
      aria-hidden="true"
    >
      {width > 0 && (
        <>
          {values.map((_, index) => {
            const { x, y } = layout.slot('array', index);
            return (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: a slot is its position
                key={`array-${index}`}
                className="slot"
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                  width: layout.chip.width,
                  height: layout.chip.height,
                }}
              >
                <span>{`a[${index}]`}</span>
              </div>
            );
          })}
          {Array.from({ length: 10 }, (_, digit) => {
            const inside = step.places.filter((p) => p.zone === 'bucket' && p.bucket === digit).length;
            const active = step.hot !== undefined && step.digit === digit;
            // The numeral does not reach the bottom of its line, so the fill spans its top 68%.
            const hidden = inside ? Math.round(68 - (68 * inside) / deepest) : 100;
            return (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: a bucket is its digit
                key={digit}
                className={active ? 'bin on' : 'bin'}
                style={layout.box(digit)}
                data-bucket={digit}
              >
                <b className="empty" data-d={digit} />
                <b className="full" data-d={digit} style={{ clipPath: `inset(${hidden}% 0 0 0)` }} />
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
