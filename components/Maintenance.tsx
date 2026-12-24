'use client';

import { useEffect, useRef } from 'react';

export default function Maintenance() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  // Blinking cursor
  useEffect(() => {
    let visible = true;
    const id = setInterval(() => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = visible ? '0' : '1';
        visible = !visible;
      }
    }, 530);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center px-6 font-mono">

      {/* Bruit de fond subtil */}
      <div className="fixed inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px'
        }}
      />

      <div className="relative z-10 max-w-lg w-full">

        {/* Tag version */}
        <p className="text-[0.65rem] tracking-[0.25em] text-white/30 uppercase mb-10">
          v2026 — in progress
        </p>

        {/* Nom */}
        <h1 className="text-5xl sm:text-7xl font-black tracking-tighter leading-none mb-2">
          Arnaud<br />Duthoit
        </h1>

        {/* Tagline */}
        <p className="text-white/40 text-sm mt-4 mb-12">
          nerd. running. passionné.
        </p>

        {/* Message terminal */}
        <div className="border border-white/10 rounded-lg p-5 bg-white/[0.03] mb-10">
          <p className="text-white/30 text-xs mb-2">~/portfolio</p>
          <p className="text-white/80 text-sm leading-relaxed">
            Site en cours de construction.
            <br />
            Revenez bientôt.
            <span
              ref={cursorRef}
              className="inline-block w-[7px] h-[14px] bg-white/70 ml-1 align-middle"
            />
          </p>
        </div>

        {/* Liens */}
        <div className="flex flex-col gap-2 text-sm text-white/40">
          <a
            href="mailto:contact@arnaudduthoit.fr"
            className="hover:text-white transition-colors duration-200"
          >
            ↗ contact@arnaudduthoit.fr
          </a>
          <a
            href="https://www.linkedin.com/in/arnaud-duthoit/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
          >
            ↗ linkedin
          </a>
          <a
            href="https://github.com/ArnaudDuthoit"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
          >
            ↗ github
          </a>
        </div>

      </div>
    </main>
  );
}
