'use client';

import { useEffect, useState } from 'react';

// Google Tag Manager (qui charge Google Analytics) n'est chargé qu'après consentement explicite (RGPD / CNIL).
const GTM_ID = 'GTM-NGQ97KQ';
const STORAGE_KEY = 'consent-analytics';
const VALIDITY_MS = 182 * 24 * 60 * 60 * 1000; // choix conservé 6 mois (recommandation CNIL), puis redemandé
export const OPEN_CONSENT_EVENT = 'consent:open';

type Choice = 'granted' | 'denied';

function readChoice(): Choice | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const { v, t } = JSON.parse(raw) as { v: Choice; t: number };
    if (Date.now() - t > VALIDITY_MS) return null;
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

function loadGTM() {
  if (document.getElementById('gtm-script')) return;
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.id = 'gtm-script';
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(s);
}

// Supprime les cookies Google Analytics déjà déposés (retrait du consentement)
function clearAnalyticsCookies() {
  const host = location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie.split(';').forEach(c => {
    const name = c.split('=')[0].trim();
    if (!name.startsWith('_ga') && !name.startsWith('_gid')) return;
    domains.forEach(d => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ''}`;
    });
  });
}

export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const choice = readChoice();
    if (choice === 'granted') loadGTM();
    // Sans consentement valide, aucun cookie Google Analytics ne doit subsister (y compris ceux
    // réécrits par GA pendant le rechargement qui suit un refus)
    else clearAnalyticsCookies();
    if (choice === null) setOpen(true);

    const reopen = () => setOpen(true);
    // Refus exprimé dans un autre onglet : ici aussi, on efface les cookies et on recharge pour décharger GA
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY && e.key !== null) return;
      if (readChoice() === 'granted' || !document.getElementById('gtm-script')) return;
      clearAnalyticsCookies();
      location.reload();
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const decide = (v: Choice) => {
    const wasGranted = readChoice() === 'granted';
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ v, t: Date.now() }));
    setOpen(false);
    if (v === 'granted') loadGTM();
    else if (wasGranted || document.getElementById('gtm-script')) {
      // Google Analytics était actif : on efface ses cookies et on recharge pour le décharger
      clearAnalyticsCookies();
      location.reload();
    }
  };

  if (!open) return null;

  const btn =
    'font-mono text-[0.72rem] px-3 py-1.5 border border-[#4ade80] text-[#4ade80] hover:bg-[#4ade80] hover:text-[#080808] transition-colors duration-200';

  return (
    <div
      role="dialog"
      aria-label="Consentement aux cookies de mesure d'audience"
      className="fixed z-[9000] bottom-4 left-4 right-4 md:right-auto md:max-w-md bg-[#111] border border-[#2a2a2a] p-4 shadow-2xl"
    >
      <p className="font-mono text-[0.72rem] leading-relaxed text-[#ccc]">
        <span className="text-[#4ade80]">// cookies</span>
        <br />
        J’aimerais mesurer l’audience du site avec Google Analytics. Rien n’est déposé sans votre accord.{' '}
        <a href="/mentions-legales#confidentialite" className="underline underline-offset-[3px] text-[#e8e8e8] hover:text-white">
          En savoir plus
        </a>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => decide('granted')} className={btn}>Accepter</button>
        <button type="button" onClick={() => decide('denied')} className={btn}>Refuser</button>
      </div>
    </div>
  );
}
