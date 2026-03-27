'use client';

import { Theme, ThemeClasses } from '@/lib/theme';
import HackerLink from './HackerLink';

interface ExpItem {
  num?: string;
  title: string;
  company: string;
  url?: string;
  desc: string;
  date: string;
}

const current: ExpItem[] = [
  {
    title: 'Développeur',
    company: "canopea agence de com'",
    url: 'https://canopea-webmarketing.fr',
    desc: "Canopea vous accompagne dans tous vos projets de communication. Je prends en charge l'intégralité du cycle de conception web — de l'analyse du besoin et du design jusqu'au développement, la mise en ligne et la formation des équipes à l'utilisation du site. En parallèle, j'accompagne les entreprises dans la mise en place de workflows automatisés par IA pour optimiser leurs processus internes, et dans la gestion de leurs campagnes Google Ads.",
    date: 'depuis janvier 2020',
  },
];

const past: ExpItem[] = [
  {
    num: '01',
    title: 'Stagiaire Développeur Web & Mobile',
    company: 'ISOLUD — Fourmies',
    url: 'https://isolud.com/',
    desc: "Extension Firefox & Chrome + site de gestion de favoris. Site web de la promotion UP TO Fourmies.",
    date: '',
  },
  {
    num: '02',
    title: 'Technicien de Production Industrielle',
    company: 'Scotts Lawn Service — Hautmont',
    url: 'https://scottsmiraclegro.com/en-us/home',
    desc: "Maintenance préventive et curative des équipements. Mise en place et suivi d'une GMAO.",
    date: '',
  },
  {
    num: '03',
    title: 'Apprenti Ingénieur',
    company: 'Tata Steel — Maubeuge',
    url: 'https://www.tatasteeluk.com/fr/homepage',
    desc: '',
    date: '',
  },
];

interface Props {
  theme: Theme;
  t: ThemeClasses;
}

function ExpEntry({ item, t, isRetro }: { item: ExpItem; t: ThemeClasses; isRetro: boolean; }) {
  return (
    <div className={t.expBlock} style={isRetro ? { border: '2px outset #fff' } : {}}>
      {item.num && <div className={t.expNum}>{item.num}</div>}
      <div className={t.expTitle}>
        {item.title} @{' '}
        <HackerLink href={item.url ?? '#'} label={item.company} className={t.expTitleLink} active={!isRetro} target={item.url ? '_blank' : undefined} />
        {!isRetro && item.date && <span className={t.expDate} style={{ display: 'inline', marginLeft: '0.75rem' }}>{item.date}</span>}
      </div>
      {isRetro && item.date && <div className={t.expDate}>{item.date}</div>}
      {item.desc && <div className={t.expDesc}>{item.desc}</div>}
    </div>
  );
}

export default function Experience({ theme, t }: Props) {
  const isRetro = theme === 'retro';

  return (
    <div className="flex flex-col" style={{ gap: isRetro ? '1.5rem' : '1.5rem' }}>

      {/* ── BLOC 1 : En ce moment ── */}
      <div>
        <div data-g="section-label" className={`${t.sectionLabel} ${isRetro ? 'animate-flash' : ''}`}>
          {!isRetro && <span style={{ color: theme === 'light' ? '#aaa' : '#4ade80', marginRight: 10, letterSpacing: 'normal', textTransform: 'none' }}>//</span>}
          En ce moment
        </div>
        {current.map((item) => (
          <div key={`current-${item.company}`} data-g="exp-current">
            <ExpEntry item={item} t={t} isRetro={isRetro} />
          </div>
        ))}
      </div>

      {/* ── BLOC 2 : Avant ── */}
      <div>
        <div data-g="period-label" className={`${t.periodLabel} ${isRetro ? 'animate-flash' : ''}`}
          style={isRetro ? { animationDelay: '0.8s' } : {}}>
          {!isRetro && <span style={{ color: theme === 'light' ? '#aaa' : '#4ade80', marginRight: 10, letterSpacing: 'normal', textTransform: 'none' }}>//</span>}
          Avant
        </div>
        {past.map((item) => (
          <div key={`past-${item.num}`} data-g="exp-past">
            <ExpEntry item={item} t={t} isRetro={isRetro} />
          </div>
        ))}
      </div>

    </div>
  );
}
