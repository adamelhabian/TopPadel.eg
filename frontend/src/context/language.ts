import { createContext, useContext } from 'react'

export type Language = 'ar' | 'en'

export interface LanguageContextValue {
  lang: Language
  isRtl: boolean
  toggleLanguage: () => void
  setLanguage: (next: Language) => void
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
)

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
