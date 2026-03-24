'use client';

import { useState } from 'react';
import Identity from './Identity';
import Experience from './Experience';
import Projects from './Projects';
import { Theme, themes } from '@/lib/theme';

const retroCursor =
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Cpolygon points='0,0 0,16 5,11 8,18 10,17 7,10 13,10' fill='black' stroke='white' stroke-width='1'/%3E%3C/svg%3E") 0 0, default`;

export default function Portfolio() {
  const [theme, setTheme] = useState<Theme>('modern');
  const t = themes[theme];
  const isRetro = theme === 'retro';

  return (
    <div
      className={`min-h-screen lg:h-screen lg:overflow-hidden flex flex-col transition-colors duration-300 px-5 pt-8 pb-20 sm:px-10 sm:pt-10 lg:px-[8vw] lg:pt-[8vh] lg:pb-[8vh] ${t.wrapper}`}
      style={isRetro ? { cursor: retroCursor } : {}}
    >
      <button
        onClick={() => setTheme(isRetro ? 'modern' : 'retro')}
        className={t.toggleBtn}
        style={isRetro ? { border: '2px outset #fff' } : {}}
      >
        {isRetro ? '💾 MODE MODERNE' : '⌛ MODE RÉTRO'}
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-14 lg:gap-[6vw] mt-10 lg:mt-0 items-start lg:items-stretch flex-1 lg:overflow-hidden">
        <div className="lg:overflow-y-auto lg:h-full"><Identity theme={theme} t={t} /></div>
        <div className="lg:overflow-y-auto lg:h-full"><Experience theme={theme} t={t} /></div>
        <div className="lg:overflow-y-auto lg:h-full"><Projects theme={theme} t={t} /></div>
      </div>
    </div>
  );
}
