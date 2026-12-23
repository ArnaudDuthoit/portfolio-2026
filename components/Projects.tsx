'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Theme, ThemeClasses } from '@/lib/theme';
import { projects, personalProjects, wipProjects, type Project } from '@/lib/projects';
import HackerLink from './HackerLink';
import ContactButton from './ContactButton';

const ExternalIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden className="shrink-0 self-start mt-[0.3em]">
    <path d="M7 1h4v4M11 1L5 7M2 3h3M2 3v7h7V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

interface Props {
  theme: Theme;
  t: ThemeClasses;
}

export default function Projects({ theme, t }: Props) {
  const isRetro = theme === 'retro';
  const [hovered, setHovered] = useState<Project | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  // Track mouse globally + detect real pointer device
  useEffect(() => {
    setIsPointer(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
    const onMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);


  const featured = projects.filter(p => p.featured);
  // Les seconds sites d'un même client ont leur propre case, pour que la grille reste régulière
  const others = projects.filter(p => !p.featured).flatMap(p => (p.also ? [p, p.also] : [p]));

  // Même grille de 3 colonnes pour toutes les rubriques : les titres et les projets s'alignent
  const gridCls = `grid grid-cols-1 lg:grid-cols-3 lg:gap-x-6 ${isRetro ? 'gap-y-2' : 'gap-y-(--sp-m)'}`;

  const slashes = !isRetro && (
    <span aria-hidden style={{ color: theme === 'light' ? '#aaa' : '#4ade80', marginRight: 10, letterSpacing: 'normal', textTransform: 'none' }}>//</span>
  );

  // Séparation entre deux rubriques, extensible sur PC
  const spacer = !isRetro && <div aria-hidden className="h-(--sp-l) lg:h-auto lg:min-h-(--sp-l) lg:flex-[1_0_var(--sp-l)]" />;

  // Une case de projet ; « big » agrandit le nom et la description (projets phares)
  // Description « secteur · mission » : une ligne chacun sur PC, à la suite sur mobile
  const renderProject = (project: Project, big = false) => {
    const [sector, ...mission] = (project.desc ?? '').split(' · ');
    return (
    <div key={project.name} data-g="project-link" className="min-w-0">
      <span className={isRetro ? '' : 'flex'} onMouseEnter={() => !isRetro && isPointer && setHovered(project)}>
        <HackerLink
          label={project.name}
          href={project.url}
          target="_blank"
          className={big && !isRetro ? `${t.projectLink} !text-[0.95rem]` : t.projectLink}
          prefix={<ExternalIcon />}
          active={!isRetro}
        />
      </span>
      {project.desc && (
        <div className={isRetro ? t.projectDesc : `${t.projectDesc} !mt-0.5 ${big ? '!text-[0.7rem]' : ''}`}>
          <span className="lg:block">{sector}</span>
          {mission.length > 0 && <><span className="lg:hidden"> · </span><span className="lg:block">{mission.join(' · ')}</span></>}
        </div>
      )}
    </div>
    );
  };

  return (
    <div
      className={isRetro ? '' : 'lg:h-full lg:flex lg:flex-col'}
      onMouseLeave={() => !isRetro && isPointer && setHovered(null)}
    >
      {/* Titre et note sur une ligne. PC : le repère invisible a la taille du nom « Arnaud Duthoit »,
          ce qui cale les deux textes sur la même ligne de base */}
      <div className={isRetro ? '' : 'flex flex-wrap items-baseline gap-x-4 mb-(--sp-s)'}>
        {!isRetro && <span aria-hidden className={`${t.name} hidden lg:inline-block leading-tight w-0 -mr-4`}>&#8203;</span>}
        <h2 data-g="projects-label" className={`${t.sectionLabel} ${isRetro ? 'animate-flash' : '!mb-0'}`}>
          {slashes}
          Projets
        </h2>
        {t.projectsNote && <span data-g="projects-note" className={`${t.projectsNote} ${isRetro ? '' : '!m-0'}`}>travaux choisis — pas tous.</span>}
      </div>

      {/* ── Projets phares : en tête, en plus grand ── */}
      <div className={`${gridCls} ${isRetro ? 'mb-4' : ''}`}>
        {featured.map(project => renderProject(project, true))}
      </div>

      {spacer}

      {/* ── Autres réalisations ── */}
      <div data-g="projects-note" className={`${t.sectionLabel} ${isRetro ? '' : '!mb-(--sp-s)'}`}>
        {slashes}
        Autres réalisations
      </div>
      {/* Si le texte de gauche est plus haut, l'écart est réparti également entre ces 3 interlignes et les 2 séparations de rubrique */}
      <div className={`${gridCls} ${isRetro ? '' : 'lg:flex-[3_0_auto] lg:content-between'}`}>
        {others.map(project => renderProject(project))}
      </div>

      {spacer}

      {/* ── Dernière rangée : projet perso, en cours, contact ── */}
      <div className={`grid grid-cols-1 lg:grid-cols-3 lg:gap-x-6 ${isRetro ? 'gap-y-6 mt-4' : 'gap-y-(--sp-l)'}`}>

      {/* ── Projet perso ── */}
      {personalProjects.length > 0 && (
      <div>
        <h2 data-g="wip-label" className={`${t.sectionLabel} ${isRetro ? 'animate-flash' : '!mb-(--sp-s)'}`}>
          {slashes}
          Projet perso
        </h2>
        {personalProjects.map(project => renderProject(project))}
      </div>
      )}

      {/* ── En cours (masqué si vide) ── */}
      {wipProjects.length > 0 && (
      <div>
        <h2 data-g="wip-label" className={`${t.sectionLabel} ${isRetro ? 'animate-flash' : '!mb-(--sp-s)'}`}>
          {slashes}
          En cours
        </h2>

        {wipProjects.map(({ name, url, status }) => (
          <div
            key={name}
            data-g="wip-item"
            className="flex items-center gap-2 mb-1.5"
          >
            {/* Dot clignotant */}
            {!isRetro ? (
              <span
                className="inline-block w-1.5 h-1.5 mx-[3px] rounded-full flex-shrink-0 animate-pulse"
                style={{ background: theme === 'light' ? '#888' : '#4ade80' }}
              />
            ) : (
              <span className="font-mono text-[0.65rem] text-[#000080] animate-blink flex-shrink-0">▶</span>
            )}
            <span className={`
              font-mono
              ${isRetro
                ? 'text-[0.75rem] text-black'
                : `text-[0.75rem] ${theme === 'light' ? 'text-[#444]' : 'text-[#bbb]'}`
              }
            `}>
              {url ? (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`underline underline-offset-[3px] transition-colors duration-200 ${
                    isRetro ? 'text-[#0000ee] hover:text-[#800080]' : theme === 'light' ? 'hover:text-black' : 'hover:text-white'
                  }`}
                >
                  {name}
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              ) : name}
              {status && (
                <span className={`ml-2 ${isRetro ? 'text-[#800000] italic' : 'italic text-[0.65rem]'}`}>
                  · {status}
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
      )}

      {/* ── Appel à l'action ── */}
      <div data-g="cta">
        <div className={`${t.sectionLabel} ${isRetro ? '' : '!mb-(--sp-s)'}`}>
          {slashes}
          Envie d’échanger ?
        </div>
        <div><ContactButton theme={theme} /></div>
      </div>

      </div>

      {/* Hover preview — modern mode only, projets avec preview uniquement */}
      {!isRetro && isPointer && hovered?.preview && (() => {
        const W = 320, H = 200;
        const rawLeft = mousePos.x - W - 28;
        const left = rawLeft < 8 ? mousePos.x + 28 : rawLeft;
        const top = Math.max(8, mousePos.y - H / 2);
        const project = hovered;
        return (
          <div
            className="fixed z-50 pointer-events-none preview-enter"
            style={{ left, top }}
          >
            <div className="overflow-hidden rounded-lg border border-white/10 shadow-2xl bg-neutral-900">
              {/* Browser chrome bar */}
              <div className="flex items-center gap-1.5 px-3 py-2 bg-neutral-800 border-b border-white/10">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                <span className="ml-2 flex-1 text-[10px] text-white/30 font-mono truncate">
                  {project.url?.replace('https://', '')}
                </span>
              </div>
              <Image
                src={project.preview!}
                alt={`Aperçu ${project.name}`}
                width={W}
                height={H}
                className="block object-cover"
                unoptimized
              />
            </div>
          </div>
        );
      })()}
    </div>
  );
}
