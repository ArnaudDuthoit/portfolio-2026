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
  const ringRef   = useRef<HTMLDivElement>(null);
  const labelRef  = useRef<HTMLDivElement>(null);
  const active    = theme === 'modern';
  const isHovered = useRef(false);

  useEffect(() => {
    const styleEl = document.getElementById('cursor-none-global');
    if (styleEl) styleEl.remove();
    if (!active) return;

    const style = document.createElement('style');
    style.id    = 'cursor-none-global';
    style.textContent = '* { cursor: none !important; }';
    document.head.appendChild(style);

    const hLine = hLineRef.current!;
    const vLine = vLineRef.current!;
    const coord = coordRef.current!;
    const dot   = dotRef.current!;
    const ring  = ringRef.current!;
    const label = labelRef.current!;

    gsap.set([hLine, vLine, coord, dot, ring, label], { opacity: 0 });

    const xLine  = gsap.quickTo(vLine,  'x', { duration: 0.18, ease: 'power2.out' });
    const yLine  = gsap.quickTo(hLine,  'y', { duration: 0.18, ease: 'power2.out' });
    const xCoord = gsap.quickTo(coord,  'x', { duration: 0.18, ease: 'power2.out' });
    const yCoord = gsap.quickTo(coord,  'y', { duration: 0.18, ease: 'power2.out' });
    const xDot   = gsap.quickTo(dot,    'x', { duration: 0.06, ease: 'none' });
    const yDot   = gsap.quickTo(dot,    'y', { duration: 0.06, ease: 'none' });
    const xRing  = gsap.quickTo(ring,   'x', { duration: 0.18, ease: 'power2.out' });
    const yRing  = gsap.quickTo(ring,   'y', { duration: 0.18, ease: 'power2.out' });
    const xLabel = gsap.quickTo(label,  'x', { duration: 0.18, ease: 'power2.out' });
    const yLabel = gsap.quickTo(label,  'y', { duration: 0.18, ease: 'power2.out' });

    let showed = false;

    const onMove = (e: MouseEvent) => {
      if (!showed) {
        gsap.to([hLine, vLine, coord, dot], { opacity: 1, duration: 0.25 });
        showed = true;
      }
      xLine(e.clientX);  yLine(e.clientY);
      xCoord(e.clientX); yCoord(e.clientY);
      xDot(e.clientX);   yDot(e.clientY);
      xRing(e.clientX);  yRing(e.clientY);
      xLabel(e.clientX); yLabel(e.clientY);

      if (!isHovered.current) {
        const pad = (n: number) => String(Math.round(n)).padStart(4, '0');
        coord.textContent = `X: ${pad(e.clientX)}  Y: ${pad(e.clientY)}`;
      }
    };

    const onLeaveDoc = () => {
      gsap.to([hLine, vLine, coord, dot, ring, label], { opacity: 0, duration: 0.3 });
      showed = false;
    };

    const onHoverIn = () => {
      isHovered.current = true;
      // Lignes plus visibles
      gsap.to([hLine, vLine], { opacity: 0.5, duration: 0.15 });
      // Dot disparaît
      gsap.to(dot, { scale: 0, opacity: 0, duration: 0.15 });
      // Ring cible apparaît + pulse
      gsap.killTweensOf(ring);
      gsap.to(ring, { opacity: 1, scale: 1, duration: 0.2, ease: 'back.out(2)' });
      gsap.to(ring, {
        scale: 1.15, repeat: -1, yoyo: true,
        duration: 0.6, ease: 'sine.inOut', delay: 0.2,
      });
      // Coordonnées → label [ ENTER ]
      gsap.to(coord, { opacity: 0, duration: 0.1 });
      gsap.to(label, { opacity: 1, duration: 0.2, delay: 0.05 });
    };

    const onHoverOut = () => {
      isHovered.current = false;
      gsap.to([hLine, vLine], { opacity: 1, duration: 0.2 });
      // Dot revient
      gsap.to(dot, { scale: 1, opacity: 1, duration: 0.2, ease: 'back.out(2)' });
      // Ring disparaît
      gsap.killTweensOf(ring);
      gsap.to(ring, { opacity: 0, scale: 0.6, duration: 0.2 });
      // Label → coordonnées
      gsap.to(label, { opacity: 0, duration: 0.1 });
      gsap.to(coord, { opacity: 1, duration: 0.2, delay: 0.05 });
    };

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
      {/* Dot au repos */}
      <div ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-white"
        style={{ width: 3, height: 3, marginLeft: -1.5, marginTop: -1.5, willChange: 'transform' }}
      />
      {/* Ring cible au survol */}
      <div ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          width: 22, height: 22,
          marginLeft: -11, marginTop: -11,
          border: '1px solid rgba(255,255,255,0.8)',
          willChange: 'transform',
        }}
      />
      {/* Coordonnées au repos */}
      <div ref={coordRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] font-mono text-white/40 select-none"
        style={{ fontSize: '0.6rem', letterSpacing: '0.08em', marginLeft: 14, marginTop: 10, willChange: 'transform', whiteSpace: 'nowrap' }}
      />
      {/* Label [ ENTER ] au survol */}
      <div ref={labelRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] font-mono text-white/80 select-none"
        style={{ fontSize: '0.6rem', letterSpacing: '0.2em', marginLeft: 16, marginTop: 10, willChange: 'transform', whiteSpace: 'nowrap' }}
      >
        [ ENTER ]
      </div>
    </>
  );
}
