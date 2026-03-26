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

      {/* ── Toggle dark / light (modern uniquement) ── */}
      {isModern && (
        <button
          onClick={handleColorScheme}
          className={`fixed bottom-6 left-6 font-mono text-[0.65rem] px-3 py-1.5 z-50 tracking-[0.08em] transition-all duration-300 ${
            theme === 'modern'
              ? 'bg-[#111] border border-[#222] text-[#444] hover:text-[#e8e8e8] hover:border-[#555]'
              : 'bg-white border border-[#ddd] text-[#bbb] hover:text-[#141414] hover:border-[#aaa]'
          }`}
        >
          {theme === 'modern' ? '○ LIGHT' : '● DARK'}
        </button>
      )}

      {/* ── Toggle moderne / rétro ── */}
      <button
        onClick={handleRetroToggle}
        className={t.toggleBtn}
        style={isRetro ? { border: '2px outset #fff' } : {}}
      >
        {isRetro ? '💾 MODE MODERNE' : '⌛ MODE RÉTRO'}
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-14 lg:gap-[6vw] mt-10 lg:mt-0 items-start lg:items-stretch flex-1 lg:overflow-hidden">
        <div className="lg:overflow-y-auto lg:h-full"><Identity  theme={theme} t={t} /></div>
        <div className="lg:overflow-y-auto lg:h-full"><Experience theme={theme} t={t} /></div>
        <div className="lg:overflow-y-auto lg:h-full"><Projects  theme={theme} t={t} /></div>
      </div>
    </div>
  );
}
