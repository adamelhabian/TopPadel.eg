// Persists AR/EN language selection in localStorage and updates document dir (rtl/ltr).
import { useEffect, useState, type ReactNode } from 'react'
import { LanguageContext, type Language } from './language'

const LANG_STORAGE_KEY = 'toppadel_lang'

/**
 * Reads the persisted language preference from localStorage, defaulting to Arabic ('ar').
 */
function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY)
    if (saved === 'en' || saved === 'ar') return saved
  } catch {
    // Ignore storage access errors
  }
  return 'ar'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(getInitialLanguage)
  const isRtl = lang === 'ar'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang)
    } catch {
      // Ignore storage write errors
    }
  }, [lang, isRtl])

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))
  }

  return (
    <LanguageContext.Provider
      value={{ lang, isRtl, toggleLanguage, setLanguage: setLang }}
    >
      {children}
    </LanguageContext.Provider>
  )
}
