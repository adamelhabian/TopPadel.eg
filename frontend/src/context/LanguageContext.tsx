import { useEffect, useState, type ReactNode } from 'react'
import { LanguageContext, type Language } from './language'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('ar')
  const isRtl = lang === 'ar'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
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
