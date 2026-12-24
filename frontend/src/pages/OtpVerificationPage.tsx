import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
} from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2, MailCheck } from 'lucide-react'
import { BrandLogo } from '../components/BrandLogo'
import { UtilityBar } from '../components/UtilityBar'
import { Alert } from '../components/ui/Alert'
import { Button, ButtonLink } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { CLUB_CONFIG } from '../config/clubConfig'
import { useCustomerFlow } from '../context/customerFlow'
import { useLanguage } from '../context/language'
import { sendOtpCode, verifyOtpCode } from '../services/authService'

const OTP_LENGTH = 6

const copy = {
  ar: {
    pageTitle: 'TopPadel — تأكيد رقم الموبايل',
    changePhone: 'تغيير رقم الموبايل',
    heading: 'اكتب كود التحقق',
    sentTo: 'أرسلنا لك كود التحقق على رقم الموبايل',
    otpLabel: 'كود التحقق (6 أرقام)',
    digitLabel: (idx: number) => `الرقم ${idx + 1}`,
    expiryHint: 'الكود صالح لمدة 5 دقايق ويستخدم مرة واحدة فقط (بيئة عرض: أي 6 أرقام غير 000000)',
    cta: 'تأكيد الرقم والمتابعة',
    ctaLoading: 'جاري التحقق...',
    didNotReceive: 'موصلكش الكود؟',
    resendIn: 'إعادة إرسال خلال',
    resendNow: 'ابعت كود جديد',
    invalidErr: 'الكود غلط أو انتهت صلاحيته. جرب تاني أو اطلب كود جديد.',
    resentMsg: 'بعتنالك كود جديد على موبايلك، والكود القديم اتلغى.',
  },
  en: {
    pageTitle: 'TopPadel — Verify Mobile Number',
    changePhone: 'Change mobile number',
    heading: 'Enter verification code',
    sentTo: 'We sent a verification code to your mobile number',
    otpLabel: 'Verification code (6 digits)',
    digitLabel: (idx: number) => `Digit ${idx + 1}`,
    expiryHint: 'Code expires in 5 minutes and is single-use (mock mode: any 6 digits except 000000)',
    cta: 'Verify & Continue',
    ctaLoading: 'Verifying...',
    didNotReceive: "Didn't receive it?",
    resendIn: 'Resend in',
    resendNow: 'Resend code',
    invalidErr: 'Incorrect or expired code. Please try again or request a new code.',
    resentMsg: 'A new code was sent to your phone. The previous code is no longer valid.',
  },
}

type OtpBannerState = 'none' | 'invalid' | 'resent'

/**
 * C2.1 — 6-digit SMS OTP verification screen with paste, backspace, and resend countdown.
 */
