import { create } from 'zustand';

interface LangState {
  lang: 'en' | 'zh';
  toggleLang: () => void;
}

export const useStore = create<LangState>((set) => ({
  lang: 'zh',
  toggleLang: () => set((state) => ({ lang: state.lang === 'zh' ? 'en' : 'zh' })),
}));
