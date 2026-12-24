import { useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowRight, KeyRound, Loader2 } from 'lucide-react'
import { BrandLogo } from '../../../components/BrandLogo'
import { LanguageToggle } from '../../../components/LanguageToggle'
import { useLanguage } from '../../../context/language'

const CODE_LEN = 6

export function AdminMfaPage() {
  const { lang } = useLanguage()
  const navigate = useNavigate()
  const isAr = lang === 'ar'

  const [digits, setDigits] = useState<string[]>(Array(CODE_LEN).fill(''))
  const [useRecovery, setUseRecovery] = useState(false)
  const [recoveryCode, setRecoveryCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])

  const handleDigitChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '').slice(-1)
    setDigits((prev) => {
      const next = [...prev]
      next[index] = clean
      return next
    })
    setError('')
    if (clean && index < CODE_LEN - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, CODE_LEN)
    if (!pasted) return
    e.preventDefault()
    const next = Array(CODE_LEN).fill('')
    for (let i = 0; i < pasted.length; i += 1) {
      next[i] = pasted[i]
    }
    setDigits(next)
    setError('')
    inputRefs.current[Math.min(pasted.length, CODE_LEN - 1)]?.focus()
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (useRecovery) {
      if (recoveryCode.trim().length < 6) {
        setError(
          isAr
            ? 'كود الاسترداد غير صحيح.'
            : 'Invalid recovery code.'
        )
        return
      }
    } else {
      const code = digits.join('')
      if (!/^\d{6}$/.test(code)) {
        setError(
          isAr
            ? 'رمز المصادقة غير صحيح. تأكد من الرقم الظاهر في التطبيق وحاول تاني.'
            : 'Invalid authenticator code. Check your app and try again.'
        )
        return
      }
    }

    setError('')
    setLoading(true)
    window.setTimeout(() => {
      setLoading(false)
      navigate('/owner')
    }, 500)
  }

  return (
    <div className="min-h-screen w-full flex flex-col justify-between px-4 sm:px-6 py-6 bg-light-surface text-light-on-surface font-body antialiased overflow-x-hidden">
      {/* Top Admin Utility Bar */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between gap-3">
        <Link
          to="/owner/login"
          className="inline-flex items-center gap-1.5 text-light-primary hover:underline font-label text-label-md"
        >
          <ArrowRight className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" aria-hidden="true" />
          <span>{isAr ? 'الرجوع لتسجيل الدخول' : 'Back to Sign In'}</span>
        </Link>

        <LanguageToggle />
      </header>

      {/* Centered Desktop Admin MFA Card */}
      <main className="w-full max-w-md mx-auto my-8 flex flex-col gap-4">
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <div className="bg-light-surface-container-lowest py-3 px-4 flex justify-center">
            <BrandLogo imgClassName="h-24 w-auto object-contain" />
          </div>

          <header className="flex flex-col gap-1 text-center">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              {isAr ? 'التحقق بخطوتين' : 'Two-Factor Verification'}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {useRecovery
                ? isAr
                  ? 'اكتب أحد أكواد الاسترداد المحفوظة للدخول لحساب الإدارة'
                  : 'Enter one of your saved recovery codes to access the admin console'
                : isAr
                  ? 'افتح تطبيق المصادقة (Authenticator) واكتب الكود المكون من 6 أرقام'
                  : 'Open your authenticator app and enter the current 6-digit code'}
            </p>
          </header>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 p-3 rounded-md bg-light-error-container border border-light-error/20 text-light-on-error-container"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <span className="font-body text-body-sm">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            {!useRecovery ? (
              <div className="flex flex-col gap-2">
                <label className="font-label text-label-lg text-light-on-surface text-center">
                  {isAr ? 'رمز المصادقة (6 أرقام)' : 'Authenticator code (6 digits)'}
                </label>
                <div dir="ltr" className="grid grid-cols-6 gap-2">
                  {digits.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => {
                        inputRefs.current[index] = el
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      aria-label={`Digit ${index + 1}`}
                      value={digit}
                      onChange={(e) => handleDigitChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={handlePaste}
                      className={`w-full h-12 text-center rounded-md bg-light-surface-container-lowest border font-mono text-mono-lg tabular-nums text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 ${
                        error
                          ? 'border-light-error'
                          : digit
                            ? 'border-light-primary'
                            : 'border-light-outline-variant'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-lg text-light-on-surface">
                  {isAr ? 'كود الاسترداد' : 'Recovery code'}
                </span>
                <input
                  type="text"
                  dir="ltr"
                  placeholder="TP-XXXX-XXXX"
                  value={recoveryCode}
                  onChange={(e) => {
                    setRecoveryCode(e.target.value)
                    setError('')
                  }}
                  className="w-full min-h-12 px-4 py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant/50 font-mono text-mono-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
                />
              </label>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 rounded-md bg-light-primary hover:bg-light-primary-dark text-light-on-primary font-label text-label-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
                loading ? 'cursor-wait opacity-90' : 'cursor-pointer'
              }`}
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              <span>
                {loading
                  ? isAr ? 'جاري تأكيد الدخول...' : 'Verifying...'
                  : isAr ? 'تأكيد الدخول' : 'Verify & Sign In'}
              </span>
            </button>
          </form>

          <div className="flex justify-center pt-3 border-t border-light-outline-variant/60">
            <button
              type="button"
              onClick={() => {
                setUseRecovery((prev) => !prev)
                setError('')
              }}
              className="inline-flex items-center justify-center gap-2 min-h-10 px-4 py-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low text-light-on-surface font-label text-label-md transition-colors cursor-pointer"
            >
              <KeyRound className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
              <span>
                {useRecovery
                  ? isAr ? 'الرجوع لتطبيق المصادقة' : 'Back to authenticator app'
                  : isAr ? 'استخدام كود الاسترداد' : 'Use a recovery code'}
              </span>
            </button>
          </div>
        </article>
      </main>

      <footer className="text-center">
        <span className="font-body text-body-sm text-light-on-surface-variant">
          TopPadel Owner Console • Two-Factor Verification
        </span>
      </footer>
    </div>
  )
}