export function OtpVerificationPage() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const navigate = useNavigate()
  const { customer, markCustomerVerified } = useCustomerFlow()

  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''))
  const [verifying, setVerifying] = useState(false)
  const [banner, setBanner] = useState<OtpBannerState>('none')
  const [secondsLeft, setSecondsLeft] = useState(CLUB_CONFIG.otpResendSeconds)
  const inputsRef = useRef<Array<HTMLInputElement | null>>([])

  const displayPhone = customer?.phone ?? ''

  useEffect(() => {
    document.title = t.pageTitle
  }, [t.pageTitle])

  useEffect(() => {
    if (!customer) {
      navigate('/details', { replace: true })
      return
    }
    inputsRef.current[0]?.focus()
  }, [customer, navigate])

  useEffect(() => {
    if (secondsLeft <= 0) return
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [secondsLeft])

  const handleChange = (index: number, raw: string) => {
    const clean = raw.replace(/\D/g, '').slice(-1)
    setDigits((prev) => {
      const next = [...prev]
      next[index] = clean
      return next
    })
    if (banner === 'invalid') setBanner('none')
    if (clean && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, OTP_LENGTH)
    if (!pasted) return
    e.preventDefault()
    const next = Array(OTP_LENGTH).fill('')
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i]
    setDigits(next)
    setBanner('none')
    inputsRef.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus()
  }

  const handleResend = async () => {
    if (secondsLeft > 0 || !customer) return
    setDigits(Array(OTP_LENGTH).fill(''))
    setSecondsLeft(CLUB_CONFIG.otpResendSeconds)
    await sendOtpCode({
      fullName: customer.fullName,
      phone: customer.phone,
      email: customer.email,
    })
    setBanner('resent')
    inputsRef.current[0]?.focus()
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const code = digits.join('')
    if (code.length < OTP_LENGTH) {
      setBanner('invalid')
      return
    }

    setVerifying(true)
    const res = await verifyOtpCode(displayPhone, code)
    setVerifying(false)

    if (!res.success) {
      setBanner('invalid')
      return
    }

    markCustomerVerified()
    navigate('/booking', { replace: true })
  }

  const formattedCountdown = `00:${String(secondsLeft).padStart(2, '0')}`

  return (
    <div className="min-h-screen w-full flex flex-col justify-between px-4 py-6 max-w-md mx-auto">
      <UtilityBar backTo="/details" backLabel={t.changePhone} />

      <main className="my-6 flex flex-col gap-4">
        <Card className="flex flex-col gap-6">
          <div className="py-3 px-4 flex justify-center">
            <BrandLogo imgClassName="h-20 w-auto object-contain" />
          </div>

          <header className="flex flex-col gap-1 text-center">
            <h1 className="font-headline text-headline-lg-mobile text-light-on-surface text-balance">
              {t.heading}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              <span className="block">{t.sentTo}</span>
              <span
                dir="ltr"
                className="font-mono text-body-lg tabular-nums text-light-on-surface inline-block mt-1"
              >
                {displayPhone}
              </span>
            </p>
          </header>

          {banner === 'invalid' && <Alert variant="error">{t.invalidErr}</Alert>}
          {banner === 'resent' && (
            <Alert
              variant="success"
              icon={<MailCheck className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />}
            >
              {t.resentMsg}
            </Alert>
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="otp-0"
                className="font-label text-label-lg text-light-on-surface text-center"
              >
                {t.otpLabel}
              </label>

              <div dir="ltr" className="grid grid-cols-6 gap-2">
                {digits.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    ref={(el) => {
                      inputsRef.current[idx] = el
                    }}
                    type="text"
                    size={1}
                    inputMode="numeric"
                    maxLength={1}
                    autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                    aria-label={t.digitLabel(idx)}
                    value={digit}
                    onChange={(e) => handleChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    onPaste={handlePaste}
                    className={`min-w-0 w-full h-12 px-0 text-center rounded-md bg-light-surface-container-lowest text-light-on-surface font-mono text-mono-lg tabular-nums focus:outline-none focus:ring-2 transition-colors duration-state-change ${
                      banner === 'invalid'
                        ? 'border-2 border-light-error focus:border-light-error focus:ring-light-error/20'
                        : digit
                          ? 'border border-light-primary focus:border-light-primary focus:ring-light-primary/20'
                          : 'border border-light-outline-variant focus:border-light-primary focus:ring-light-primary/20'
                    }`}
                  />
                ))}
              </div>

              <span className="font-body text-body-sm text-light-on-surface-variant text-center">
                {t.expiryHint}
              </span>
            </div>

            <Button
              type="submit"
              disabled={verifying}
              className={`w-full ${verifying ? 'bg-light-primary-dark cursor-wait' : ''}`}
            >
              {verifying && (
                <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
              )}
              <span>{verifying ? t.ctaLoading : t.cta}</span>
            </Button>
          </form>

          <div className="flex flex-col items-center gap-2 pt-3 border-t border-light-outline-variant/60">
            <div className="flex items-center gap-1 flex-wrap justify-center">
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {t.didNotReceive}
              </span>
              <button
                type="button"
                disabled={secondsLeft > 0}
                onClick={handleResend}
                className={
                  secondsLeft > 0
                    ? 'font-label text-label-md text-light-on-surface-variant cursor-not-allowed'
                    : 'font-label text-label-md text-light-primary hover:underline cursor-pointer'
                }
              >
                {secondsLeft > 0 ? (
                  <>
                    <span>{t.resendIn}</span>{' '}
                    <span
                      dir="ltr"
                      className="font-mono tabular-nums inline-block mx-1"
                    >
                      {formattedCountdown}
                    </span>
                  </>
                ) : (
                  t.resendNow
                )}
              </button>
            </div>

            <ButtonLink
              to="/details"
              variant="tertiary"
              size="compact"
              className="min-h-0 py-1"
            >
              {t.changePhone}
            </ButtonLink>
          </div>
        </Card>
      </main>

      <footer className="text-center">
        <span className="font-body text-body-sm text-light-on-surface-variant">
          {CLUB_CONFIG.locationFooter}
        </span>
      </footer>
    </div>
  )
}
