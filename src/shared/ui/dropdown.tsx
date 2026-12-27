import { type CSSProperties, type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { Icon } from './icon';
import './dropdown.css';

/** How long the menu stays open after a choice, so that the choice is seen. */
const SETTLE_MS = 220;

/** How far each arrow moves along the entries. */
const ARROWS: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 };

/** The entry that an arrow leads to, around the ends. With none focused, down starts at the top and up at the end. */
const neighbour = (at: number, step: number, count: number) => {
  if (at >= 0) return (at + step + count) % count;
  return step > 0 ? 0 : count - 1;
};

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

  // Keys and focus bubble here from the button and the entries. The box itself is not a control, so it listens
  // without claiming to be one.
  useEffect(() => {
    const node = root.current;
    if (!node || !open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
        return;
      }
      const step = ARROWS[event.key];
      if (!step) return;
      event.preventDefault();
      const entries = [...node.querySelectorAll<HTMLElement>('li:not(.mark) > *')];
      entries[
        neighbour(entries.indexOf(document.activeElement as HTMLElement), step, entries.length)
      ]?.focus();
    };
    const onFocusOut = (event: FocusEvent) => {
      if (event.relatedTarget && !node.contains(event.relatedTarget as Node)) setOpen(false);
    };
    node.addEventListener('keydown', onKeyDown);
    node.addEventListener('focusout', onFocusOut);
    return () => {
      node.removeEventListener('keydown', onKeyDown);
      node.removeEventListener('focusout', onFocusOut);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className={['drop', align, open && 'open', className].filter(Boolean).join(' ')}
      data-own-keys={open || undefined}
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
