'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Theme, ThemeClasses } from '@/lib/theme';
import HackerLink from './HackerLink';
import ContactButton from './ContactButton';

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

// Retire la marge haute d'une classe de thème (ex. « mt-5 ») pour l'utiliser dans un bloc compact
const noTopMargin = (cls: string) => cls.replace(/\bmt-\S+/, '');

const about = [
  "Développeur web & intégrateur IA, je crée et fais évoluer des sites vitrines, des boutiques en ligne et des outils clé en main.",
  "De mes années en maintenance industrielle, j’ai gardé une approche terrain : comprendre comment les gens travaillent, à quoi le site doit servir et quoi construire en premier.",
  "Je mène chaque projet du cadrage au suivi, en intégrant dès le départ la sécurité, le RGPD, l’accessibilité et les performances. Une fois en ligne, je regarde les résultats (visites, contacts, ventes) pour décider des améliorations.",
  "Je développe aussi des automatisations, avec l’IA quand elle est utile, pour faire gagner du temps aux entreprises et simplifier leurs processus.",
];

interface Props {
  theme: Theme;
  t: ThemeClasses;
}

export default function Identity({ theme, t }: Props) {
  const isRetro = theme === 'retro';
  const [visitors, setVisitors] = useState('004217');

  useEffect(() => {
    const n = Math.floor(Math.random() * (18000 - 2500 + 1)) + 2500;
    setVisitors(String(n).padStart(6, '0'));
  }, []);


  return (
    // PC : la colonne prend la hauteur des projets, l'espace restant est réparti entre les paragraphes
    <div className={`flex flex-col ${isRetro ? 'gap-6' : 'gap-(--sp-l) lg:h-full'}`}>

      {/* ── BLOC 1 : Identité ── */}
      <div>
        {isRetro && (
          <div className="bg-[#000080] text-white font-sans text-[0.7rem] font-bold px-1.5 py-0.5 mb-1 animate-flash">
            🖥️ arnaud_duthoit.exe
          </div>
        )}

        <h1
          data-g="name"
          className={`${t.name} ${isRetro ? 'animate-glitch' : 'leading-tight'}`}
          style={isRetro ? { fontFamily: '"Arial Black", Arial, sans-serif', textShadow: '2px 2px #fff, 3px 3px #000' } : {}}
        >
          Arnaud Duthoit
          {isRetro && <span className="animate-blink text-yellow-400" aria-hidden> ★</span>}
          {/* Complète le titre pour Google et les lecteurs d'écran, sans changer l'affichage */}
          <span className="sr-only"> — Développeur web &amp; intégrateur IA dans les Hauts-de-France</span>
        </h1>

        {/* Signature (en rétro, c'est le bandeau défilant qui joue ce rôle) */}
        {!isRetro && (
          <p data-g="offer" className={`${noTopMargin(t.tagline)} mt-(--sp-xs)`}>nerd. running. passionné.</p>
        )}

        {/* Offre : ce que le visiteur peut confier, pour qui et où */}
        <p
          data-g="offer"
          className={isRetro
            ? 'font-sans font-bold text-[0.85rem] text-[#000080] mt-2 leading-snug'
            : `font-mono text-[0.78rem] leading-snug mt-(--sp-s) ${theme === 'light' ? 'text-[#141414]' : 'text-[#e8e8e8]'}`}
        >
          Sites internet, référencement et automatisations IA, de l’analyse du besoin à la mise en ligne.
        </p>

        <div data-g="role" className={isRetro ? t.role : `${noTopMargin(t.role)} mt-(--sp-s)`}>
          {isRetro && '★ '}Développeur @{' '}
          <HackerLink
            href="https://canopea-webmarketing.fr"
            label="canopea agence de com'"
            target="_blank"
            className={isRetro ? t.expTitleLink : 'underline underline-offset-[3px] hover:opacity-80'}
            active={!isRetro}
          />
          {isRetro && ' ★'}
        </div>
        <div data-g="role" className={`${t.expDate} ${isRetro ? 'mt-1' : 'mt-(--sp-xs)'}`}>depuis janvier 2020</div>
        {isRetro ? (
          <>
        {isRetro && (
          <div className="overflow-hidden whitespace-nowrap text-[0.7rem] text-[#800000] mt-2" style={{ fontFamily: '"Comic Sans MS", cursive' }}>
            <span className="inline-block animate-marquee">
              ✨ Bienvenue sur mon site ✨ — pokemon. football. jeux vidéos. ✨
            </span>
          </div>
        )}

        {/* Rétro : même disposition que le moderne (photo à gauche, coordonnées + réseaux à droite) */}
        <div className="mt-3 flex gap-3 items-start">
          <div className="animate-float flex-shrink-0">
            <div style={{ border: '3px ridge #fff', padding: '3px', background: '#c0c0c0', display: 'inline-block' }}>
              <div style={{ border: '2px inset #808080', padding: '2px', background: '#c0c0c0' }}>
                <Image
                  src="/photo-arnaud-retro.webp"
                  alt="Arnaud Duthoit"
                  width={100}
                  height={115}
                  style={{
                    objectFit: 'cover',
                    objectPosition: 'top',
                    display: 'block',
                    filter: 'contrast(1.05) saturate(0.75) brightness(0.95)',
                  }}
                />
              </div>
            </div>
            <div style={{ fontFamily: 'monospace', fontSize: '0.55rem', color: '#000080', textAlign: 'center', marginTop: '2px' }}>
              📁 arnaud.gif
            </div>
          </div>
          <div className="min-w-0">
            <div className={noTopMargin(t.location)}>Aulnoye-Aymeries / Hauts-de-France</div>
            <div className="mt-2">
              <ContactButton theme={theme} />
            </div>
            <div className="font-mono text-[0.65rem] mt-2 bg-black px-1.5 py-0.5 inline-block animate-rainbow">
              👁 Visiteurs : {visitors}
            </div>
            <div className="mt-1 flex flex-wrap gap-x-4">
              {socials.map(({ name, href }) => (
                <HackerLink
                  key={name}
                  label={name}
                  href={href}
                  target="_blank"
                  className={`${t.socialLink.replace(/\bmb-\S+/, '')} py-1 min-h-6`}
                  prefix={<ExternalIcon />}
                  active={false}
                />
              ))}
            </div>
          </div>
        </div>
          </>
        ) : (
          /* Moderne : photo à gauche, coordonnées + réseaux à droite (gain de hauteur) */
          <div className="mt-(--sp-m) flex gap-4 items-stretch">
            <div data-g="photo" className="w-[110px] h-[135px] lg:[@media(max-height:800px)]:w-[90px] lg:[@media(max-height:800px)]:h-[110px] flex-shrink-0 overflow-hidden relative">
              <Image
                src="/photo-arnaud-moderne.webp"
                alt="Arnaud Duthoit"
                width={110}
                height={135}
                className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ${theme === 'light' ? 'opacity-0' : 'opacity-100'}`}
                priority
                fetchPriority="high"
              />
              <Image
                src="/photo-arnaud-light.webp"
                alt="Arnaud Duthoit"
                width={110}
                height={135}
                className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ${theme === 'light' ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>
            <div className="min-w-0 flex flex-col justify-between items-start gap-y-(--sp-xs)">
              <div data-g="location" className={noTopMargin(t.location)}>Aulnoye-Aymeries / Hauts-de-France</div>
              <div>
                <ContactButton theme={theme} data-g="email" />
              </div>
              <div className="flex flex-wrap gap-x-4">
                {socials.map(({ name, href }) => (
                  <HackerLink
                    key={name}
                    label={name}
                    href={href}
                    target="_blank"
                    data-g="social-link"
                    className={`${t.socialLink.replace(/\bmb-\S+/, '')} py-1 min-h-6`}
                    prefix={<ExternalIcon />}
                    active
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── À propos ── */}
      <div className={isRetro ? '' : 'lg:flex-1 lg:flex lg:flex-col'}>
        <h2 data-g="about-label" className={`${t.socialLabel.replace(/\bmb-\S+/, '')} ${isRetro ? 'mb-3' : 'mb-(--sp-s)'}`}>
          {isRetro
            ? '📝 À propos'
            : <><span aria-hidden style={{ color: theme === 'light' ? '#aaa' : '#4ade80', marginRight: 10, letterSpacing: 'normal', textTransform: 'none' }}>//</span>À propos</>}
        </h2>
        <div
          className={isRetro
            ? 'font-retro-body text-[0.75rem] leading-snug text-black space-y-2'
            : `font-mono text-[0.7rem] leading-relaxed compact:leading-normal flex flex-col gap-(--sp-m) lg:gap-(--sp-s) lg:flex-1 lg:justify-between ${theme === 'light' ? 'text-[#555]' : 'text-[#b0b0b0]'}`}
          style={isRetro ? { border: '2px inset #808080', background: '#d4d0c8', padding: '6px 8px' } : {}}
        >
          {about.map((para, i) => (
            <p key={i} data-g="about-p">{para}</p>
          ))}
        </div>
      </div>

    </div>
  );
}
