import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { dict, type DictKey } from './dict'

export type Lang = 'en' | 'ar'
export type L10n = { en: string; ar: string }

export const LANGS: Lang[] = ['en', 'ar']
export const isLang = (v: unknown): v is Lang => v === 'en' || v === 'ar'

type Ctx = {
  lang: Lang
  dir: 'ltr' | 'rtl'
  t: (key: DictKey) => string
  /** pick the right side of a bilingual field */
  l: (v: L10n) => string
  /** build a localized path: to('/products') → /ar/products */
  to: (path: string) => string
  switchLang: () => void
}

const LangContext = createContext<Ctx | null>(null)

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    try {
      localStorage.setItem('maze-lang', lang)
    } catch {
      /* storage blocked — language still lives in the URL */
    }
  }, [lang, dir])

  const value: Ctx = {
    lang,
    dir,
    t: (key) => dict[lang][key] ?? dict.en[key] ?? key,
    l: (v) => v[lang] || v.en,
    to: (path) => `/${lang}${path === '/' ? '' : path}`,
    // US-WEB-01: keep the current route + query when toggling language
    switchLang: () => {
      const next: Lang = lang === 'en' ? 'ar' : 'en'
      const rest = location.pathname.replace(/^\/(en|ar)/, '')
      navigate(`/${next}${rest}${location.search}`, { replace: false })
    },
  }

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}

export function preferredLang(): Lang {
  try {
    const saved = localStorage.getItem('maze-lang')
    if (isLang(saved)) return saved
  } catch {
    /* ignore */
  }
  return 'ar' // Arabic is the default language
}
