import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { LanguageToggle } from './LanguageToggle'
import { useLanguage } from '../context/language'

interface AppHeaderProps {
  maxWidthClass?: string
  title?: string
  backTo?: string
  backLabel?: string
  rightSlot?: ReactNode
  logoHeightClass?: string
}

export function AppHeader({
  maxWidthClass = 'max-w-5xl',
  title,
  backTo,
  backLabel,
  rightSlot,
  logoHeightClass = 'h-9',
}: AppHeaderProps) {
  const { isRtl } = useLanguage()
  const BackIcon = isRtl ? ArrowRight : ArrowLeft

  return (
    <header className="sticky top-0 z-30 w-full bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div
        className={`${maxWidthClass} mx-auto px-lg sm:px-xl py-md flex items-center justify-between gap-md`}
      >
        <div className="flex items-center gap-sm sm:gap-md min-w-0">
          {backTo && backLabel && (
            <Link
              to={backTo}
              className="inline-flex items-center gap-xs text-light-primary hover:underline font-label text-label-md shrink-0"
            >
              <BackIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{backLabel}</span>
            </Link>
          )}
          <Link to="/home" className="py-xs px-xs rounded-md inline-flex items-center shrink-0">
            <BrandLogo imgClassName={`${logoHeightClass} w-auto object-contain`} />
          </Link>
          {title && (
            <span className="hidden sm:inline font-headline text-title-md text-light-on-surface truncate">
              {title}
            </span>
          )}
        </div>

        <div className="flex items-center gap-sm shrink-0">
          {rightSlot}
          <LanguageToggle />
        </div>
      </div>
    </header>
  )
}
