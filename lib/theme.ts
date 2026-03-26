export type Theme = 'modern' | 'light' | 'retro';

export interface ThemeClasses {
  wrapper: string;
  name: string;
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
  socialLabel: string;
  socialLink: string;
  divider: string;
  toggleBtn: string;
}

export const themes: Record<Theme, ThemeClasses> = {
  modern: {
    wrapper:      'bg-[#080808] text-[#e8e8e8]',
    name:         'font-mono text-[2rem] sm:text-[2.8rem] font-bold tracking-[-0.03em] text-white',
    tagline:      'font-mono text-[0.8rem] text-[#999] mt-6 sm:mt-8 italic',
    location:     'font-mono text-[0.75rem] text-[#777] mt-8 sm:mt-12',
    emailLink:    'font-mono text-[#aaa] text-[0.75rem] underline underline-offset-[3px] hover:text-white',
    sectionLabel: 'font-mono text-[0.65rem] tracking-[0.15em] text-[#555] uppercase mb-12 block',
    expNum:       'font-mono text-[0.65rem] text-[#555] mb-3',
    expTitle:     'font-mono text-[0.85rem] font-bold text-[#e8e8e8]',
    expTitleLink: 'text-[#e8e8e8] underline underline-offset-[3px] decoration-[#555]',
    expDesc:      'font-mono text-[0.75rem] text-[#999] mt-5 leading-loose',
    expDate:      'font-mono text-[0.7rem] text-[#666] mt-5 italic',
    expBlock:     'mb-8',
    periodLabel:  'font-mono text-[0.65rem] tracking-[0.12em] text-[#555] uppercase mb-12 block',
    projectLink:  'font-mono flex items-center gap-2 text-[0.75rem] text-[#aaa] underline underline-offset-[3px] mb-8 cursor-pointer transition-colors duration-200 hover:text-white',
    socialLabel:  'font-mono text-[0.65rem] tracking-[0.12em] text-[#555] uppercase mb-8 block',
    socialLink:   'font-mono flex items-center gap-2 text-[0.75rem] text-[#aaa] underline underline-offset-[3px] mb-6 cursor-pointer transition-colors duration-200 hover:text-white',
    divider:      'border-0 border-t border-[#1a1a1a] my-14',
    toggleBtn:    'fixed bottom-6 right-6 bg-[#111] border border-[#222] text-[#444] font-mono text-[0.65rem] px-3 py-1.5 cursor-pointer tracking-[0.08em] transition-all duration-200 z-50 hover:text-[#e8e8e8] hover:border-[#555]',
  },

  light: {
    wrapper:      'bg-[#f5f5f0] text-[#141414]',
    name:         'font-mono text-[2rem] sm:text-[2.8rem] font-bold tracking-[-0.03em] text-[#0a0a0a]',
    tagline:      'font-mono text-[0.8rem] text-[#888] mt-6 sm:mt-8 italic',
    location:     'font-mono text-[0.75rem] text-[#999] mt-8 sm:mt-12',
    emailLink:    'font-mono text-[#555] text-[0.75rem] underline underline-offset-[3px] hover:text-black',
    sectionLabel: 'font-mono text-[0.65rem] tracking-[0.15em] text-[#bbb] uppercase mb-12 block',
    expNum:       'font-mono text-[0.65rem] text-[#bbb] mb-3',
    expTitle:     'font-mono text-[0.85rem] font-bold text-[#141414]',
    expTitleLink: 'text-[#141414] underline underline-offset-[3px] decoration-[#ccc]',
    expDesc:      'font-mono text-[0.75rem] text-[#777] mt-5 leading-loose',
    expDate:      'font-mono text-[0.7rem] text-[#aaa] mt-5 italic',
    expBlock:     'mb-8',
    periodLabel:  'font-mono text-[0.65rem] tracking-[0.12em] text-[#bbb] uppercase mb-12 block',
    projectLink:  'font-mono flex items-center gap-2 text-[0.75rem] text-[#555] underline underline-offset-[3px] mb-8 cursor-pointer transition-colors duration-200 hover:text-black',
    socialLabel:  'font-mono text-[0.65rem] tracking-[0.12em] text-[#bbb] uppercase mb-8 block',
    socialLink:   'font-mono flex items-center gap-2 text-[0.75rem] text-[#555] underline underline-offset-[3px] mb-6 cursor-pointer transition-colors duration-200 hover:text-black',
    divider:      'border-0 border-t border-[#e0e0dc] my-14',
    toggleBtn:    'fixed bottom-6 right-6 bg-white border border-[#ddd] text-[#bbb] font-mono text-[0.65rem] px-3 py-1.5 cursor-pointer tracking-[0.08em] transition-all duration-200 z-50 hover:text-[#141414] hover:border-[#aaa]',
  },

  retro: {
    wrapper:      'bg-[#c0c0c0] text-black',
    name:         'text-[1.8rem] sm:text-[2.2rem] font-black text-[#000080]',
    tagline:      'font-retro-body text-[0.85rem] text-[#800000] mt-2.5 italic',
    location:     'font-retro-body text-[0.8rem] text-[#000080] mt-5',
    emailLink:    'text-[#0000ee] text-[0.8rem] underline hover:text-[#800080]',
    sectionLabel: 'font-sans font-bold text-[0.75rem] tracking-[0.05em] text-white uppercase mb-6 bg-[#000080] px-2 py-0.5 inline-block',
    expNum:       'font-retro-body text-[0.7rem] text-[#800000] mb-1.5',
    expTitle:     'font-sans font-bold text-[0.9rem] text-[#000080]',
    expTitleLink: 'text-[#0000ee] underline hover:text-[#800080]',
    expDesc:      'font-retro-body text-[0.8rem] text-black mt-2 leading-relaxed',
    expDate:      'font-retro-body text-[0.75rem] text-[#800000] mt-2 italic',
    expBlock:     'mb-8 bg-[#d4d0c8] p-3',
    periodLabel:  'font-sans font-bold text-[0.75rem] text-white bg-[#800000] px-1.5 py-0.5 inline-block mb-4 mt-4',
    projectLink:  'font-sans flex items-center gap-1.5 text-[0.8rem] text-[#0000ee] underline mb-3 cursor-pointer hover:text-[#800080]',
    socialLabel:  'font-sans font-bold text-[0.75rem] text-white bg-[#000080] px-2 py-0.5 inline-block mb-4 uppercase',
    socialLink:   'font-sans flex items-center gap-1.5 text-[0.8rem] text-[#0000ee] underline mb-2.5 cursor-pointer hover:text-[#800080]',
    divider:      'border-0 border-t-2 border-[#808080] my-6',
    toggleBtn:    'fixed bottom-6 right-6 bg-[#d4d0c8] text-black font-sans text-[0.75rem] font-bold px-3 py-1 cursor-pointer z-50 hover:bg-[#000080] hover:text-white',
  },
};
