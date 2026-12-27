import {
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { Icon } from './icon';
import './dropdown.css';

/** How long the menu stays open after a choice, so that the choice is seen. */
const SETTLE_MS = 220;

/** One entry of a menu. `render` gives it its element, a button or a link, with the props it must carry. */
export type DropdownItem = {
  key: string;
  current: boolean;
  render: (props: { 'aria-current': 'true' | undefined; onClick: () => void }) => ReactNode;
};

type Props = Readonly<{
  /** What the closed button shows. */
  children: ReactNode;
  /** Name of the button, when what it shows does not say it. */
  label?: string;
  items: readonly DropdownItem[];
  className?: string;
  /** Side of the button that the panel keeps when it is wider than the button. */
  align?: 'start' | 'end';
}>;

/**
 * A button that grows into its menu. A mark slides to the entry under the pointer or the focus, and rests on the
 * current one. Escape, a press outside and leaving with the focus close it.
 */
export function Dropdown({ children, label, items, className, align = 'start' }: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const settling = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [open, setOpen] = useState(false);
  const [aimed, setAimed] = useState<number>();
  const current = items.findIndex((item) => item.current);
  const marked = aimed ?? current;

  useEffect(() => () => clearTimeout(settling.current), []);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  const show = () => {
    clearTimeout(settling.current);
    setAimed(undefined);
    setOpen(!open);
  };

  const choose = (index: number) => {
    setAimed(index);
    trigger.current?.focus();
    settling.current = setTimeout(() => setOpen(false), SETTLE_MS);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!open) return;
    if (event.key === 'Escape') {
      setOpen(false);
      trigger.current?.focus();
      return;
    }
    const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const entries = [...(root.current?.querySelectorAll<HTMLElement>('li:not(.mark) > *') ?? [])];
    const at = entries.indexOf(document.activeElement as HTMLElement);
    const next = at < 0 ? (step > 0 ? 0 : entries.length - 1) : (at + step + entries.length) % entries.length;
    entries[next]?.focus();
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: keys bubble here from the button and the entries
    <div
      ref={root}
      className={['drop', align, open && 'open', className].filter(Boolean).join(' ')}
      data-own-keys={open || undefined}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (event.relatedTarget && !root.current?.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="soft drop-button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={id}
        onClick={show}
      >
        {children}
        <Icon name="caret" />
      </button>
      <div className="drop-panel">
        <div className="drop-fold" id={id} inert={!open}>
          <ul
            style={{ '--at': Math.max(marked, 0) } as CSSProperties}
            onPointerLeave={() => setAimed(undefined)}
          >
            <li aria-hidden="true" className={marked < 0 ? 'mark none' : 'mark'} />
            {items.map((item, index) => (
              <li
                key={item.key}
                className={index === marked ? 'aimed' : undefined}
                style={{ '--i': index } as CSSProperties}
                onPointerEnter={() => setAimed(index)}
                onFocus={() => setAimed(index)}
              >
                {item.render({
                  'aria-current': item.current ? 'true' : undefined,
                  onClick: () => choose(index),
                })}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
