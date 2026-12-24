import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import logoUrl from '../assets/toppadel-logo.png'

// Matches the CSS splashLogoSequence animation duration before redirecting to Home.
const SPLASH_DURATION_MS = 2300

export function SplashPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const prevTitle = document.title
    document.title = 'TopPadel — شاشة البداية'

    const timer = window.setTimeout(() => {
      navigate('/home', { replace: true })
    }, SPLASH_DURATION_MS)

    return () => {
      window.clearTimeout(timer)
      document.title = prevTitle
    }
  }, [navigate])

  return (
    <main className="w-full min-h-screen bg-light-surface-container-lowest flex items-center justify-center px-6 overflow-hidden">
      <img
        src={logoUrl}
        alt="TopPadel"
        className="splash-logo-animate block mx-auto w-56 sm:w-64 md:w-72 h-auto max-w-full object-contain select-none"
      />
    </main>
  )
}
