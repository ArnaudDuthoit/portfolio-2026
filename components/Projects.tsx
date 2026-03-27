'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Theme, ThemeClasses } from '@/lib/theme';
import HackerLink from './HackerLink';

const ExternalIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
    <path d="M7 1h4v4M11 1L5 7M2 3h3M2 3v7h7V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const projects = [
  { name: 'Lorem ipsum project' },
  { name: 'Dolor sit amet' },
  { name: 'Consectetur adipiscing' },
  { name: 'Sed do eiusmod tempor' },
  { name: 'Ut labore et dolore' },
  { name: 'Magna aliqua project' },
  { name: 'Enim ad minim' },
  { name: 'Veniam quis nostrud' },
  { name: 'Exercitation ullamco' },
];

interface Props {
  theme: Theme;
  t: ThemeClasses;
}

export default function Projects({ theme, t }: Props) {
  const isRetro = theme === 'retro';
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Track mouse globally
  useEffect(() => {
    const onMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // GSAP entrance
  useEffect(() => {
    if (theme !== 'modern' || !containerRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.3 });
      tl.fromTo('[data-g="projects-label"]',
        { opacity: 0, x: -24 },
        { opacity: 1, x: 0, duration: 0.5 }
      ).fromTo('[data-g="project-link"]',
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.3, stagger: 0.06 },
        '-=0.2'
      );
    }, containerRef);
    return () => ctx.revert();
  }, [theme]);

  return (
    <div
      ref={containerRef}
      onMouseLeave={() => !isRetro && setHovered(null)}
    >
      <div data-g="projects-label" className={`${t.sectionLabel} ${isRetro ? 'animate-flash' : ''}`}>
        {!isRetro && <span style={{ color: theme === 'light' ? '#aaa' : '#4ade80', marginRight: 10, letterSpacing: 'normal', textTransform: 'none' }}>//</span>}
        Projets
      </div>
      {t.projectsNote && <span className={t.projectsNote}>travaux choisis — pas tous.</span>}

      {projects.map(({ name }, i) => (
        <div key={name} onMouseEnter={() => !isRetro && setHovered(i)}>
          <HackerLink
            label={name}
            data-g="project-link"
            className={`${t.projectLink} ${isRetro ? 'animate-retropop' : ''}`}
            style={isRetro ? { animationDelay: `${i * 0.08}s` } : {}}
            prefix={<ExternalIcon />}
            active={!isRetro}
          />
        </div>
      ))}

      {/* Hover preview — modern mode only */}
      {!isRetro && hovered !== null && (() => {
        const W = 320, H = 200;
        const rawLeft = mousePos.x - W - 28;
        const left = rawLeft < 8 ? mousePos.x + 28 : rawLeft;
        const top = Math.max(8, mousePos.y - H / 2);
        return (
          <div
            className="fixed z-50 pointer-events-none preview-enter"
            style={{ left, top }}
          >
            <div className="overflow-hidden rounded-lg border border-white/10 shadow-2xl bg-neutral-900">
              {/* Browser chrome bar */}
              <div className="flex items-center gap-1.5 px-3 py-2 bg-neutral-800 border-b border-white/10">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                <span className="ml-2 flex-1 text-[10px] text-white/30 font-mono truncate">
                  arnaudduthoit.fr/{projects[hovered].name.toLowerCase().replace(/\s+/g, '-')}
                </span>
              </div>
              <img
                src={`https://picsum.photos/seed/${hovered + 77}/320/200`}
                alt={`Aperçu ${projects[hovered].name}`}
                width={W}
                height={H}
                className="block object-cover"
              />
            </div>
          </div>
        );
      })()}
    </div>
  );
}
