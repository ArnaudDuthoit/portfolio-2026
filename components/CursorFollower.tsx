'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Theme } from '@/lib/theme';

interface Props { theme: Theme; }

export default function CursorFollower({ theme }: Props) {
  const hLineRef = useRef<HTMLDivElement>(null);
  const vLineRef = useRef<HTMLDivElement>(null);
  const coordRef = useRef<HTMLDivElement>(null);
  const dotRef   = useRef<HTMLDivElement>(null);
  const active   = theme === 'modern';

  useEffect(() => {
    // Cleanup native cursor style
    const styleEl = document.getElementById('cursor-none-global');
    if (styleEl) styleEl.remove();

    if (!active) return;

    // Force cursor:none on every element (overrides <a> pointer from UA stylesheet)
    const style = document.createElement('style');
    style.id    = 'cursor-none-global';
    style.textContent = '* { cursor: none !important; }';
    document.head.appendChild(style);

    const hLine = hLineRef.current!;
    const vLine = vLineRef.current!;
    const coord = coordRef.current!;
    const dot   = dotRef.current!;

    gsap.set([hLine, vLine, coord, dot], { opacity: 0 });

    const xLine  = gsap.quickTo(vLine,  'x', { duration: 0.18, ease: 'power2.out' });
    const yLine  = gsap.quickTo(hLine,  'y', { duration: 0.18, ease: 'power2.out' });
    const xCoord = gsap.quickTo(coord,  'x', { duration: 0.18, ease: 'power2.out' });
    const yCoord = gsap.quickTo(coord,  'y', { duration: 0.18, ease: 'power2.out' });
    const xDot   = gsap.quickTo(dot,    'x', { duration: 0.06, ease: 'none' });
    const yDot   = gsap.quickTo(dot,    'y', { duration: 0.06, ease: 'none' });

    let showed = false;

    const onMove = (e: MouseEvent) => {
      if (!showed) {
        gsap.to([hLine, vLine, coord, dot], { opacity: 1, duration: 0.25 });
        showed = true;
      }
      xLine(e.clientX);  yLine(e.clientY);
      xCoord(e.clientX); yCoord(e.clientY);
      xDot(e.clientX);   yDot(e.clientY);
      const pad = (n: number) => String(Math.round(n)).padStart(4, '0');
      coord.textContent = `X: ${pad(e.clientX)}  Y: ${pad(e.clientY)}`;
    };

    const onLeaveDoc = () => {
      gsap.to([hLine, vLine, coord, dot], { opacity: 0, duration: 0.3 });
      showed = false;
    };

    // Hover handlers — mouseenter/mouseleave don't bubble, no false positives
    const onHoverIn  = () => {
      gsap.to([hLine, vLine], { opacity: 0.5, duration: 0.15 });
      gsap.to(dot, { scale: 3, duration: 0.2, ease: 'back.out(2)' });
    };
    const onHoverOut = () => {
      gsap.to([hLine, vLine], { opacity: 1, duration: 0.2 });
      gsap.to(dot, { scale: 1, duration: 0.2 });
    };

    // Attach to all interactive elements — rebind after GSAP entrance anims
    const bindHover = () => {
      document.querySelectorAll<HTMLElement>('a, button').forEach(el => {
        el.removeEventListener('mouseenter', onHoverIn);
        el.removeEventListener('mouseleave', onHoverOut);
        el.addEventListener('mouseenter', onHoverIn);
        el.addEventListener('mouseleave', onHoverOut);
      });
    };

    bindHover();
    const t1 = setTimeout(bindHover, 600);
    const t2 = setTimeout(bindHover, 1200);

    window.addEventListener('mousemove', onMove);
    document.documentElement.addEventListener('mouseleave', onLeaveDoc);

    return () => {
      style.remove();
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeaveDoc);
      document.querySelectorAll<HTMLElement>('a, button').forEach(el => {
        el.removeEventListener('mouseenter', onHoverIn);
        el.removeEventListener('mouseleave', onHoverOut);
      });
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      {/* Ligne horizontale */}
      <div ref={hLineRef}
        className="fixed top-0 left-0 w-screen pointer-events-none z-[9998]"
        style={{ height: 1, background: 'rgba(255,255,255,0.12)', willChange: 'transform' }}
      />
      {/* Ligne verticale */}
      <div ref={vLineRef}
        className="fixed top-0 left-0 h-screen pointer-events-none z-[9998]"
        style={{ width: 1, background: 'rgba(255,255,255,0.12)', willChange: 'transform' }}
      />
      {/* Dot central */}
      <div ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-white"
        style={{ width: 3, height: 3, marginLeft: -1.5, marginTop: -1.5, willChange: 'transform' }}
      />
      {/* Coordonnées */}
      <div ref={coordRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] font-mono text-white/40 select-none"
        style={{ fontSize: '0.6rem', letterSpacing: '0.08em', marginLeft: 14, marginTop: 10, willChange: 'transform', whiteSpace: 'nowrap' }}
      />
    </>
  );
}
