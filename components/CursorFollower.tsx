'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Theme } from '@/lib/theme';

interface Props { theme: Theme; }

export default function CursorFollower({ theme }: Props) {
  const hLineRef = useRef<HTMLDivElement>(null);
  const vLineRef = useRef<HTMLDivElement>(null);
  const coordRef = useRef<HTMLDivElement>(null);
  const dotRef   = useRef<HTMLDivElement>(null);
  const ringRef  = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const ringTl   = useRef<gsap.core.Timeline | null>(null);
  const active   = (theme === 'modern' || theme === 'light');
  const isLight  = theme === 'light';
  // Ne s'active que sur les appareils avec souris réelle (pas tactile/mobile)
  const [isMouse, setIsMouse] = useState(false);
  const lineColor  = isLight ? 'rgba(0,0,0,0.12)'   : 'rgba(255,255,255,0.12)';
  const dotColor   = isLight ? '#141414'             : '#ffffff';
  const ringColor  = isLight ? 'rgba(0,0,0,0.85)'   : 'rgba(255,255,255,0.85)';
  const coordColor = isLight ? 'rgba(0,0,0,0.4)'    : 'rgba(255,255,255,0.4)';
  const labelColor = isLight ? 'rgba(0,0,0,0.7)'    : 'rgba(255,255,255,0.8)';

  // Détection souris (client-side uniquement)
  useEffect(() => {
    setIsMouse(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  }, []);

  useEffect(() => {
    const styleEl = document.getElementById('cursor-none-global');
    if (styleEl) styleEl.remove();
    if (!active || !isMouse) return;

    const style = document.createElement('style');
    style.id = 'cursor-none-global';
    style.textContent = '* { cursor: none !important; }';
    document.head.appendChild(style);

    const hLine = hLineRef.current!;
    const vLine = vLineRef.current!;
    const coord = coordRef.current!;
    const dot   = dotRef.current!;
    const ring  = ringRef.current!;
    const label = labelRef.current!;

    gsap.set([hLine, vLine, coord, dot], { opacity: 0 });
    gsap.set([ring, label], { opacity: 0, scale: 0.6 });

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

    let showed    = false;
    let hovering  = false;

    const onMove = (e: MouseEvent) => {
      if (!showed) {
        gsap.to([hLine, vLine, coord, dot], { opacity: 1, duration: 0.25, overwrite: 'auto' });
        showed = true;
      }
      xLine(e.clientX);  yLine(e.clientY);
      xCoord(e.clientX); yCoord(e.clientY);
      xDot(e.clientX);   yDot(e.clientY);
      xRing(e.clientX);  yRing(e.clientY);
      xLabel(e.clientX); yLabel(e.clientY);

      if (!hovering) {
        const pad = (n: number) => String(Math.round(n)).padStart(4, '0');
        coord.textContent = `X: ${pad(e.clientX)}  Y: ${pad(e.clientY)}`;
      }
    };

    const onLeaveDoc = () => {
      gsap.to([hLine, vLine, coord, dot, ring, label], { opacity: 0, duration: 0.3 });
      showed   = false;
      hovering = false;
      if (ringTl.current) { ringTl.current.kill(); ringTl.current = null; }
    };

    const onHoverIn = () => {
      if (hovering) return;
      hovering = true;

      // Kill previous timeline cleanly then reset ring to known state
      if (ringTl.current) { ringTl.current.kill(); ringTl.current = null; }
      gsap.set(ring, { scale: 0.6, opacity: 0 });
      gsap.killTweensOf(coord, 'opacity');   // annule tout tween d'opacité actif avant le set
      gsap.set(coord, { opacity: 0 });

      // Build a fresh timeline: fade-in → pulse loop
      ringTl.current = gsap.timeline()
        .to(ring, { opacity: 1, scale: 1, duration: 0.2, ease: 'back.out(2)' })
        .to(ring, { scale: 1.18, repeat: -1, yoyo: true, duration: 0.55, ease: 'sine.inOut' });

      gsap.to([hLine, vLine], { opacity: 0.5, duration: 0.15, overwrite: 'auto' });
      gsap.to(dot,   { opacity: 0, scale: 0, duration: 0.15, overwrite: 'auto' });
      gsap.to(label, { opacity: 1, duration: 0.2, overwrite: 'auto' });
    };

    const onHoverOut = () => {
      if (!hovering) return;
      hovering = false;

      // Kill pulse, hide ring smoothly from its current scale
      if (ringTl.current) { ringTl.current.kill(); ringTl.current = null; }
      gsap.to(ring, { opacity: 0, scale: 0.6, duration: 0.2 });

      gsap.killTweensOf(label, 'opacity');   // annule tout tween d'opacité actif avant le set
      gsap.set(label, { opacity: 0 });

      gsap.to([hLine, vLine], { opacity: 1, duration: 0.2, overwrite: 'auto' });
      gsap.to(dot,   { opacity: 1, scale: 1, duration: 0.2, ease: 'back.out(2)', overwrite: 'auto' });
      gsap.to(coord, { opacity: 1, duration: 0.2, overwrite: 'auto' });
    };

    // Bind mouseenter/mouseleave on all interactive elements + HackerLink divs
    const SELECTOR = 'a, button, [data-cursor-hover]';
    const bindHover = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach(el => {
        el.removeEventListener('mouseenter', onHoverIn);
        el.removeEventListener('mouseleave', onHoverOut);
        el.addEventListener('mouseenter', onHoverIn);
        el.addEventListener('mouseleave', onHoverOut);
      });
    };

    bindHover();
    const t1 = setTimeout(bindHover, 500);
    const t2 = setTimeout(bindHover, 1200);

    window.addEventListener('mousemove', onMove);
    document.documentElement.addEventListener('mouseleave', onLeaveDoc);

    return () => {
      style.remove();
      clearTimeout(t1);
      clearTimeout(t2);
      if (ringTl.current) { ringTl.current.kill(); ringTl.current = null; }
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeaveDoc);
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach(el => {
        el.removeEventListener('mouseenter', onHoverIn);
        el.removeEventListener('mouseleave', onHoverOut);
      });
    };
  }, [active, isMouse]);

  if (!active || !isMouse) return null;

  return (
    <>
      <div ref={hLineRef}
        className="fixed top-0 left-0 w-screen pointer-events-none z-[9998]"
        style={{ height: 1, background: lineColor, willChange: 'transform', opacity: 0 }}
      />
      <div ref={vLineRef}
        className="fixed top-0 left-0 h-screen pointer-events-none z-[9998]"
        style={{ width: 1, background: lineColor, willChange: 'transform', opacity: 0 }}
      />
      <div ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{ width: 3, height: 3, marginLeft: -1.5, marginTop: -1.5, background: dotColor, willChange: 'transform', opacity: 0 }}
      />
      <div ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{ width: 22, height: 22, marginLeft: -11, marginTop: -11, border: `1px solid ${ringColor}`, willChange: 'transform', opacity: 0 }}
      />
      <div ref={coordRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] font-mono select-none"
        style={{ fontSize: '0.6rem', letterSpacing: '0.08em', marginLeft: 14, marginTop: 10, color: coordColor, willChange: 'transform', whiteSpace: 'nowrap', opacity: 0 }}
      />
      <div ref={labelRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] font-mono select-none"
        style={{ fontSize: '0.75rem', letterSpacing: '0.22em', marginLeft: 16, marginTop: 8, color: labelColor, willChange: 'transform', whiteSpace: 'nowrap', opacity: 0 }}
      >
        [ ENTER ]
      </div>
    </>
  );
}
