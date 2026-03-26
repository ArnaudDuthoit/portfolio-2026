'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Theme } from '@/lib/theme';

interface Props { theme: Theme; }

export default function CursorFollower({ theme }: Props) {
  const hLineRef  = useRef<HTMLDivElement>(null);
  const vLineRef  = useRef<HTMLDivElement>(null);
  const coordRef  = useRef<HTMLDivElement>(null);
  const dotRef    = useRef<HTMLDivElement>(null);
  const active    = theme === 'modern';

  useEffect(() => {
    if (!active) {
      document.body.style.cursor = '';
      return;
    }
    document.body.style.cursor = 'none';

    const hLine = hLineRef.current!;
    const vLine = vLineRef.current!;
    const coord = coordRef.current!;
    const dot   = dotRef.current!;

    // start off-screen
    gsap.set([hLine, vLine, coord, dot], { opacity: 0 });

    const xLine = gsap.quickTo(vLine,  'x', { duration: 0.18, ease: 'power2.out' });
    const yLine = gsap.quickTo(hLine,  'y', { duration: 0.18, ease: 'power2.out' });
    const xCoord = gsap.quickTo(coord, 'x', { duration: 0.18, ease: 'power2.out' });
    const yCoord = gsap.quickTo(coord, 'y', { duration: 0.18, ease: 'power2.out' });
    const xDot  = gsap.quickTo(dot,   'x', { duration: 0.06, ease: 'none' });
    const yDot  = gsap.quickTo(dot,   'y', { duration: 0.06, ease: 'none' });

    let visible = false;

    const onMove = (e: MouseEvent) => {
      if (!visible) {
        gsap.to([hLine, vLine, coord, dot], { opacity: 1, duration: 0.25 });
        visible = true;
      }
      xLine(e.clientX);
      yLine(e.clientY);
      xCoord(e.clientX);
      yCoord(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);

      // update coordinates text
      const padded = (n: number) => String(Math.round(n)).padStart(4, '0');
      coord.textContent = `X: ${padded(e.clientX)}  Y: ${padded(e.clientY)}`;
    };

    const onLeave = () => { gsap.to([hLine, vLine, coord, dot], { opacity: 0, duration: 0.3 }); visible = false; };
    const onEnter = () => { if (visible) gsap.to([hLine, vLine, coord, dot], { opacity: 1, duration: 0.2 }); };

    // Hover on interactives — brighten crosshair
    const onOver = (e: MouseEvent) => {
      if ((e.target as Element).closest('a, button')) {
        gsap.to([hLine, vLine], { opacity: 0.35, duration: 0.2 });
        gsap.to(dot, { scale: 2.5, duration: 0.2 });
      }
    };
    const onOut = (e: MouseEvent) => {
      const from = (e.target as Element).closest('a, button');
      const to   = (e.relatedTarget as Element | null)?.closest?.('a, button');
      if (from && from !== to) {
        gsap.to([hLine, vLine], { opacity: 0.12, duration: 0.2 });
        gsap.to(dot, { scale: 1, duration: 0.2 });
      }
    };

    window.addEventListener('mousemove', onMove);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout',  onOut);

    return () => {
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout',  onOut);
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      {/* Ligne horizontale pleine largeur */}
      <div
        ref={hLineRef}
        className="fixed top-0 left-0 w-screen pointer-events-none z-[9998]"
        style={{ height: 1, background: 'rgba(255,255,255,0.12)', willChange: 'transform' }}
      />

      {/* Ligne verticale pleine hauteur */}
      <div
        ref={vLineRef}
        className="fixed top-0 left-0 h-screen pointer-events-none z-[9998]"
        style={{ width: 1, background: 'rgba(255,255,255,0.12)', willChange: 'transform' }}
      />

      {/* Dot central */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-white"
        style={{ width: 3, height: 3, marginLeft: -1.5, marginTop: -1.5, willChange: 'transform' }}
      />

      {/* Coordonnées */}
      <div
        ref={coordRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] font-mono text-white/40 select-none"
        style={{
          fontSize:    '0.6rem',
          letterSpacing: '0.08em',
          marginLeft:  14,
          marginTop:   10,
          willChange:  'transform',
          whiteSpace:  'nowrap',
        }}
      />
    </>
  );
}
