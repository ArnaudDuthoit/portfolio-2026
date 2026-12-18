import { Theme } from '@/lib/theme';

const MAILTO = 'mailto:contact@arnaudduthoit.fr?subject=' + encodeURIComponent('Projet — contact depuis arnaudduthoit.fr');

interface Props {
  theme: Theme;
  label?: string;
  'data-g'?: string;
}

// Bouton d'appel à l'action, décliné dans le style de chaque thème
export default function ContactButton({ theme, label = 'discuter de votre projet', 'data-g': dataG }: Props) {
  const styles: Record<Theme, string> = {
    modern:
      'font-mono text-[0.75rem] px-3 py-1.5 border border-[#4ade80] text-[#4ade80] hover:bg-[#4ade80] hover:text-[#080808]',
    light:
      'font-mono text-[0.75rem] px-3 py-1.5 border border-[#141414] text-[#141414] hover:bg-[#141414] hover:text-[#f5f5f0]',
    retro:
      'font-sans font-bold text-[0.8rem] px-3 py-1 bg-[#c0c0c0] text-black active:translate-y-px',
  };

  return (
    <a
      href={MAILTO}
      data-g={dataG}
      title="contact@arnaudduthoit.fr"
      className={`inline-flex items-center gap-2 transition-colors duration-200 ${styles[theme]}`}
      style={theme === 'retro' ? { border: '2px outset #fff' } : undefined}
    >
      {theme === 'retro' ? '✉️' : <span aria-hidden>&gt;</span>}
      {label}
    </a>
  );
}
