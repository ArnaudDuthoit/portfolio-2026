'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Theme, ThemeClasses } from '@/lib/theme';
import HackerLink from './HackerLink';

const ExternalIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
    <path d="M7 1h4v4M11 1L5 7M2 3h3M2 3v7h7V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const projects = [
  'Lorem ipsum project',
  'Dolor sit amet',
  'Consectetur adipiscing',
  'Sed do eiusmod tempor',
  'Ut labore et dolore',
  'Magna aliqua project',
  'Enim ad minim',
  'Veniam quis nostrud',
  'Exercitation ullamco',
];

interface Props {
  theme: Theme;
  t: ThemeClasses;
}

export default function Projects({ theme, t }: Props) {
  const isRetro = theme === 'retro';
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (theme !== 'modern' || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.3 });

      tl.fromTo('[data-g="projects-label"]',
        { opacity: 0, x: -24 },
        { opacity: 1, x: 0, duration: 0.5 }
      )
      .fromTo('[data-g="project-link"]',
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.3, stagger: 0.06 },
        '-=0.2'
      );
    }, containerRef);

    return () => ctx.revert();
  }, [theme]);

  return (
    <div ref={containerRef}>
      <div data-g="projects-label" className={`${t.sectionLabel} ${isRetro ? 'animate-flash' : ''}`}>
        Projets
      </div>

      {projects.map((name, i) => (
        <HackerLink
          key={name}
          label={name}
          data-g="project-link"
          className={`${t.projectLink} ${isRetro ? 'animate-retropop' : ''}`}
          style={isRetro ? { animationDelay: `${i * 0.08}s` } : {}}
          prefix={<ExternalIcon />}
          active={!isRetro}
        />
      ))}
    </div>
  );
}
