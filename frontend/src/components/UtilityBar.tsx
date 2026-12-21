import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { LanguageToggle } from './LanguageToggle'
import { useLanguage } from '../context/language'

interface UtilityBarProps {
  backTo: string
  backLabel: string
}

export function UtilityBar({ backTo, backLabel }: UtilityBarProps) {
  const { isRtl } = useLanguage()
  const BackIcon = isRtl ? ArrowRight : ArrowLeft

  return (
    <header className="flex items-center justify-between gap-3">
      <Link
        to={backTo}
        className="inline-flex items-center gap-1 text-light-primary hover:underline font-label text-label-md"
      >
        <BackIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{backLabel}</span>
      </Link>
      <LanguageToggle />
    </header>
  )
}
