import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { BrandLogo } from '../components/BrandLogo'
import { UtilityBar } from '../components/UtilityBar'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { InputField } from '../components/ui/InputField'
import { CLUB_CONFIG } from '../config/clubConfig'
import { useCustomerFlow } from '../context/customerFlow'
import { useLanguage } from '../context/language'
import {
  isValidEgyptianMobile,
  isValidOptionalEmail,
  normalizePhoneDigits,
  sendOtpCode,
} from '../services/authService'

const copy = {
  ar: {
    pageTitle: 'TopPadel — استكمال البيانات السريع',
    backHome: 'الرجوع للرئيسية',
    heading: 'ابدأ حجزك في ثواني',
    subtitle: 'أدخل بياناتك عشان نقدر نأكد حجزك ونتابع معاك تفاصيل الحجز.',
    nameLabel: 'الاسم بالكامل',
    namePlaceholder: 'مثال: أحمد محمد',
    phoneLabel: 'رقم الموبايل',
    phonePlaceholder: 'مثال: 01015678901',
    emailLabel: 'البريد الإلكتروني',
    optionalTag: 'اختياري',
    cta: 'إرسال كود التحقق والمتابعة',
    ctaSaving: 'جاري إرسال الكود...',
    nameErr: 'من فضلك اكتب اسمك بالكامل عشان نكمل الحجز.',
    phoneErr: 'من فضلك أدخل رقم موبايل مصري صحيح مكوّن من 11 رقم ويبدأ بـ 010 أو 011 أو 012 أو 015.',
    emailErr: 'صيغة البريد الإلكتروني غير صحيحة.',
  },
  en: {
    pageTitle: 'TopPadel — Customer Details',
    backHome: 'Back to Home',
    heading: 'Start your booking in seconds',
    subtitle: 'Enter your details so we can confirm your booking and follow up with you.',
    nameLabel: 'Full Name',
    namePlaceholder: 'e.g. Ahmed Mohamed',
    phoneLabel: 'Mobile Number',
    phonePlaceholder: 'e.g. 01015678901',
    emailLabel: 'Email Address',
    optionalTag: 'Optional',
    cta: 'Send Verification Code & Continue',
    ctaSaving: 'Sending code...',
    nameErr: 'Please enter your full name to continue.',
    phoneErr: 'Please enter a valid 11-digit Egyptian mobile number starting with 010, 011, 012, or 015.',
    emailErr: 'Please enter a valid email address.',
  },
}

interface FieldErrors {
  name?: string
  phone?: string
  email?: string
}

/**
 * C2 — Quick customer registration before SMS OTP verification.
 * Validates Egyptian mobile numbers (11 digits starting with 010/011/012/015).
 */
export function CustomerDetailsPage() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const navigate = useNavigate()
  const { customer, setPendingCustomer } = useCustomerFlow()

  const [fullName, setFullName] = useState(customer?.fullName ?? '')
  const [phone, setPhone] = useState(customer?.phone ?? '')
  const [email, setEmail] = useState(customer?.email ?? '')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    document.title = t.pageTitle
  }, [t.pageTitle])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors: FieldErrors = {}
    const cleanPhone = normalizePhoneDigits(phone)

    if (!fullName.trim()) {
      nextErrors.name = t.nameErr
    }
    if (!isValidEgyptianMobile(cleanPhone)) {
      nextErrors.phone = t.phoneErr
    }
    if (!isValidOptionalEmail(email)) {
      nextErrors.email = t.emailErr
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    const profile = {
      fullName: fullName.trim(),
      phone: cleanPhone,
      email: email.trim() || undefined,
    }

    const result = await sendOtpCode(profile)
    setSubmitting(false)

    if (!result.success) {
      setErrors({ phone: t.phoneErr })
      return
    }

    setPendingCustomer(profile)
    navigate('/verify-otp')
  }

  return (
    <div className="min-h-screen w-full flex flex-col justify-between px-4 py-6 max-w-md mx-auto">
      <UtilityBar backTo="/home" backLabel={t.backHome} />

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
              {t.subtitle}
            </p>
          </header>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <InputField
              id="nameInput"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              label={t.nameLabel}
              placeholder={t.namePlaceholder}
              value={fullName}
              error={errors.name}
              onChange={(e) => {
                setFullName(e.target.value)
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
              }}
            />

            <InputField
              id="phoneInput"
              name="phone"
              type="tel"
              required
              mono
              dir="ltr"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={11}
              label={t.phoneLabel}
              placeholder={t.phonePlaceholder}
              value={phone}
              error={errors.phone}
              onChange={(e) => {
                setPhone(normalizePhoneDigits(e.target.value))
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }))
              }}
            />

            <InputField
              id="emailInput"
              name="email"
              type="email"
              dir="ltr"
              inputMode="email"
              autoComplete="email"
              label={t.emailLabel}
              optionalTag={t.optionalTag}
              placeholder="name@example.com"
              value={email}
              error={errors.email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
              }}
            />

            <Button
              type="submit"
              disabled={submitting}
              className={`w-full ${submitting ? 'bg-light-primary-dark cursor-wait' : ''}`}
            >
              {submitting && (
                <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
              )}
              <span>{submitting ? t.ctaSaving : t.cta}</span>
            </Button>
          </form>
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
