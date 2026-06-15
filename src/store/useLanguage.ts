import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Lang, SiteContent } from '@/types'
import { en } from '@/content/en'
import { es } from '@/content/es'

const dictionaries: Record<Lang, SiteContent> = { en, es }

interface LanguageState {
  lang: Lang
  setLang: (lang: Lang) => void
  toggle: () => void
}

export const useLanguage = create<LanguageState>()(
  persist(
    (set) => ({
      lang: 'en', // English by default (PRD §9)
      setLang: (lang) => set({ lang }),
      toggle: () => set((s) => ({ lang: s.lang === 'en' ? 'es' : 'en' })),
    }),
    {
      name: 'ir-lang',
      partialize: (state) => ({ lang: state.lang }),
    },
  ),
)

/** Returns the active dictionary plus the current language code. */
export function useContent(): { t: SiteContent; lang: Lang } {
  const lang = useLanguage((s) => s.lang)
  return { t: dictionaries[lang], lang }
}
