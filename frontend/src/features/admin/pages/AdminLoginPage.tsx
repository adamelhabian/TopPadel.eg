import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  Mail,
  ShieldCheck,
  UserCog,
} from 'lucide-react'
import { BrandLogo } from '../../../components/BrandLogo'
import { LanguageToggle } from '../../../components/LanguageToggle'
import { useLanguage } from '../../../context/language'

export function AdminLoginPage() {
  const { lang } = useLanguage()
  const navigate = useNavigate()
  const isAr = lang === 'ar'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [alert, setAlert] = useState<{ type: 'error' | 'info'; message: string } | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) {
      setAlert({
        type: 'error',
        message: isAr
          ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'
          : 'Invalid email/username or password.',
      })
      return
    }
    setAlert(null)
    setLoading(true)
    window.setTimeout(() => {
      setLoading(false)
      navigate('/owner/mfa')
    }, 500)
  }

  const handleForgotPassword = () => {
    setAlert({
      type: 'info',
      message: isAr
        ? 'لإعادة تعيين كلمة المرور، هنبعت رابط تحقق آمن لبريد المالك المسجل.'
        : 'To reset your password, a verified reset link will be sent to the registered owner email.',
    })
  }

  return (
    <div className="min-h-screen w-full flex flex-col justify-between px-4 sm:px-6 py-6 bg-light-surface text-light-on-surface font-body antialiased overflow-x-hidden">
      {/* Top Admin Utility Bar (No Customer Booking Navigation) */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container border border-light-outline-variant text-light-on-surface">
          <UserCog className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
          <span className="font-label text-label-md">
            {isAr ? 'بوابة إدارة النادي' : 'Club Management Portal'}
          </span>
        </div>

        <LanguageToggle />
      </header>

      {/* Centered Desktop Admin Auth Card */}
      <main className="w-full max-w-md mx-auto my-8 flex flex-col gap-4">
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <div className="bg-light-surface-container-lowest py-3 px-4 flex justify-center">
            <BrandLogo imgClassName="h-24 w-auto object-contain" />
          </div>

          <header className="flex flex-col gap-1 text-center">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              {isAr ? 'تسجيل دخول الإدارة' : 'Admin Sign In'}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {isAr
                ? 'الدخول مخصص لمالك ومديري نادي TopPadel'
                : 'Restricted to TopPadel club owners and managers'}
            </p>
          </header>

          {alert && (
            <div
              role="alert"
              className={`flex items-start gap-2 p-3 rounded-md border ${
                alert.type === 'error'
                  ? 'bg-light-error-container border-light-error/20 text-light-on-error-container'
                  : 'bg-light-primary-container/60 border-light-primary/20 text-light-on-primary-container'
              }`}
            >
              {alert.type === 'error' ? (
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <Mail className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <span className="font-body text-body-sm">{alert.message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <label className="flex flex-col gap-2 w-full">
              <span className="font-label text-label-lg text-light-on-surface">
                {isAr ? 'البريد الإلكتروني أو اسم المستخدم' : 'Email or username'}
              </span>
              <input
                type="text"
                autoComplete="username"
                dir="ltr"
                placeholder="owner@toppadel.eg"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full min-h-12 px-4 py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant/50 font-body text-body-lg focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 transition-colors"
              />
            </label>

            <div className="flex flex-col gap-2 w-full">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="passwordInput" className="font-label text-label-lg text-light-on-surface">
                  {isAr ? 'كلمة المرور' : 'Password'}
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
                >
                  {isAr ? 'نسيت كلمة المرور؟' : 'Forgot password?'}
                </button>
              </div>

              <div className="relative flex items-center">
                <input
                  id="passwordInput"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full min-h-12 ps-4 pe-12 py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant/50 font-body text-body-lg focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 transition-colors"
                />
                <button
                  type="button"
                  aria-label={
                    showPassword
                      ? isAr ? 'إخفاء كلمة المرور' : 'Hide password'
                      : isAr ? 'إظهار كلمة المرور' : 'Show password'
                  }
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute end-2 inline-flex items-center justify-center w-10 h-10 rounded-md text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Eye className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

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
                  ? isAr ? 'جاري تسجيل الدخول...' : 'Signing in...'
                  : isAr ? 'تسجيل الدخول' : 'Sign In'}
              </span>
            </button>
          </form>

          <div className="flex items-center justify-center gap-1.5 pt-3 border-t border-light-outline-variant/60 text-light-on-surface-variant">
            <ShieldCheck className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            <span className="font-body text-body-sm">
              {isAr
                ? 'محمي بالتحقق بخطوتين (TOTP)'
                : 'Protected by two-factor authentication (TOTP)'}
            </span>
          </div>
        </article>
      </main>

      <footer className="text-center">
        <span className="font-body text-body-sm text-light-on-surface-variant">
          TopPadel Owner Console • Secure Access
        </span>
      </footer>
    </div>
  )
}
