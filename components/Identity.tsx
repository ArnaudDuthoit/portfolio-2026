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

const socials = [
  { name: 'linkedin', href: 'https://www.linkedin.com/in/arnaud-duthoit/' },
  { name: 'github',   href: 'https://github.com/ArnaudDuthoit' },
  { name: 'strava',   href: 'https://www.strava.com/athletes/116250148' },
];

interface Props {
  theme: Theme;
  t: ThemeClasses;
}

export default function Identity({ theme, t }: Props) {
  const isRetro = theme === 'retro';
  const containerRef = useRef<HTMLDivElement>(null);
  const [visitors, setVisitors] = useState('004217');

  useEffect(() => {
    const n = Math.floor(Math.random() * (18000 - 2500 + 1)) + 2500;
    setVisitors(String(n).padStart(6, '0'));
  }, []);

  useEffect(() => {
    if (theme !== 'modern' || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo('[data-g="name"]',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.9 }
      )
      .fromTo('[data-g="role"]',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4 },
        '-=0.5'
      )
      .fromTo('[data-g="tagline"]',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=0.5'
      )
      .fromTo('[data-g="location"]',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.45 },
        '-=0.3'
      )
      .fromTo('[data-g="email"]',
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.4 },
        '-=0.2'
      )
      .fromTo('[data-g="photo"]',
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.6 },
        '-=0.1'
      )
      .fromTo('[data-g="social-label"]',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.4 },
        '-=0.1'
      )
      .fromTo('[data-g="social-link"]',
        { opacity: 0, x: -16 },
        { opacity: 1, x: 0, duration: 0.35, stagger: 0.1 },
        '-=0.2'
      )
      .fromTo('[data-g="stack-label"]',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4 },
        '-=0.1'
      )
      .fromTo('[data-g="stack-item"]',
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.3, stagger: 0.08 },
        '-=0.2'
      );
    }, containerRef);

    return () => ctx.revert();
  }, [theme]);

  return (
    <div ref={containerRef} className="flex flex-col" style={{ gap: isRetro ? '1.5rem' : '2.5rem' }}>

      {/* ── BLOC 1 : Identité ── */}
      <div>
        {isRetro && (
          <div className="bg-[#000080] text-white font-sans text-[0.7rem] font-bold px-1.5 py-0.5 mb-1 animate-flash">
            🖥️ arnaud_duthoit.exe
          </div>
        )}

        <div
          data-g="name"
          className={`${t.name} ${isRetro ? 'animate-glitch' : ''}`}
          style={isRetro ? { fontFamily: '"Arial Black", Arial, sans-serif', textShadow: '2px 2px #fff, 3px 3px #000' } : {}}
        >
          Arnaud Duthoit
          {isRetro && <span className="animate-blink text-yellow-400"> ★</span>}
        </div>

        {isRetro
          ? <div className={t.role}>★ Développeur Web ★</div>
          : <div data-g="role" className={t.role}>Développeur Web</div>
        }
        {!isRetro && <div data-g="tagline" className={t.tagline}>nerd. running. passionné.</div>}

        {isRetro && (
          <div className="overflow-hidden whitespace-nowrap text-[0.7rem] text-[#800000] mt-2" style={{ fontFamily: '"Comic Sans MS", cursive' }}>
            <span className="inline-block animate-marquee">
              ✨ Bienvenue sur mon site ✨ — pokemon. football. jeux vidéos. ✨
            </span>
          </div>
        )}

        <div data-g="location" className={t.location}>Aulnoye-Aymeries / Hauts-de-France</div>

        <div data-g="email" className="mt-4">
          <HackerLink
            href="mailto:contact@arnaudduthoit.fr"
            label="contact@arnaudduthoit.fr"
            className={t.emailLink}
            active={!isRetro}
          />
        </div>

        {isRetro && (
          <div className="font-mono text-[0.65rem] mt-2 bg-black px-1.5 py-0.5 inline-block animate-rainbow">
            👁 Visiteurs : {visitors}
          </div>
        )}

        {!isRetro ? (
          <div data-g="photo" className="mt-5 w-[130px] h-[160px] overflow-hidden relative">
            <img
              src="/Photo arnaud moderne.png"
              alt="Arnaud Duthoit"
              className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ${theme === 'light' ? 'opacity-0' : 'opacity-100'}`}
            />
            <img
              src="/Photo arnaud light.png"
              alt="Arnaud Duthoit"
              className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ${theme === 'light' ? 'opacity-100' : 'opacity-0'}`}
            />
          </div>
        ) : (
          <div className="mt-3 animate-float w-fit">
            <div style={{ border: '3px ridge #fff', padding: '3px', background: '#c0c0c0', display: 'inline-block' }}>
              <div style={{ border: '2px inset #808080', padding: '2px', background: '#c0c0c0' }}>
                <img
                  src="/Photo arnaud retro.png"
                  alt="Arnaud Duthoit"
                  style={{
                    width: '140px',
                    height: '160px',
                    objectFit: 'cover',
                    objectPosition: 'top',
                    display: 'block',
                    filter: 'contrast(1.05) saturate(0.75) brightness(0.95)',
                  }}
                />
              </div>
            </div>
            <div style={{ fontFamily: 'monospace', fontSize: '0.6rem', color: '#000080', textAlign: 'center', marginTop: '2px' }}>
              📁 arnaud.gif [140×160]
            </div>
          </div>
        )}
      </div>

      {/* ── BLOC 2 : Réseaux sociaux ── */}
      <div>
        <div data-g="social-label" className={t.socialLabel}>
          {!isRetro && <span style={{ color: theme === 'light' ? '#aaa' : '#4ade80', marginRight: 10, letterSpacing: 'normal', textTransform: 'none' }}>//</span>}
          Me retrouver ailleurs
        </div>
        {socials.map(({ name, href }) => (
          <HackerLink
            key={name}
            label={name}
            href={href}
            data-g="social-link"
            className={t.socialLink}
            prefix={<ExternalIcon />}
            active={!isRetro}
          />
        ))}
      </div>

      {/* ── BLOC 3 : Stack ── */}
      {isRetro ? (
        <div>
          <div className={t.socialLabel}>💾 Mon arsenal</div>
          <div style={{ border: '2px inset #808080', background: '#d4d0c8', padding: '5px 8px' }}>
            {[
              { label: 'CMS',    items: ['SPIP', 'Joomla'] },
              { label: 'Code',   items: ['PHP4', 'HTML4', 'CSS2'] },
              { label: 'Design', items: ['Dreamweaver', 'Flash 8'] },
              { label: 'DB',     items: ['MySQL', 'phpMyAdmin'] },
            ].map(({ label, items }) => (
              <div key={label} className="flex items-baseline gap-2 mb-0.5">
                <span style={{ fontFamily: 'monospace', fontSize: '0.6rem', color: '#000080', fontWeight: 'bold', minWidth: '44px', textTransform: 'uppercase' }}>
                  {label}
                </span>
                <span style={{ fontFamily: '"Comic Sans MS", cursive', fontSize: '0.72rem', color: '#000' }}>
                  {items.join(' · ')}
                </span>
              </div>
            ))}
          </div>
          <div style={{ fontFamily: 'monospace', fontSize: '0.55rem', color: '#808080', marginTop: '4px' }}>
            ⚠️ Compatible IE 6.0
          </div>
        </div>
      ) : (
        <div>
          <div data-g="stack-label" className={t.socialLabel}>
            <span style={{ color: theme === 'light' ? '#aaa' : '#4ade80', marginRight: 10, letterSpacing: 'normal', textTransform: 'none' }}>//</span>
            Stack
          </div>
          {[
            { label: 'CMS',    items: ['WordPress', 'Elementor'] },
            { label: 'Dev',    items: ['PHP', 'Node.js', 'Symfony', 'Next.js'] },
            { label: 'Outils', items: ['n8n', 'GSAP'] },
            { label: 'IA',     items: ['Claude', 'Codex', 'Gemini'] },
          ].map(({ label, items }) => (
            <div key={label} data-g="stack-item" className="flex items-baseline gap-3 mb-1.5">
              <span style={{
                fontFamily: 'monospace',
                fontSize: '0.58rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: theme === 'light' ? '#666' : '#888',
                minWidth: '32px',
              }}>
                {label}
              </span>
              <span style={{
                fontFamily: 'monospace',
                fontSize: '0.72rem',
                color: theme === 'light' ? '#555' : '#b0b0b0',
              }}>
                {items.join(' · ')}
              </span>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
