import { Globe } from 'lucide-react'
import { useLanguage } from '../context/language'

interface LanguageToggleProps {
  className?: string
}

export function LanguageToggle({ className = '' }: LanguageToggleProps) {
  const { lang, toggleLanguage } = useLanguage()
  const label = lang === 'ar' ? 'English' : 'عربي'

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className={`inline-flex items-center justify-center gap-xs px-md py-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low text-light-on-surface font-label transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${className}`}
    >
      <Globe className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
      <span className="font-label text-label-md">{label}</span>
    </button>
  )
}
