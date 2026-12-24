import { useEffect } from 'react'
import { Calendar, Play } from 'lucide-react'
import { ButtonLink } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { useCustomerFlow } from '../context/customerFlow'
import { useLanguage } from '../context/language'
import { HomeFooter } from '../features/home/components/HomeFooter'
import { HomeHeader } from '../features/home/components/HomeHeader'
import { homeContent } from '../features/home/homeContent'

export function LearnPadelPage() {
  const { lang } = useLanguage()
  const { customer } = useCustomerFlow()
  const copy = homeContent[lang]
  // Verified customers skip details/OTP and go straight to booking.
  const bookRoute = customer?.verified ? '/booking' : '/details'

  useEffect(() => {
    document.title = copy.learnPageTitle
  }, [copy.learnPageTitle])

  return (
    <div className="min-h-screen w-full flex flex-col bg-light-surface text-light-on-surface">
      <HomeHeader copy={copy} />

      <main className="flex-1 w-full">
        {/* Page Header & Prominent YouTube Video Preview */}
        <section className="w-full bg-light-surface-container-lowest border-b border-light-outline-variant">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 lg:py-12 flex flex-col gap-6 items-center text-center">
            <header className="flex flex-col gap-2 items-center">
              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                {copy.learnHeading}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                {copy.learnPageSubtitle}
              </p>
            </header>

            <div className="w-full">
              <a
                href="https://youtu.be/ssWQildTr3c"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.learnVideoAriaLabel}
                className="group relative block w-full aspect-video rounded-lg overflow-hidden border border-light-outline-variant shadow-md bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <img
                  src="https://img.youtube.com/vi/ssWQildTr3c/hqdefault.jpg"
                  alt={copy.learnImageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-state-change"
                />
                <div className="absolute inset-0 bg-light-secondary/35 group-hover:bg-light-secondary/20 transition-colors duration-state-change flex items-center justify-center">
                  <span className="w-20 h-14 rounded-lg bg-light-error group-hover:scale-110 transition-transform duration-state-change shadow-lg flex items-center justify-center">
                    <Play
                      className="w-8 h-8 text-light-on-error fill-current"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* Ready to Play CTA Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <Card className="flex flex-col items-center text-center gap-4">
            <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose">
              {copy.learnBelowVideoCopy}
            </p>
            <ButtonLink
              to={bookRoute}
              variant="primary"
              className="w-full sm:w-auto px-8"
            >
              <Calendar className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{copy.learnCtaBookCourt}</span>
            </ButtonLink>
          </Card>
        </section>
      </main>

      <HomeFooter copy={copy} />
    </div>
  )
}
