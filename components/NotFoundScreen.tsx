'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { Theme } from '@/lib/theme';
import { projects } from '@/lib/projects';
import ContactButton from './ContactButton';

const MAIL = 'contact@arnaudduthoit.fr';
const VALID_THEMES: Theme[] = ['modern', 'light', 'retro'];

// Lit le thème choisi sur le site (même clé que Portfolio.tsx)
function useSavedTheme(): Theme | null {
  const [theme, setTheme] = useState<Theme | null>(null);
  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme') as Theme | null;
    setTheme(saved && VALID_THEMES.includes(saved) ? saved : 'modern');
  }, []);
  return theme;
}

// Une adresse mal formée (ex. « /%E0 ») fait échouer decodeURIComponent : on l'affiche alors telle quelle
function safeDecode(path: string): string {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

export default function NotFoundScreen() {
  const theme = useSavedTheme();
  const path = safeDecode(usePathname() || '/');
  if (!theme) return <div className="min-h-screen bg-[#080808]" />;
  return theme === 'retro' ? <RetroError path={path} /> : <TerminalError path={path} light={theme === 'light'} />;
}

/* ───────────────────────────── Version terminal (sombre / clair) ───────────────────────────── */

type Line = { id: number; node: ReactNode };

const COMMANDS = ['help', 'ls', 'contact', 'whoami', 'cd ~', 'clear'];

function TerminalError({ path, light }: { path: string; light: boolean }) {
  const router = useRouter();
  const cmd = `cd ${path}`;
  const [typed, setTyped] = useState('');
  const [step, setStep] = useState(0); // 0 frappe · 1 erreur · 2 « 404 » + sorties + terminal
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  const c = light
    ? { bg: 'bg-[#f5f5f0]', text: 'text-[#141414]', muted: 'text-[#666]', accent: 'text-[#141414]', prompt: 'text-[#141414]', err: 'text-[#b00020]', border: 'border-[#d8d8d2]', link: 'hover:text-black' }
    : { bg: 'bg-[#080808]', text: 'text-[#e8e8e8]', muted: 'text-[#888]', accent: 'text-[#4ade80]', prompt: 'text-[#4ade80]', err: 'text-[#ff6b6b]', border: 'border-[#222]', link: 'hover:text-white' };

  // Frappe de la commande, puis message d'erreur, puis le reste (instantané si mouvements réduits)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(cmd); setStep(2); return;
    }
    let i = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const tick = () => {
      i += 1;
      setTyped(cmd.slice(0, i));
      if (i < cmd.length) timers.push(setTimeout(tick, 35));
      else {
        timers.push(setTimeout(() => setStep(1), 250));
        timers.push(setTimeout(() => setStep(2), 650));
      }
    };
    timers.push(setTimeout(tick, 300));
    return () => timers.forEach(clearTimeout);
  }, [cmd]);

  useEffect(() => { endRef.current?.scrollIntoView({ block: 'nearest' }); }, [lines]);

  const print = (node: ReactNode) => setLines(l => [...l, { id: ++idRef.current, node }]);

  const run = (raw: string) => {
    const value = raw.trim();
    const echo = (
      <span><span className={c.prompt}>visiteur@arnaudduthoit:~$</span> {value}</span>
    );
    if (!value) return;
    const [head, ...rest] = value.toLowerCase().split(/\s+/);

    if (head === 'clear') { setLines([]); return; }
    print(echo);

    switch (true) {
      case head === 'help':
        print(
          <div className={c.muted}>
            Commandes disponibles :
            <br />  <span className={c.text}>ls</span>       les projets réalisés
            <br />  <span className={c.text}>contact</span>  écrire à Arnaud
            <br />  <span className={c.text}>whoami</span>   qui est derrière ce site
            <br />  <span className={c.text}>cd ~</span>     retour à l’accueil
            <br />  <span className={c.text}>clear</span>    effacer l’écran
          </div>,
        );
        break;
      case head === 'ls' || head === 'projets' || head === 'dir':
        print(
          <div>
            {projects.map(p => (
              <div key={p.name}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-[3px] ${c.link}`}>{p.name}/</a>
                {p.desc && <span className={c.muted}>  {p.desc}</span>}
              </div>
            ))}
          </div>,
        );
        break;
      case head === 'contact' || head === 'mail':
        print(
          <span>
            Écrivez à <a href={`mailto:${MAIL}`} className={`underline underline-offset-[3px] ${c.link}`}>{MAIL}</a>
          </span>,
        );
        break;
      case head === 'whoami':
        print(<span className={c.muted}>Arnaud Duthoit — développeur web &amp; intégrateur IA, Hauts-de-France.</span>);
        break;
      case head === 'cd' && (rest.length === 0 || ['~', '/', '..', 'accueil', 'home'].includes(rest[0])):
      case head === 'home' || head === 'accueil' || head === 'exit':
        print(<span className={c.muted}>Retour à l’accueil…</span>);
        setTimeout(() => router.push('/'), 400);
        break;
      case head === 'cd':
        print(<span className={c.err}>bash: cd: {rest.join(' ')}: aucun fichier ou dossier de ce type</span>);
        break;
      case head === 'sudo':
        print(<span className={c.err}>visiteur n’est pas dans le fichier sudoers. Cet incident sera signalé.</span>);
        break;
      case head === 'rm':
        print(<span className={c.err}>Bien essayé. Ce site est sauvegardé.</span>);
        break;
      default:
        print(<span className={c.err}>{head} : commande introuvable. Tapez <span className={c.text}>help</span>.</span>);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    run(input);
    setInput('');
  };

  return (
    <main
      className={`min-h-screen ${c.bg} ${c.text} font-mono px-5 py-10 sm:px-10 lg:px-[8vw] flex items-center`}
      onClick={() => step === 2 && inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="w-full max-w-2xl text-[0.8rem] leading-relaxed">
        <p>
          <span className={c.prompt}>$</span> {typed}
          {step === 0 && <span className="animate-blink">▌</span>}
        </p>
        {step >= 1 && (
          <p className={c.err}>bash: {path}: aucun fichier ou dossier de ce type</p>
        )}

        {step >= 2 && (
          <>
            <h1 className={`glitch-404 mt-8 text-[5rem] sm:text-[7rem] font-bold leading-none tracking-[-0.04em] ${light ? 'text-[#0a0a0a]' : 'text-white'}`}>
              404
            </h1>
            <p className={`mt-3 ${c.muted}`}>Cette page n’existe pas, ou plus.</p>

            <nav className="mt-8 flex flex-col items-start gap-2" aria-label="Sorties">
              <Link href="/" className={`underline underline-offset-[3px] ${c.link}`}><span className={c.accent}>&gt;</span> retour à l’accueil</Link>
              <Link href="/#projets" className={`underline underline-offset-[3px] ${c.link}`}><span className={c.accent}>&gt;</span> voir les projets</Link>
              <div className="mt-2"><ContactButton theme={light ? 'light' : 'modern'} /></div>
            </nav>

            {/* Mini-terminal */}
            <section className={`mt-10 border ${c.border} p-4`} aria-label="Mini-terminal">
              <p className={c.muted}>
                Ou explorez en ligne de commande. Tapez <span className={c.text}>help</span>.
              </p>
              <div className="mt-3 space-y-1 max-h-[40vh] overflow-y-auto">
                {lines.map(l => <div key={l.id} className="whitespace-pre-wrap break-words">{l.node}</div>)}
                <div ref={endRef} />
              </div>
              <form onSubmit={onSubmit} className="mt-2 flex flex-wrap items-center gap-x-2">
                <label htmlFor="cli" className={`${c.prompt} shrink-0`}>visiteur@arnaudduthoit:~$</label>
                <input
                  id="cli"
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className={`flex-1 min-w-[8rem] bg-transparent outline-none ${c.text}`}
                  aria-label="Commande"
                />
              </form>
              {/* Raccourcis (indispensables sur mobile, pratiques partout) */}
              <div className="mt-3 flex flex-wrap gap-2">
                {COMMANDS.map(cmdName => (
                  <button
                    key={cmdName}
                    type="button"
                    onClick={e => { e.stopPropagation(); run(cmdName); }}
                    className={`border ${c.border} px-2 py-1 text-[0.7rem] ${c.muted} ${c.link} transition-colors`}
                  >
                    {cmdName}
                  </button>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}

/* ───────────────────────────── Version rétro : boîte de dialogue Windows 98 ───────────────────────────── */

function RetroError({ path }: { path: string }) {
  const router = useRouter();
  const [details, setDetails] = useState(false);
  const btn = 'min-w-[75px] px-3 py-1 bg-[#c0c0c0] text-black text-[0.8rem] active:translate-y-px focus:outline-dotted focus:outline-1 focus:-outline-offset-4';

  return (
    <main className="min-h-screen bg-[#008080] flex items-center justify-center p-4" style={{ fontFamily: 'Tahoma, "MS Sans Serif", Arial, sans-serif' }}>
      <div role="alertdialog" aria-labelledby="w98-title" aria-describedby="w98-msg" className="w-full max-w-md bg-[#c0c0c0]" style={{ border: '2px outset #fff', boxShadow: '1px 1px 0 #000' }}>
        {/* Barre de titre */}
        <div className="flex items-center justify-between px-1.5 py-1 text-white text-[0.8rem] font-bold" style={{ background: 'linear-gradient(90deg, #000080, #1084d0)' }}>
          <span id="w98-title">arnaudduthoit.exe</span>
          <button type="button" aria-label="Fermer" onClick={() => router.push('/')} className="w-5 h-[18px] bg-[#c0c0c0] text-black text-[0.7rem] leading-none font-bold" style={{ border: '2px outset #fff' }}>
            ✕
          </button>
        </div>

        <div className="p-4 flex gap-4">
          {/* Icône d'erreur en SVG (pas d'emoji : rendu fiable partout) */}
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden className="shrink-0">
            <circle cx="17" cy="17" r="15" fill="#e00000" stroke="#800000" strokeWidth="1.5" />
            <path d="M11 11 L23 23 M23 11 L11 23" stroke="#fff" strokeWidth="3.5" strokeLinecap="square" />
          </svg>
          <div id="w98-msg" className="text-[0.8rem] text-black leading-snug">
            <h1 className="font-bold">Erreur 404</h1>
            <p className="mt-1">Cette page a effectué une opération non conforme et va être arrêtée.</p>
            <p className="mt-2">Si le problème persiste, contactez le webmaster.</p>
          </div>
        </div>

        {details && (
          <pre className="mx-4 mb-3 p-2 bg-white text-black text-[0.65rem] leading-snug whitespace-pre-wrap break-all" style={{ border: '2px inset #fff', fontFamily: '"Courier New", monospace' }}>
{`ARNAUDDUTHOIT a causé une erreur de page introuvable
dans le module ROUTEUR.DLL à l'adresse 0404:${path}

Registres :
EAX=00000404 EBX=${path.length.toString(16).padStart(8, '0').toUpperCase()}
PAGE=INTROUVABLE  ACCUEIL=OK  PROJETS=OK`}
          </pre>
        )}

        <div className="px-4 pb-4 flex flex-wrap justify-end gap-2">
          <button type="button" autoFocus onClick={() => router.push('/')} className={btn} style={{ border: '2px outset #fff' }}>OK</button>
          <a href={`mailto:${MAIL}`} className={`${btn} text-center`} style={{ border: '2px outset #fff' }}>Webmaster</a>
          <button type="button" onClick={() => setDetails(d => !d)} className={btn} style={{ border: '2px outset #fff' }}>
            {details ? '<< Détails' : 'Détails >>'}
          </button>
        </div>
      </div>
    </main>
  );
}
