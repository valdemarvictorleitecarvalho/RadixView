import { type ReactNode, useLayoutEffect, useRef } from 'react';
import './glide.css';

/** A box that takes the height of what is inside it, and moves to a new height instead of jumping there. */
export function Glide({ className, children }: Readonly<{ className?: string; children: ReactNode }>) {
  const box = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const outer = box.current;
    const inner = content.current;
    if (!outer || !inner) return;
    const follow = () => {
      outer.style.height = `${inner.getBoundingClientRect().height}px`;
    };
    follow();
    const observer = new ResizeObserver(follow);
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className={className ? `glide ${className}` : 'glide'}>
      <div ref={content}>{children}</div>
    </div>
  );
}
