'use client';

import { useState, useRef } from 'react';
import Identity from './Identity';
import Experience from './Experience';
import Projects from './Projects';
import RetroAd from './RetroAd';
import CursorFollower from './CursorFollower';
import { Theme, themes } from '@/lib/theme';

const retroCursor =
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Cpolygon points='0,0 0,16 5,11 8,18 10,17 7,10 13,10' fill='black' stroke='white' stroke-width='1'/%3E%3C/svg%3E") 0 0, default`;

export default function Portfolio() {
  const [theme, setTheme]        = useState<Theme>('modern');
  const [isGlitching, setGlitch] = useState(false);
  const glitchKey                = useRef(0);

  const t       = themes[theme];
  const isRetro = theme === 'retro';
  const isModern = theme === 'modern' || theme === 'light';

  // Modern ↔ Retro : glitch effect
  const handleRetroToggle = () => {
    if (isGlitching) return;
    glitchKey.current += 1;
    setGlitch(true);
    setTimeout(() => setTheme(prev => prev === 'retro' ? 'modern' : 'retro'), 320);
    setTimeout(() => setGlitch(false), 750);
  };

  // Dark ↔ Light : smooth transition, no glitch
  const handleColorScheme = () => {
    setTheme(prev => prev === 'modern' ? 'light' : 'modern');
  };

  return (
    <div
      className={`relative min-h-screen lg:h-screen lg:overflow-hidden flex flex-col transition-colors duration-500 px-5 pt-8 pb-20 sm:px-10 sm:pt-10 lg:px-[8vw] lg:pt-[8vh] lg:pb-[8vh] ${t.wrapper} ${isGlitching ? 'switch-jitter' : ''}`}
      style={isRetro ? { cursor: retroCursor } : {}}
    >
      {/* ── Glitch overlay ── */}
      {isGlitching && (
        <div key={glitchKey.current} className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
          <div className="switch-layer-r absolute inset-0" style={{ background: '#ff0033', mixBlendMode: 'screen' }} />
          <div className="switch-layer-c absolute inset-0" style={{ background: '#00ffee', mixBlendMode: 'screen' }} />
          <div className="switch-flash absolute inset-0 bg-white" />
        </div>
      )}

      {/* ── Custom cursor (modern & light only) ── */}
      <CursorFollower theme={theme} />

      {/* ── Retro ad ── */}
      {isRetro && <RetroAd />}

      {/* ── Groupe de toggles en bas à droite ── */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">

        {/* Toggle switch dark / light — modern uniquement */}
        {isModern && (
          <button
            onClick={handleColorScheme}
            aria-label={theme === 'modern' ? 'Passer en mode clair' : 'Passer en mode sombre'}
            className={`relative flex items-center gap-1.5 px-2 py-1.5 border transition-all duration-300 ${
              theme === 'modern'
                ? 'bg-[#111] border-[#222]'
                : 'bg-white border-[#ddd]'
            }`}
          >
            {/* Icône lune */}
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
              className={`transition-all duration-300 ${theme === 'light' ? 'text-[#bbb]' : 'text-[#555]'}`}>
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>

            {/* Track + pill */}
            <div className={`relative w-8 h-4 rounded-full transition-colors duration-300 ${
              theme === 'light' ? 'bg-[#141414]' : 'bg-[#333]'
            }`}>
              <div className={`absolute top-0.5 w-3 h-3 rounded-full transition-all duration-300 ${
                theme === 'light'
                  ? 'translate-x-[18px] bg-white'
                  : 'translate-x-0.5 bg-[#666]'
              }`} />
            </div>

            {/* Icône soleil */}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
              className={`transition-all duration-300 ${theme === 'light' ? 'text-[#141414]' : 'text-[#333]'}`}>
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
        )}

        {/* Toggle moderne / rétro */}
        <button
          onClick={handleRetroToggle}
          className={t.toggleBtn}
          style={isRetro ? { border: '2px outset #fff' } : {}}
        >
          {isRetro ? '💾 MODE MODERNE' : '⌛ MODE RÉTRO'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-14 lg:gap-[6vw] mt-10 lg:mt-0 items-start lg:items-stretch flex-1 lg:overflow-hidden">
        <div className="lg:overflow-y-auto lg:h-full"><Identity  theme={theme} t={t} /></div>
        <div className="lg:overflow-y-auto lg:h-full"><Experience theme={theme} t={t} /></div>
        <div className="lg:overflow-y-auto lg:h-full"><Projects  theme={theme} t={t} /></div>
      </div>
    </div>
  );
}
