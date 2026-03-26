'use client';

import { useEffect, useState } from 'react';

const LINES = [
  { text: '> initialisation arnaudduthoit.fr',  ok: false },
  { text: '> chargement identité ..............', ok: true  },
  { text: '> chargement expériences ...........', ok: true  },
  { text: '> chargement projets ...............', ok: true  },
  { text: '> bienvenue.',                         ok: false },
];

// Délais d'apparition de chaque ligne (ms)
const DELAYS = [200, 800, 1400, 2000, 2600];
const GLITCH_AT = 3200;
const DONE_AT   = 3700;

interface Props {
  onDone: () => void;
}

export default function Loader({ onDone }: Props) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [glitching,    setGlitching]    = useState(false);
  const [fading,       setFading]       = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    DELAYS.forEach((delay, i) => {
      timers.push(setTimeout(() => setVisibleCount(i + 1), delay));
    });

    timers.push(setTimeout(() => setGlitching(true), GLITCH_AT));

    timers.push(setTimeout(() => {
      setFading(true);
      setTimeout(onDone, 450);
    }, DONE_AT));

    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#080808] flex flex-col items-center justify-center transition-opacity duration-[450ms] ${fading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      {/* Bruit de fond */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px',
        }}
      />

      {/* Glitch overlays */}
      {glitching && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="switch-layer-r absolute inset-0" style={{ background: '#ff0033', mixBlendMode: 'screen' }} />
          <div className="switch-layer-c absolute inset-0" style={{ background: '#00ffee', mixBlendMode: 'screen' }} />
          <div className="switch-flash absolute inset-0 bg-white" />
        </div>
      )}

      {/* Terminal */}
      <div className="relative z-10 w-full max-w-sm px-8 space-y-3">
        {LINES.map((line, i) => (
          <div
            key={i}
            className={`font-mono text-[0.78rem] flex items-baseline gap-1.5 transition-all duration-200 ${
              i < visibleCount ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
            }`}
          >
            {/* Texte principal */}
            <span className={
              i === LINES.length - 1
                ? 'text-white'
                : 'text-[#555]'
            }>
              {line.text}
            </span>

            {/* Badge [OK] */}
            {line.ok && i < visibleCount && (
              <span className="text-[#4ade80] tracking-widest">[OK]</span>
            )}

            {/* Curseur clignotant sur la dernière ligne visible */}
            {i === visibleCount - 1 && i < LINES.length - 1 && (
              <span className="animate-blink text-[#e8e8e8]">_</span>
            )}
          </div>
        ))}

        {/* Curseur bloc final */}
        {visibleCount === LINES.length && !glitching && (
          <div className="font-mono text-[0.78rem] text-[#e8e8e8] animate-blink">█</div>
        )}
      </div>
    </div>
  );
}
