import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { BrandLogo } from '../../../components/BrandLogo'
import { LanguageToggle } from '../../../components/LanguageToggle'
import { ButtonLink } from '../../../components/ui/Button'
import { useCustomerFlow } from '../../../context/customerFlow'
import type { HomeCopy } from '../homeContent'

interface HomeHeaderProps {
  copy: HomeCopy
}

export function HomeHeader({ copy }: HomeHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { customer } = useCustomerFlow()
  const bookRoute = customer?.verified ? '/booking' : '/details'

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-30 w-full bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-lg sm:px-xl py-md flex items-center justify-between gap-md">
        <a href="#top" className="py-xs px-sm rounded-md inline-flex items-center shrink-0">
          <BrandLogo imgClassName="h-10 sm:h-12 w-auto object-contain" />
        </a>

        <nav
          aria-label={copy.navMainAriaLabel}
          className="hidden md:flex items-center gap-xl"
        >
          <a
            href="#court-info"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
          >
            {copy.navCourt}
          </a>
          <a
            href="#pricing"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
          >
            {copy.navPricing}
          </a>
          <a
            href="#how-it-works"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
          >
            {copy.navHow}
          </a>
          <Link
            to="/account"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
          >
            {copy.navMyBookings}
          </Link>
        </nav>

        <div className="flex items-center gap-sm shrink-0">
          <LanguageToggle />

          <ButtonLink
            to={bookRoute}
            variant="primary"
            size="compact"
            className="hidden sm:inline-flex"
          >
            <span>{copy.ctaBook}</span>
          </ButtonLink>

          <button
            type="button"
            aria-label={copy.menuAriaLabel}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low cursor-pointer transition-colors duration-state-change"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label={copy.navMobileAriaLabel}
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-lg py-md flex flex-col gap-sm"
        >
          <a
            href="#court-info"
            onClick={closeMenu}
            className="py-sm font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            {copy.navCourt}
          </a>
          <a
            href="#pricing"
            onClick={closeMenu}
            className="py-sm font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            {copy.navPricing}
          </a>
          <a
            href="#how-it-works"
            onClick={closeMenu}
            className="py-sm font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            {copy.navHow}
          </a>
          <Link
            to="/account"
            onClick={closeMenu}
            className="py-sm font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            {copy.navMyBookings}
          </Link>
        </nav>
      )}
    </header>
  )
}
