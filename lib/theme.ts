export type Theme = 'modern' | 'light' | 'retro';

export interface ThemeClasses {
  wrapper: string;
  name: string;
  role: string;
  tagline: string;
  location: string;
  emailLink: string;
  sectionLabel: string;
  expNum: string;
  expTitle: string;
  expTitleLink: string;
  expDesc: string;
  expDate: string;
  expBlock: string;
  periodLabel: string;
  projectLink: string;
  projectsNote: string;
  socialLabel: string;
  socialLink: string;
  divider: string;
  toggleBtn: string;
}

export const themes: Record<Theme, ThemeClasses> = {
  modern: {
    wrapper:      'theme-modern bg-[#080808] text-[#e8e8e8]',
    name:         'font-mono text-[2rem] sm:text-[2.8rem] font-bold tracking-[-0.03em] text-white',
    role:         'font-mono text-[0.68rem] tracking-[0.1em] text-[#4ade80] uppercase mt-2',
    tagline:      'font-mono text-[0.8rem] text-[#b0b0b0] mt-3 italic',
    location:     'font-mono text-[0.75rem] text-[#aaa] mt-5',
    emailLink:    'font-mono text-[#ccc] text-[0.75rem] underline underline-offset-[3px] hover:text-white',
    sectionLabel: 'font-mono text-[0.65rem] tracking-[0.15em] text-[#888] uppercase mb-7 block',
    expNum:       'font-mono text-[0.65rem] text-[#7a7a7a] mb-1',
    expTitle:     'font-mono text-[0.85rem] font-bold text-[#e8e8e8]',
    expTitleLink: 'text-[#e8e8e8] underline underline-offset-[3px] decoration-[#666]',
    expDesc:      'font-mono text-[0.75rem] text-[#b0b0b0] mt-3 leading-normal',
    expDate:      'font-mono text-[0.7rem] text-[#888] italic',
    expBlock:     'mb-4',
    periodLabel:  'font-mono text-[0.65rem] tracking-[0.12em] text-[#888] uppercase mb-5 block',
    projectLink:  'font-mono inline-flex items-center gap-2 text-[0.75rem] text-[#bbb] underline underline-offset-[3px] mb-8 cursor-pointer transition-colors duration-200 hover:text-white',
    projectsNote: 'font-mono text-[0.6rem] text-[#7a7a7a] italic -mt-3 mb-6 block',
    socialLabel:  'font-mono text-[0.65rem] tracking-[0.12em] text-[#888] uppercase mb-5 block',
    socialLink:   'font-mono inline-flex items-center gap-2 text-[0.75rem] text-[#bbb] underline underline-offset-[3px] mb-4 cursor-pointer transition-colors duration-200 hover:text-white',
    divider:      'border-0 border-t border-[#1a1a1a] my-14',
    toggleBtn:    'bg-[#111] border border-[#222] text-[#666] font-mono text-[0.65rem] px-3 py-1.5 cursor-pointer tracking-[0.08em] transition-all duration-200 hover:text-[#e8e8e8] hover:border-[#555]',
  },

  light: {
    wrapper:      'theme-light bg-[#f5f5f0] text-[#141414]',
    name:         'font-mono text-[2rem] sm:text-[2.8rem] font-bold tracking-[-0.03em] text-[#0a0a0a]',
    role:         'font-mono text-[0.68rem] tracking-[0.1em] text-[#666] uppercase mt-2',
    tagline:      'font-mono text-[0.8rem] text-[#666] mt-3 italic',
    location:     'font-mono text-[0.75rem] text-[#666] mt-5',
    emailLink:    'font-mono text-[#444] text-[0.75rem] underline underline-offset-[3px] hover:text-black',
    sectionLabel: 'font-mono text-[0.65rem] tracking-[0.15em] text-[#666] uppercase mb-7 block',
    expNum:       'font-mono text-[0.65rem] text-[#666] mb-1',
    expTitle:     'font-mono text-[0.85rem] font-bold text-[#141414]',
    expTitleLink: 'text-[#141414] underline underline-offset-[3px] decoration-[#aaa]',
    expDesc:      'font-mono text-[0.75rem] text-[#555] mt-3 leading-normal',
    expDate:      'font-mono text-[0.7rem] text-[#666] italic',
    expBlock:     'mb-4',
    periodLabel:  'font-mono text-[0.65rem] tracking-[0.12em] text-[#666] uppercase mb-5 block',
    projectLink:  'font-mono inline-flex items-center gap-2 text-[0.75rem] text-[#444] underline underline-offset-[3px] mb-8 cursor-pointer transition-colors duration-200 hover:text-black',
    projectsNote: 'font-mono text-[0.6rem] text-[#666] italic -mt-3 mb-6 block',
    socialLabel:  'font-mono text-[0.65rem] tracking-[0.12em] text-[#666] uppercase mb-5 block',
    socialLink:   'font-mono inline-flex items-center gap-2 text-[0.75rem] text-[#444] underline underline-offset-[3px] mb-4 cursor-pointer transition-colors duration-200 hover:text-black',
    divider:      'border-0 border-t border-[#e0e0dc] my-14',
    toggleBtn:    'bg-white border border-[#ddd] text-[#999] font-mono text-[0.65rem] px-3 py-1.5 cursor-pointer tracking-[0.08em] transition-all duration-200 hover:text-[#141414] hover:border-[#aaa]',
  },

  retro: {
    wrapper:      'bg-[#c0c0c0] text-black',
    name:         'text-[1.8rem] sm:text-[2.2rem] font-black text-[#000080]',
    role:         'font-sans font-bold text-[0.7rem] text-[#800000] mt-1',
    tagline:      'font-retro-body text-[0.85rem] text-[#800000] mt-2.5 italic',
    location:     'font-retro-body text-[0.8rem] text-[#000080] mt-3',
    emailLink:    'text-[#0000ee] text-[0.8rem] underline hover:text-[#800080]',
    sectionLabel: 'font-sans font-bold text-[0.75rem] tracking-[0.05em] text-white uppercase mb-3 bg-[#000080] px-2 py-0.5 inline-block',
    expNum:       'font-retro-body text-[0.7rem] text-[#800000] mb-0.5',
    expTitle:     'font-sans font-bold text-[0.9rem] text-[#000080]',
    expTitleLink: 'text-[#0000ee] underline hover:text-[#800080]',
    expDesc:      'font-retro-body text-[0.75rem] text-black mt-1.5 leading-normal',
    expDate:      'font-retro-body text-[0.7rem] text-[#800000] mt-1 italic',
    expBlock:     'mb-2 bg-[#d4d0c8] p-2',
    periodLabel:  'font-sans font-bold text-[0.75rem] tracking-[0.05em] text-white uppercase bg-[#000080] px-2 py-0.5 inline-block mb-2 mt-2',
    projectLink:  'font-sans inline-flex items-center gap-1.5 text-[0.8rem] text-[#0000ee] underline mb-3 cursor-pointer hover:text-[#800080]',
    projectsNote: 'font-retro-body text-[0.7rem] text-[#800000] italic -mt-3 mb-4 block',
    socialLabel:  'font-sans font-bold text-[0.75rem] text-white bg-[#000080] px-2 py-0.5 inline-block mb-2 uppercase',
    socialLink:   'font-sans inline-flex items-center gap-1.5 text-[0.8rem] text-[#0000ee] underline mb-1.5 cursor-pointer hover:text-[#800080]',
    divider:      'border-0 border-t-2 border-[#808080] my-6',
    toggleBtn:    'bg-[#d4d0c8] text-black font-sans text-[0.75rem] font-bold px-3 py-1 cursor-pointer hover:bg-[#000080] hover:text-white',
  },
};
