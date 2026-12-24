import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BrandLogo } from '../../../components/BrandLogo'
import { useCustomerFlow } from '../../../context/customerFlow'
import { useLanguage } from '../../../context/language'
import type { HomeCopy } from '../homeContent'

interface HomeFooterProps {
  copy: HomeCopy
}

// Shared dark footer used by C1 (Home) and C1.1 (Learn Padel).
export function HomeFooter({ copy }: HomeFooterProps) {
  const { customer } = useCustomerFlow()
  const { lang } = useLanguage()
  // Toggle inline placeholder notice for Privacy Policy & Terms.
  const [privacyNotice, setPrivacyNotice] = useState(false)
  const bookRoute = customer?.verified ? '/booking' : '/details'
  return (
    <footer id="contact" className="w-full bg-light-secondary text-light-on-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex flex-col gap-2 items-start">
          <div className="bg-light-surface-container-lowest p-2 rounded-md inline-flex">
            <BrandLogo imgClassName="h-10 w-auto object-contain" />
          </div>
          <p className="font-body text-body-sm text-light-on-secondary/80">
            {copy.footerTagline}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-headline text-title-md text-light-on-secondary">
            {copy.contactTitle}
          </h3>
          <p className="font-body text-body-sm text-light-on-secondary/80">
            <span>{copy.phoneLabel}</span>{' '}
            <span dir="ltr" className="font-mono inline-block mx-1 tabular-nums">
              {copy.phoneValue}
            </span>
          </p>
          <p className="font-body text-body-sm text-light-on-secondary/80">
            <span>{copy.emailLabel}</span>{' '}
            <span dir="ltr" className="font-mono inline-block mx-1">
              {copy.emailValue}
            </span>
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-headline text-title-md text-light-on-secondary">
            {copy.linksTitle}
          </h3>
          <Link
            to={bookRoute}
            className="font-body text-body-sm text-light-on-secondary/80 hover:text-light-on-secondary transition-colors duration-state-change"
          >
            {copy.ctaBook}
          </Link>
          <button
            type="button"
            onClick={() => setPrivacyNotice((prev) => !prev)}
            className="text-start font-body text-body-sm text-light-on-secondary/80 hover:text-light-on-secondary transition-colors duration-state-change cursor-pointer"
          >
            {copy.privacyLink}
          </button>
          {privacyNotice && (
            <p className="font-body text-body-sm text-light-on-secondary/70 border-t border-light-on-secondary/20 pt-1">
              {lang === 'ar'
                ? 'سياسة الخصوصية والشروط الكاملة قيد الإعداد من إدارة النادي.'
                : 'Full privacy policy and terms will be published by club management.'}
            </p>
          )}
        </div>
      </div>
    </footer>
  )
}
