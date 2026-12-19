'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Theme, ThemeClasses } from '@/lib/theme';
import { projects, personalProjects, wipProjects, type Project } from '@/lib/projects';
import HackerLink from './HackerLink';
import ContactButton from './ContactButton';

const ExternalIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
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
  const others = projects.filter(p => !p.featured);

  // Une ligne de projet ; « big » agrandit le nom et la description (projets phares)
  const renderProject = (project: Project, big: boolean) => {
    const items = project.also ? [project, project.also] : [project];
    const linkCls = big && !isRetro ? `${t.projectLink} !text-[0.95rem]` : t.projectLink;
    const descCls = big && !isRetro ? `${t.projectDesc} !text-[0.75rem]` : t.projectDesc;
    const rowCls = big ? t.projectRow : `${isRetro ? 'mb-2' : 'mb-3'}`;
    return (
      <div key={project.name} data-g="project-link" className={`${rowCls} break-inside-avoid`}>
        <div className="flex flex-wrap items-baseline gap-x-3">
          {items.map((item, j) => (
            <span key={item.name} className="contents">
              {j > 0 && (
                <span aria-hidden className={`font-mono text-[0.75rem] ${isRetro ? 'text-[#800000]' : theme === 'light' ? 'text-[#999]' : 'text-[#555]'}`}>/</span>
              )}
              <span onMouseEnter={() => !isRetro && isPointer && setHovered(item)}>
                <HackerLink
                  label={item.name}
                  href={item.url}
                  target="_blank"
                  className={linkCls}
                  prefix={<ExternalIcon />}
                  active={!isRetro}
                />
              </span>
            </span>
          ))}
        </div>
        {project.desc && <div className={descCls}>{project.desc}</div>}
      </div>
    );
  };

  return (
    <div
      onMouseLeave={() => !isRetro && isPointer && setHovered(null)}
    >
      <div data-g="projects-label" className={`${t.sectionLabel} ${isRetro ? 'animate-flash' : ''}`}>
        {!isRetro && <span style={{ color: theme === 'light' ? '#aaa' : '#4ade80', marginRight: 10, letterSpacing: 'normal', textTransform: 'none' }}>//</span>}
        Projets
      </div>
      {t.projectsNote && <span data-g="projects-note" className={t.projectsNote}>travaux choisis — pas tous.</span>}

      {/* ── Projets phares : en tête, en plus grand ── */}
      <div className={isRetro ? 'mb-3' : 'mb-8'}>
        {featured.map(project => renderProject(project, true))}
      </div>

      {/* ── Autres réalisations : liste compacte sur deux colonnes ── */}
      <div data-g="projects-note" className={`${t.sectionLabel} !text-[0.6rem] !mb-3`}>
        Autres réalisations
      </div>
      <div className="lg:columns-2 lg:gap-x-[4vw]">
        {others.map(project => renderProject(project, false))}
      </div>

      {/* ── Projet perso ── */}
      {personalProjects.length > 0 && (
      <div className={isRetro ? 'mt-3' : 'mt-6'}>
        <div data-g="wip-label" className={`${t.socialLabel} ${isRetro ? 'animate-flash' : ''}`}>
          {!isRetro && (
            <span style={{ color: theme === 'light' ? '#aaa' : '#4ade80', marginRight: 10, letterSpacing: 'normal', textTransform: 'none' }}>//</span>
          )}
          Projet perso
        </div>
        {personalProjects.map(project => (
          <div key={project.name} data-g="wip-item">
            {renderProject(project, false)}
          </div>
        ))}
      </div>
      )}

      {/* ── En cours (masqué si vide) ── */}
      {wipProjects.length > 0 && (
      <div className={isRetro ? 'mt-3' : 'mt-6'}>
        <div data-g="wip-label" className={`${t.socialLabel} ${isRetro ? 'animate-flash' : ''}`}>
          {!isRetro && (
            <span style={{ color: theme === 'light' ? '#aaa' : '#4ade80', marginRight: 10, letterSpacing: 'normal', textTransform: 'none' }}>//</span>
          )}
          En cours
        </div>

        {wipProjects.map(({ name, url, status }) => (
          <div
            key={name}
            data-g="wip-item"
            className="flex items-center gap-2 mb-1.5"
          >
            {/* Dot clignotant */}
            {!isRetro ? (
              <span
                className="inline-block w-1.5 h-1.5 rounded-full flex-shrink-0 animate-pulse"
                style={{ background: theme === 'light' ? '#888' : '#4ade80' }}
              />
            ) : (
              <span className="font-mono text-[0.65rem] text-[#000080] animate-blink flex-shrink-0">▶</span>
            )}
            <span className={`
              font-mono
              ${isRetro
                ? 'text-[0.75rem] text-black'
                : `text-[0.8rem] ${theme === 'light' ? 'text-[#666]' : 'text-[#888]'}`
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
                </a>
              ) : name}
              {status && (
                <span className={`ml-2 ${isRetro ? 'text-[#800000] italic' : 'italic text-[0.7rem]'}`}>
                  · {status}
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
      )}

      {/* ── Appel à l'action en fin de liste ── */}
      <div data-g="cta" className={`flex flex-wrap items-center gap-x-4 gap-y-2 ${isRetro ? 'mt-4' : 'mt-8'}`}>
        <span className={isRetro
          ? 'font-retro-body text-[0.8rem] text-[#800000]'
          : `font-mono text-[0.75rem] ${theme === 'light' ? 'text-[#444]' : 'text-[#ccc]'}`}>
          Envie d’échanger ?
        </span>
        <ContactButton theme={theme} />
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
