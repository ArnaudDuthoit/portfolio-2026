'use client';

import { useEffect, useRef, useState } from 'react';

const LINES = [
  { text: '> initialisation arnaudduthoit.fr',  ok: false },
  { text: '> chargement identité ..............', ok: true  },
  { text: '> chargement expériences ...........', ok: true  },
  { text: '> chargement projets ...............', ok: true  },
  { text: '> bienvenue.',                         ok: false },
];

// Délais d'apparition de chaque ligne (ms) — séquence courte (~1,3 s au total), passable au clic ou à Échap
const DELAYS = [60, 220, 380, 540, 700];
const GLITCH_AT = 850;
const DONE_AT   = 1050;
const FADE_MS   = 300;

interface Props {
  onDone: () => void;
}

export default function Loader({ onDone }: Props) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [glitching,    setGlitching]    = useState(false);
  const [fading,       setFading]       = useState(false);
  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    DELAYS.forEach((delay, i) => {
      timers.push(setTimeout(() => setVisibleCount(i + 1), delay));
    });

    timers.push(setTimeout(() => setGlitching(true), GLITCH_AT));

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setFading(true);
      timers.push(setTimeout(onDone, FADE_MS));
    };
    timers.push(setTimeout(finish, DONE_AT));

    // Passer l'intro : Échap, Entrée, Espace
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish();
    };
    window.addEventListener('keydown', onKey);
    skipRef.current = finish;

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', onKey);
    };
  }, [onDone]);

  return (
    <div
      onClick={() => skipRef.current()}
      className={`fixed inset-0 z-[9999] bg-[#080808] flex flex-col items-center justify-center cursor-pointer transition-opacity duration-300 ${fading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      {/* Passer l'intro */}
      <button
        type="button"
        onClick={e => { e.stopPropagation(); skipRef.current(); }}
        className="absolute bottom-6 right-6 z-20 font-mono text-[0.7rem] tracking-[0.08em] text-[#888] hover:text-white transition-colors"
      >
        [ passer · échap ]
      </button>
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
            className={`font-mono text-[0.78rem] transition-all duration-200 ${
              i < visibleCount ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
            }`}
          >
            <span className={i === LINES.length - 1 ? 'text-white' : 'text-[#888]'}>
              {line.text}
            </span>
            {line.ok && i < visibleCount && (
              <span className="text-[#4ade80]"> [OK]</span>
            )}
            {i === visibleCount - 1 && i < LINES.length - 1 && (
              <span className="animate-blink text-[#e8e8e8]"> _</span>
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
