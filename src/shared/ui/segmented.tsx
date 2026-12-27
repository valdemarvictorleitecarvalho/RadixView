import type { CSSProperties } from 'react';
import './segmented.css';

type Props<T extends string> = Readonly<{
  label: string;
  /** Shows the label beside the control, not only to a screen reader. */
  labelled?: boolean;
  options: readonly { value: T; name: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}>;

/** A choice between a few options of equal width, with a thumb that slides to the chosen one. */
export function Segmented<T extends string>({
  label,
  labelled,
  options,
  value,
  onChange,
  className,
}: Props<T>) {
  const at = options.findIndex((option) => option.value === value);
  return (
    <fieldset className={className ? `segmented ${className}` : 'segmented'}>
      <legend className={labelled ? undefined : 'sr'}>{label}</legend>
      <div className="track" style={{ '--at': at, '--of': options.length } as CSSProperties}>
        <i className="thumb" />
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
          >
            {option.name}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
