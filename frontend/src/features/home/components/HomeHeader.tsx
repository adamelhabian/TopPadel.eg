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

// Shared sticky navigation bar used by C1 (Home) and C1.1 (Learn Padel).
export function HomeHeader({ copy }: HomeHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { customer } = useCustomerFlow()
  const bookRoute = customer?.verified ? '/booking' : '/details'

  // Close the mobile navigation drawer after selecting a link.
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-30 w-full bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <Link to="/home#top" className="py-1 px-2 rounded-md inline-flex items-center shrink-0">
          <BrandLogo imgClassName="h-10 sm:h-12 w-auto object-contain" />
        </Link>

        <nav
          aria-label={copy.navMainAriaLabel}
          className="hidden md:flex items-center gap-6"
        >
          <a
            href="/home#court-info"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
          >
            {copy.navCourt}
          </a>
          <a
            href="/home#pricing"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
          >
            {copy.navPricing}
          </a>
          <a
            href="/home#how-it-works"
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

        <div className="flex items-center gap-2 shrink-0">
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
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 flex flex-col gap-2"
        >
          <a
            href="/home#court-info"
            onClick={closeMenu}
            className="py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            {copy.navCourt}
          </a>
          <a
            href="/home#pricing"
            onClick={closeMenu}
            className="py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            {copy.navPricing}
          </a>
          <a
            href="/home#how-it-works"
            onClick={closeMenu}
            className="py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            {copy.navHow}
          </a>
          <Link
            to="/account"
            onClick={closeMenu}
            className="py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            {copy.navMyBookings}
          </Link>
        </nav>
      )}
    </header>
  )
}
