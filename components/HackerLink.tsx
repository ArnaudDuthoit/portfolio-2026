'use client';

import { useRef, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*!?><|{}[]~_/\\';

interface Props {
  label: string;
  className?: string;
  href?: string;
  target?: string;
  prefix?: React.ReactNode;
  active?: boolean;
  style?: React.CSSProperties;
  'data-g'?: string;
}

export default function HackerLink({ label, className, href, target, prefix, active = true, style, 'data-g': dataG }: Props) {
  const [display, setDisplay] = useState(label);
  const rafRef = useRef(0);
  const iter = useRef(0);

  const scramble = () => {
    if (!active) return;
    cancelAnimationFrame(rafRef.current);
    iter.current = 0;

    const run = () => {
      const steps = label.length * 4;
      const locked = Math.floor((iter.current / steps) * label.length);

      setDisplay(
        label.split('').map((c, i) => {
          if (c === ' ') return ' ';
          return i < locked ? c : CHARS[Math.floor(Math.random() * CHARS.length)];
        }).join('')
      );

      iter.current++;
      if (locked < label.length) rafRef.current = requestAnimationFrame(run);
      else setDisplay(label);
    };

    rafRef.current = requestAnimationFrame(run);
  };

  const reset = () => {
    cancelAnimationFrame(rafRef.current);
    setDisplay(label);
  };

  const handlers = active ? { onMouseEnter: scramble, onMouseLeave: reset } : {};

  const sharedProps = { className, style, 'data-g': dataG, 'data-cursor-hover': active ? '' : undefined, ...handlers };

  if (href) {
    return <a href={href} target={target} rel={target === '_blank' ? 'noopener noreferrer' : undefined} {...sharedProps}>{prefix}{display}{target === '_blank' && <span className="sr-only"> (nouvel onglet)</span>}</a>;
  }

  return <div {...sharedProps}>{prefix}{display}</div>;
}
