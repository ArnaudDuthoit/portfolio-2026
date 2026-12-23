'use client';

import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import Link from 'next/link';
import Loader from './Loader';
import ManageCookiesButton from './ManageCookiesButton';
import Identity from './Identity';
import Projects from './Projects';
import RetroAd from './RetroAd';
import CursorFollower from './CursorFollower';
import { Theme, themes } from '@/lib/theme';

const VALID_THEMES: Theme[] = ['modern', 'light', 'retro'];

const retroCursor =
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Cpolygon points='0,0 0,16 5,11 8,18 10,17 7,10 13,10' fill='black' stroke='white' stroke-width='1'/%3E%3C/svg%3E") 0 0, default`;

export default function Portfolio() {
  const [loaded,      setLoaded]  = useState(false);
  const [theme, setTheme]        = useState<Theme>('modern');
  const [isGlitching,    setGlitch]       = useState(false);
  const [isClickGlitch,  setClickGlitch]  = useState(false);
  const [clickPos,       setClickPos]     = useState<{ x: number; y: number } | null>(null);
  const glitchKey       = useRef(0);
  const clickGlitchKey  = useRef(0);
  const portfolioRef             = useRef<HTMLDivElement>(null);
  const prevThemeRef             = useRef<Theme | null>(null);
  const animatedRef              = useRef(false);
  // true = souris réelle → animations GSAP actives ; false = mobile/tactile → skip
  const isMouseRef               = useRef(false);

  // Détecte la souris avant le premier paint (useLayoutEffect s'exécute avant useEffect)
  // → isMouseRef est prêt quand le useLayoutEffect d'animation s'exécute
  useLayoutEffect(() => {
    isMouseRef.current = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }, []);

  // Restaurer le thème sauvegardé + skip loader si déjà vu
  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme') as Theme | null;
    if (saved && VALID_THEMES.includes(saved)) setTheme(saved);

    // Intro passée si déjà vue, ou si le visiteur a demandé moins d'animations (réglage système)
    if (localStorage.getItem('portfolio-booted') === '1' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) setLoaded(true);
  }, []);

  const applyTheme = (next: Theme) => {
    setTheme(next);
    localStorage.setItem('portfolio-theme', next);
  };

  // ── Timeline GSAP maître : haut→bas, colonne par colonne ──
  // useLayoutEffect : s'exécute avant le paint → pas de flash entre loader et animation
  useLayoutEffect(() => {
    const prev = prevThemeRef.current;
    prevThemeRef.current = theme;

    if (theme !== 'modern' || !portfolioRef.current || !isMouseRef.current) return;

    const ctx = gsap.context(() => {
      // Loader en cours : masquer tous les éléments immédiatement (avant paint)
      if (!loaded) {
        gsap.set('[data-g]', { opacity: 0 });
        return;
      }

      if (animatedRef.current && prev !== 'retro') return;
      animatedRef.current = true;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Colonne 1 — Identité (t = 0)
      tl.fromTo('[data-g="name"]',         { opacity: 0, y: 30  }, { opacity: 1, y: 0,        duration: 0.65 }, 0)
        .fromTo('[data-g="photo"]',        { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.6  }, 0)
        .fromTo('[data-g="offer"]',        { opacity: 0, y: 12  }, { opacity: 1, y: 0,        duration: 0.35 }, 0.3)
        .fromTo('[data-g="role"]',         { opacity: 0, y: 10  }, { opacity: 1, y: 0,        duration: 0.3  }, 0.5)
        .fromTo('[data-g="location"]',     { opacity: 0, y: 12  }, { opacity: 1, y: 0,        duration: 0.3  }, 0.65)
        .fromTo('[data-g="email"]',        { opacity: 0, x: -16 }, { opacity: 1, x: 0,        duration: 0.3  }, 0.8)
        .fromTo('[data-g="social-link"]',  { opacity: 0, x: -14 }, { opacity: 1, x: 0,        duration: 0.28, stagger: 0.09 }, 1.0)
        .fromTo('[data-g="about-label"]',  { opacity: 0, y: 10  }, { opacity: 1, y: 0,        duration: 0.3  }, 1.3)
        .fromTo('[data-g="about-p"]',      { opacity: 0, y: 8   }, { opacity: 1, y: 0,        duration: 0.3,  stagger: 0.08 }, 1.4)

      // Colonne 2 — Projets (t = 0.4)
        .fromTo('[data-g="projects-label"]', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.35 }, 0.4)
        .fromTo('[data-g="projects-note"]',  { opacity: 0 },         { opacity: 1,        duration: 0.3  }, 0.55)
        .fromTo('[data-g="project-link"]',   { opacity: 0, x: 20  }, { opacity: 1, x: 0, duration: 0.3, stagger: 0.06 }, 0.65)
        .fromTo('[data-g="wip-label"]',      { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.3  }, 1.35)
        .fromTo('[data-g="wip-item"]',       { opacity: 0, x: 20  }, { opacity: 1, x: 0, duration: 0.2,  stagger: 0.07 }, 1.5)
        .fromTo('[data-g="cta"]',            { opacity: 0, y: 10  }, { opacity: 1, y: 0, duration: 0.35 }, 1.75);
    }, portfolioRef);

    return () => ctx.revert();
  }, [theme, loaded]);

  // ── Glow background : radial gradient vert qui suit le curseur (dark seulement) ──
  useEffect(() => {
    const el = portfolioRef.current;
    if (!el) return;

    if (theme !== 'modern') {
      el.style.backgroundImage = '';
      return;
    }

    // Position du curseur dans la fenêtre ; la page peut défiler, on ajoute donc scrollY
    let last: { x: number; y: number } | null = null;
    const draw = () => {
      if (!last) return;
      el.style.backgroundImage =
        `radial-gradient(400px circle at ${last.x}px ${last.y + window.scrollY}px, rgba(74,222,128,0.18), transparent 80%)`;
    };
    const onMove = (e: MouseEvent) => { last = { x: e.clientX, y: e.clientY }; draw(); };
    const onLeave = () => { last = null; el.style.backgroundImage = ''; };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('scroll', draw, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      el.style.backgroundImage = '';
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', draw);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [theme]);

  const t       = themes[theme];
  const isRetro = theme === 'retro';
  const isModern = theme === 'modern' || theme === 'light';

  // Modern ↔ Retro : glitch effect
  const handleRetroToggle = () => {
    if (isGlitching) return;
    glitchKey.current += 1;
    setGlitch(true);
    setTimeout(() => applyTheme(theme === 'retro' ? 'modern' : 'retro'), 320);
    setTimeout(() => setGlitch(false), 750);
  };

  // Click glitch — destruction effect (dark mode only)
  const handleClickGlitch = (e: React.MouseEvent) => {
    if (theme !== 'modern' || isGlitching) return;
    clickGlitchKey.current += 1;
    setClickPos({ x: e.clientX, y: e.clientY });
    setClickGlitch(true);
    setTimeout(() => setClickGlitch(false), 450);
  };

  // Dark ↔ Light : smooth transition, no glitch
  const handleColorScheme = () => {
    applyTheme(theme === 'modern' ? 'light' : 'modern');
  };

  return (
    <>
    {!loaded && <Loader onDone={() => {
      localStorage.setItem('portfolio-booted', '1');
      setLoaded(true);
    }} />}
    <div
      ref={portfolioRef}
      className={`relative min-h-screen flex flex-col transition-colors duration-500 px-5 pt-8 pb-8 sm:px-10 sm:pt-10 ${isRetro ? 'lg:px-[8vw] lg:pt-[5vh] lg:[@media(max-height:800px)]:pt-[3vh] lg:pb-[3vh] compact:pb-[1vh]' : 'spacing-scale lg:px-[6vw] lg:pt-(--sp-l) lg:pb-(--sp-xs)'} ${t.wrapper} ${isGlitching ? 'switch-jitter' : ''} ${isClickGlitch ? 'click-jitter' : ''}`}
      style={isRetro ? { cursor: retroCursor } : {}}
      onClick={handleClickGlitch}
    >
      {/* ── Glitch overlay (theme switch) ── */}
      {isGlitching && (
        <div key={`switch-${glitchKey.current}`} className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
          <div className="switch-layer-r absolute inset-0" style={{ background: '#ff0033', mixBlendMode: 'screen' }} />
          <div className="switch-layer-c absolute inset-0" style={{ background: '#00ffee', mixBlendMode: 'screen' }} />
          <div className="switch-flash absolute inset-0 bg-white" />
        </div>
      )}

      {/* ── Click glitch overlay (dark mode) — zone locale autour du clic ── */}
      {isClickGlitch && clickPos && (() => {
        const S = 120;
        return (
          <div
            key={`click-${clickGlitchKey.current}`}
            className="fixed z-[49] pointer-events-none overflow-hidden"
            style={{ left: clickPos.x - S / 2, top: clickPos.y - S / 2, width: S, height: S }}
          >
            <div className="click-layer-r absolute inset-0" style={{ background: '#ff0033', mixBlendMode: 'screen' }} />
            <div className="click-layer-c absolute inset-0" style={{ background: '#00ffee', mixBlendMode: 'screen' }} />
            <div className="click-flash absolute inset-0 bg-white" />
          </div>
        );
      })()}

      {/* ── Custom cursor (modern & light only) ── */}
      <CursorFollower theme={theme} />

      {/* ── Retro ad ── */}
      {isRetro && <RetroAd />}

      {/* ── Groupe de toggles en bas à droite ── */}
      <div className="order-last self-end mt-4 md:order-none md:self-auto md:mt-0 md:fixed md:bottom-6 md:right-6 z-50 flex items-center gap-2">

        {/* Toggle switch dark / light — modern uniquement */}
        {isModern && (
          <div className="group relative">

            {/* Tooltip */}
            <div className={`
              absolute bottom-full mb-2.5 right-0 whitespace-nowrap pointer-events-none
              opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0
              transition-all duration-200
              font-mono text-[0.6rem] tracking-[0.06em] px-2 py-1 border
              ${theme === 'light'
                ? 'text-[#555] border-[#e0e0dc] bg-[#f5f5f0]'
                : 'text-[#888] border-[#222] bg-[#111]'
              }
            `}>
              Tes yeux, ton choix.
              <span className={`absolute top-full right-3 border-4 border-transparent ${
                theme === 'light' ? 'border-t-[#e0e0dc]' : 'border-t-[#222]'
              }`} />
            </div>

          <button
            onClick={handleColorScheme}
            aria-label={theme === 'modern' ? 'Passer en mode clair' : 'Passer en mode sombre'}
            aria-pressed={theme === 'light'}
            className={`relative flex items-center gap-1.5 px-2 py-1.5 border transition-all duration-300 ${
              theme === 'modern'
                ? 'bg-[#0c0c1a] border-[#2d2b5a]'
                : 'bg-[#fffdf5] border-[#fcd34d]'
            }`}
          >
            {/* Icône lune */}
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
              className={`transition-all duration-300 ${theme === 'light' ? 'text-[#d1d5db]' : 'text-[#818cf8]'}`}>
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>

            {/* Track + pill */}
            <div className={`relative w-8 h-4 rounded-full transition-colors duration-300 ${
              theme === 'light' ? 'bg-[#fbbf24]' : 'bg-[#312e81]'
            }`}>
              <div className={`absolute top-0.5 w-3 h-3 rounded-full transition-all duration-300 ${
                theme === 'light'
                  ? 'translate-x-[18px] bg-white'
                  : 'translate-x-0.5 bg-[#818cf8]'
              }`} />
            </div>

            {/* Icône soleil */}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
              className={`transition-all duration-300 ${theme === 'light' ? 'text-[#f59e0b]' : 'text-[#2a2a2a]'}`}>
              <circle cx="12" cy="12" r="4"/>
              <line x1="12" y1="2"  x2="12" y2="5"/>
              <line x1="12" y1="19" x2="12" y2="22"/>
              <line x1="4.22" y1="4.22"   x2="6.34" y2="6.34"/>
              <line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/>
              <line x1="2"  y1="12" x2="5"  y2="12"/>
              <line x1="19" y1="12" x2="22" y2="12"/>
              <line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/>
              <line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/>
            </svg>
          </button>
          </div>
        )}

        {/* Toggle switch moderne / rétro */}
        <div className="group relative">

          {/* Tooltip "Un petit voyage dans le temps ?" */}
          <div className={`
            absolute bottom-full mb-2.5 right-0 whitespace-nowrap pointer-events-none
            opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0
            transition-all duration-200
            ${isRetro
              ? 'font-retro-body text-[0.75rem] text-[#000080] bg-[#ffffc0] border-2 border-[#000080] px-2 py-1'
              : `font-mono text-[0.6rem] tracking-[0.06em] px-2 py-1 border ${
                  theme === 'light'
                    ? 'text-[#555] border-[#e0e0dc] bg-[#f5f5f0]'
                    : 'text-[#888] border-[#222] bg-[#111]'
                }`
            }
          `}>
            Un petit voyage dans le temps ?
            {/* Flèche vers le bas */}
            <span className={`absolute top-full right-3 border-4 border-transparent ${
              isRetro
                ? 'border-t-[#000080]'
                : theme === 'light' ? 'border-t-[#e0e0dc]' : 'border-t-[#222]'
            }`} />
          </div>

        <button
          onClick={handleRetroToggle}
          aria-label={isRetro ? 'Passer en mode moderne' : 'Passer en mode rétro'}
          aria-pressed={isRetro}
          className={`relative flex items-center gap-1.5 px-2 py-1.5 border transition-all duration-300 ${
            isRetro
              ? 'bg-[#d4d0c8] border-[#808080] text-black'
              : theme === 'light'
                ? 'bg-white border-[#86efac]'
                : 'bg-[#060e06] border-[#14532d]'
          }`}
          style={isRetro ? { border: '2px outset #fff' } : {}}
        >
          {/* Icône moderne — terminal >_ */}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            className={`transition-all duration-300 ${
              isRetro ? 'text-[#808080]' : theme === 'light' ? 'text-[#16a34a]' : 'text-[#4ade80]'
            }`}>
            <polyline points="4 17 10 11 4 5"/>
            <line x1="12" y1="19" x2="20" y2="19"/>
          </svg>

          {/* Track + pill */}
          <div className={`relative w-8 h-4 rounded-full transition-colors duration-300 ${
            isRetro ? 'bg-[#000080]' : theme === 'light' ? 'bg-[#16a34a]' : 'bg-[#14532d]'
          }`}>
            <div className={`absolute top-0.5 w-3 h-3 rounded-full transition-all duration-300 ${
              isRetro
                ? 'translate-x-[18px] bg-[#ffff00]'
                : theme === 'light'
                  ? 'translate-x-0.5 bg-white'
                  : 'translate-x-0.5 bg-[#4ade80]'
            }`} />
          </div>

          {/* Icône rétro — floppy disk */}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            className={`transition-all duration-300 ${
              isRetro ? 'text-[#000080]' : theme === 'light' ? 'text-[#d1d5db]' : 'text-[#1a2a1a]'
            }`}>
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
            <polyline points="17 21 17 13 7 13 7 21"/>
            <polyline points="7 3 7 8 15 8"/>
          </svg>
        </button>
        </div> {/* /group retro toggle */}

      </div> {/* /fixed bottom-right wrapper */}

      <main className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(0,3fr)_minmax(0,5fr)] gap-10 md:gap-12 lg:gap-[5vw] mt-6 lg:mt-0 items-start ${!isRetro ? 'flex-1 content-start lg:items-stretch' : ''}`}>
        <section aria-label="Identité"><Identity  theme={theme} t={t} /></section>
        <section id="projets" aria-label="Projets"><Projects  theme={theme} t={t} /></section>
      </main>

      {/* ── Pied de page : mentions légales, confidentialité, cookies ── */}
      <div className={`mt-6 ${isRetro ? 'lg:mt-3' : 'lg:mt-(--sp-s)'} flex flex-wrap gap-x-5 font-mono text-[0.55rem] [&>*]:py-1.5 [&>*]:inline-block tracking-[0.08em] uppercase ${
        isRetro ? 'text-[#000080]' : theme === 'light' ? 'text-[#666]' : 'text-[#888]'
      }`}>
        {[
          { href: '/mentions-legales', label: 'mentions légales' },
          { href: '/mentions-legales#confidentialite', label: 'confidentialité' },
        ].map(({ href, label }) => (
          <Link key={href} href={href} className={`transition-colors duration-200 ${isRetro ? 'hover:text-[#00006a]' : theme === 'light' ? 'hover:text-[#333]' : 'hover:text-[#bbb]'}`}>
            {label}
          </Link>
        ))}
        <ManageCookiesButton className={`uppercase cursor-pointer transition-colors duration-200 ${isRetro ? 'hover:text-[#00006a]' : theme === 'light' ? 'hover:text-[#333]' : 'hover:text-[#bbb]'}`} />
      </div>
    </div>
    </>
  );
}
