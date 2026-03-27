'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Theme, ThemeClasses } from '@/lib/theme';
import HackerLink from './HackerLink';

interface ExpItem {
  num: string;
  title: string;
  company: string;
  desc: string;
  date: string;
}

const current: ExpItem[] = [
  {
    num: '01',
    title: 'Développeur',
    company: "canopea agence de com'",
    desc: "Canopea vous accompagne dans tous vos projets de communication. Je prends en charge l'intégralité du cycle de conception web — de l'analyse du besoin et du design jusqu'au développement, la mise en ligne et la formation des équipes à l'utilisation du site. En parallèle, j'accompagne les entreprises dans la mise en place de workflows automatisés par IA pour optimiser leurs processus internes, et dans la gestion de leurs campagnes Google Ads.",
    date: 'depuis janvier 2020',
  },
];

const past: ExpItem[] = [
  {
    num: '01',
    title: 'Développeur',
    company: "canopea agence de com'",
    desc: 'Canopea vous accompagne dans tous vos projets de communication.',
    date: 'depuis janvier 2020',
  },
];

interface Props {
  theme: Theme;
  t: ThemeClasses;
}

function ExpEntry({ item, t, isRetro }: { item: ExpItem; t: ThemeClasses; isRetro: boolean; }) {
  return (
    <div className={t.expBlock} style={isRetro ? { border: '2px outset #fff' } : {}}>
      <div className={t.expNum}>{item.num}</div>
      <div className={t.expTitle}>
        {item.title} @{' '}
        <HackerLink href="#" label={item.company} className={t.expTitleLink} active={!isRetro} />
        {!isRetro && <span className={t.expDate} style={{ display: 'inline', marginLeft: '0.75rem' }}>{item.date}</span>}
      </div>
      {isRetro && <div className={t.expDate}>{item.date}</div>}
      <div className={t.expDesc}>{item.desc}</div>
    </div>
  );
}

export default function Experience({ theme, t }: Props) {
  const isRetro = theme === 'retro';
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (theme !== 'modern' || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.15 });

      tl.fromTo('[data-g="section-label"]',
        { opacity: 0, x: -24 },
        { opacity: 1, x: 0, duration: 0.5 }
      )
      .fromTo('[data-g="exp-block"]',
        { opacity: 0, x: 30, rotateX: 8 },
        { opacity: 1, x: 0, rotateX: 0, duration: 0.6, stagger: 0.15 },
        '-=0.2'
      )
      .fromTo('[data-g="period-label"]',
        { opacity: 0, x: -24 },
        { opacity: 1, x: 0, duration: 0.5 },
        '-=0.1'
      );
    }, containerRef);

    return () => ctx.revert();
  }, [theme]);

  return (
    <div ref={containerRef} className="flex flex-col" style={{ gap: isRetro ? '3rem' : '3rem' }}>

      {/* ── BLOC 1 : En ce moment ── */}
      <div>
        <div data-g="section-label" className={`${t.sectionLabel} ${isRetro ? 'animate-flash' : ''}`}>
          {!isRetro && <span style={{ color: theme === 'light' ? '#aaa' : '#4ade80', marginRight: 10, letterSpacing: 'normal', textTransform: 'none' }}>//</span>}
          En ce moment
        </div>
        {current.map((item) => (
          <div key={`current-${item.num}`} data-g="exp-block">
            <ExpEntry item={item} t={t} isRetro={isRetro} />
          </div>
        ))}
      </div>

      {/* ── BLOC 2 : Avant ── */}
      <div>
        <div data-g="period-label" className={`${t.periodLabel} ${isRetro ? 'animate-flash' : ''}`}
          style={isRetro ? { animationDelay: '0.8s' } : {}}>
          {!isRetro && <span style={{ color: theme === 'light' ? '#aaa' : '#4ade80', marginRight: 10, letterSpacing: 'normal', textTransform: 'none' }}>//</span>}
          Avant
        </div>
        {past.map((item) => (
          <div key={`past-${item.num}`} data-g="exp-block">
            <ExpEntry item={item} t={t} isRetro={isRetro} />
          </div>
        ))}
      </div>

    </div>
  );
}
