import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  Calendar,
  Clock,
  ExternalLink,
  Landmark,
  MapPin,
  Play,
  PlayCircle,
} from 'lucide-react'
import heroCourtImg from '../assets/newCourtImg.jpg'
import { AnchorButton, ButtonLink } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { useCustomerFlow } from '../context/customerFlow'
import { useLanguage } from '../context/language'
import { HomeFooter } from '../features/home/components/HomeFooter'
import { HomeHeader } from '../features/home/components/HomeHeader'
import { homeContent } from '../features/home/homeContent'

export function HomePage() {
  const { lang } = useLanguage()
  const { customer } = useCustomerFlow()
  const copy = homeContent[lang]
  // Verified customers skip details/OTP and go straight to booking.
  const bookRoute = customer?.verified ? '/booking' : '/details'

  useEffect(() => {
    document.title = copy.pageTitle
  }, [copy.pageTitle])

  return (
    <div className="min-h-screen w-full flex flex-col bg-light-surface text-light-on-surface">
      <HomeHeader copy={copy} />

      <main id="top" className="flex-1 w-full">
        {/* Hero Section */}
        <section className="w-full bg-light-surface-container-lowest border-b border-light-outline-variant">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
            <div className="flex flex-col gap-4 items-start">
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container">
                <Activity className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-label text-label-md">{copy.heroBadge}</span>
              </div>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                {copy.heroTitle}
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                {copy.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto pt-1">
                <ButtonLink
                  to={bookRoute}
                  variant="primary"
                  className="w-full sm:w-auto px-8"
                >
                  <Calendar className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{copy.ctaBookNow}</span>
                </ButtonLink>

                <AnchorButton
                  href="#how-it-works"
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  <span>{copy.ctaHow}</span>
                </AnchorButton>
              </div>
            </div>

            <div className="w-full">
              <div className="rounded-lg overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container-low">
                <img
                  src={heroCourtImg}
                  alt={copy.heroImageAlt}
                  className="w-full aspect-video object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Learn Padel Educational Section (links to C1.1) */}
        <section
          aria-labelledby="learnPadelHeading"
          className="w-full bg-light-surface border-b border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
            <Link
              to="/learn-padel"
              className="group block bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary/50 rounded-lg p-4 sm:p-6 shadow-sm hover:shadow-md transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-7 flex flex-col gap-2 items-start">
                  <h2
                    id="learnPadelHeading"
                    className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface"
                  >
                    {copy.learnHeading}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                    {copy.learnDesc}
                  </p>
                  <span className="mt-1 inline-flex items-center justify-center gap-1 min-h-10 px-4 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant group-hover:bg-light-primary group-hover:text-light-on-primary group-hover:border-light-primary text-light-on-surface font-label text-label-md transition-colors duration-state-change">
                    <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{copy.learnCta}</span>
                  </span>
                </div>

                <div className="md:col-span-5 w-full">
                  <div className="relative rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low aspect-video">
                    <img
                      src="https://img.youtube.com/vi/ssWQildTr3c/hqdefault.jpg"
                      alt={copy.learnImageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-state-change"
                    />
                    <div className="absolute inset-0 bg-light-secondary/30 group-hover:bg-light-secondary/20 transition-colors duration-state-change flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-light-surface-container-lowest/95 text-light-primary shadow-md flex items-center justify-center">
                        <Play className="w-6 h-6 fill-current" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Location, Opening Hours & Court Info */}
        <section
          id="court-info"
          className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6"
        >
          <header className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              {copy.venueHeading}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {copy.venueSubheading}
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            <Card className="h-full flex flex-col gap-3">
              <div className="w-10 h-10 rounded-md bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                {copy.locTitle}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {copy.locValue}
              </p>
              <a
                href="#contact"
                className="mt-auto inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:underline"
              >
                <span>{copy.locAction}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </Card>

            <Card className="h-full flex flex-col gap-3">
              <div className="w-10 h-10 rounded-md bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                {copy.hoursTitle}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {copy.hoursValue}
              </p>
              <span className="mt-auto font-label text-label-md text-light-on-surface-variant">
                {copy.hoursNote}
              </span>
            </Card>

            <Card className="h-full flex flex-col gap-3">
              <div className="w-10 h-10 rounded-md bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                <Landmark className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                {copy.courtTitle}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {copy.courtValue}
              </p>
              <span className="mt-auto font-label text-label-md text-light-on-surface-variant">
                {copy.courtNote}
              </span>
            </Card>
          </div>
        </section>

        {/* Pricing Guidance Section */}
        <section
          id="pricing"
          className="w-full bg-light-surface-container-low border-y border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
            <header className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                {copy.pricingHeading}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {copy.pricingSubheading}
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              <Card className="h-full shadow-none flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {copy.offPeakTitle}
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-md shrink-0">
                    {copy.offPeakTime}
                  </span>
                </div>
                <p
                  dir="ltr"
                  className="font-mono text-headline-md text-light-primary tabular-nums text-start"
                >
                  {copy.offPeakPrice}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {copy.offPeakDesc}
                </p>
              </Card>

              <Card className="h-full shadow-none flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {copy.peakTitle}
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md shrink-0">
                    {copy.peakTime}
                  </span>
                </div>
                <p
                  dir="ltr"
                  className="font-mono text-headline-md text-light-primary tabular-nums text-start"
                >
                  {copy.peakPrice}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {copy.peakDesc}
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* How Booking Works */}
        <section
          id="how-it-works"
          className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6"
        >
          <header className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              {copy.howHeading}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {copy.howSubheading}
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {copy.steps.map((step) => (
              <Card key={step.number} className="h-full shadow-none flex flex-col gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary text-light-on-primary font-mono text-label-lg tabular-nums shrink-0">
                  {step.number}
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  {step.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {step.description}
                </p>
              </Card>
            ))}
          </div>

          <div className="flex justify-center pt-2">
            <ButtonLink
              to={bookRoute}
              variant="primary"
              className="w-full sm:w-auto px-8"
            >
              <span>{copy.ctaBookNow}</span>
            </ButtonLink>
          </div>
        </section>
      </main>

      <HomeFooter copy={copy} />
    </div>
  )
}
