'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Theme } from '@/lib/theme';

interface Props {
  theme: Theme;
}

export default function CursorFollower({ theme }: Props) {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef  = useRef<HTMLDivElement>(null);
  const active  = theme === 'modern';

  useEffect(() => {
    if (!active) {
      document.body.style.cursor = '';
      return;
    }

    document.body.style.cursor = 'none';

    const ring = ringRef.current!;
    const dot  = dotRef.current!;

    // Place off-screen initially
    gsap.set([ring, dot], { x: -200, y: -200 });

    // quickTo for smooth following
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.55, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.55, ease: 'power3.out' });
    const xDot  = gsap.quickTo(dot,  'x', { duration: 0.1,  ease: 'none' });
    const yDot  = gsap.quickTo(dot,  'y', { duration: 0.1,  ease: 'none' });

    const onMove = (e: MouseEvent) => {
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);
    };

    // Hover states via event delegation
    const onOver = (e: MouseEvent) => {
      const target = e.target as Element;
      if (target.closest('a, button, [data-cursor-hover]')) {
        gsap.to(ring, { scale: 2.2, opacity: 1, borderColor: 'rgba(255,255,255,0.9)', duration: 0.25, ease: 'power2.out' });
        gsap.to(dot,  { scale: 0.3, opacity: 0.6, duration: 0.2 });
      }
    };

    const onOut = (e: MouseEvent) => {
      const from = (e.target as Element).closest('a, button, [data-cursor-hover]');
      const to   = (e.relatedTarget as Element | null)?.closest?.('a, button, [data-cursor-hover]');
      if (from && from !== to) {
        gsap.to(ring, { scale: 1, opacity: 1, borderColor: 'rgba(255,255,255,0.35)', duration: 0.3, ease: 'power2.out' });
        gsap.to(dot,  { scale: 1, opacity: 1, duration: 0.25 });
      }
    };

    // Click feedback
    const onDown = () => {
      gsap.to(ring, { scale: 0.75, duration: 0.1 });
      gsap.to(dot,  { scale: 1.6,  duration: 0.1 });
    };
    const onUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.2, ease: 'back.out(2)' });
      gsap.to(dot,  { scale: 1, duration: 0.15 });
    };

    // Hide on leave / show on enter
    const onLeaveWindow = () => gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
    const onEnterWindow = () => gsap.to([ring, dot], { opacity: 1, duration: 0.2 });

    window.addEventListener('mousemove',   onMove);
    window.addEventListener('mousedown',   onDown);
    window.addEventListener('mouseup',     onUp);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout',  onOut);
    document.documentElement.addEventListener('mouseleave', onLeaveWindow);
    document.documentElement.addEventListener('mouseenter', onEnterWindow);

    return () => {
      document.body.style.cursor = '';
      window.removeEventListener('mousemove',   onMove);
      window.removeEventListener('mousedown',   onDown);
      window.removeEventListener('mouseup',     onUp);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout',  onOut);
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
      document.documentElement.removeEventListener('mouseenter', onEnterWindow);
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      {/* Ring — lag smooth */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          width:       36,
          height:      36,
          marginLeft:  -18,
          marginTop:   -18,
          border:      '1px solid rgba(255,255,255,0.35)',
          willChange:  'transform',
          mixBlendMode: 'difference',
        }}
      />
      {/* Dot — suit exactement le curseur */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-white"
        style={{
          width:      6,
          height:     6,
          marginLeft: -3,
          marginTop:  -3,
          willChange: 'transform',
          mixBlendMode: 'difference',
        }}
      />
    </>
  );
}
