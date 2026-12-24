import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Copy, Landmark, Smartphone, Upload } from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { HoldCountdownBanner } from '../components/HoldCountdownBanner'
import { Alert } from '../components/ui/Alert'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { InputField } from '../components/ui/InputField'
import { CLUB_CONFIG } from '../config/clubConfig'
import { useCustomerFlow } from '../context/customerFlow'
import { useLanguage } from '../context/language'
import {
  calculateBookingPricing,
  formatEgp,
  formatTimeRange,
} from '../services/pricing'

const copy = {
  ar: {
    pageTitle: 'TopPadel — الدفع',
    back: 'رجوع',
    amountDueLabel: 'مبلغ العربون المطلوب تحويله',
    heading: 'اختار طريقة الدفع',
    subtitle: 'حوّل مبلغ العربون وبعدها ارفع صورة التحويل للتأكيد.',
    vfCash: 'فودافون كاش',
    accountNameLabel: 'اسم الحساب',
    instapayIdLabel: 'رقم الموبايل المسجل على InstaPay',
    walletNameLabel: 'اسم المحفظة',
    vfNumberLabel: 'رقم المحفظة',
    copy: 'نسخ',
    copiedMsg: 'تم النسخ بنجاح!',
    instructionsTitle: 'خطوات التحويل:',
    instapaySteps: (amount: string) =>
      `1. انسخ رقم الموبايل وافتح InstaPay وحوّل مبلغ ${amount}. 2. احتفظ بصورة الإيصال أو رقم المرجع. 3. ارفع الصورة في الخطوة التالية.`,
    vfSteps: (amount: string) =>
      `1. انسخ رقم فودافون كاش وحوّل مبلغ ${amount}. 2. خد لقطة شاشة (Screenshot) لرسالة التأكيد. 3. ارفعها في الخطوة التالية.`,
    refLabel: 'رقم المرجع / العملية (لو متاح)',
    ctaUpload: 'تم التحويل — ارفع إثبات الدفع',
    remainingNote: (remaining: string) =>
      `المتبقي يُدفع في النادي عند الحضور: ${remaining}`,
  },
  en: {
    pageTitle: 'TopPadel — Payment',
    back: 'Back',
    amountDueLabel: 'Deposit amount due now',
    heading: 'Choose Payment Method',
    subtitle: 'Transfer the deposit amount, then upload your payment proof.',
    vfCash: 'Vodafone Cash',
    accountNameLabel: 'Account name',
    instapayIdLabel: 'InstaPay registered mobile',
    walletNameLabel: 'Wallet name',
    vfNumberLabel: 'Wallet number',
    copy: 'Copy',
    copiedMsg: 'Copied to clipboard!',
    instructionsTitle: 'Payment instructions:',
    instapaySteps: (amount: string) =>
      `1. Copy the mobile number, open InstaPay, and transfer ${amount}. 2. Save the receipt screenshot or reference. 3. Upload it on the next step.`,
    vfSteps: (amount: string) =>
      `1. Copy the Vodafone Cash number and transfer ${amount}. 2. Take a screenshot of the confirmation SMS. 3. Upload it on the next step.`,
    refLabel: 'Transaction reference (if applicable)',
    ctaUpload: 'I Have Paid — Upload Proof',
    remainingNote: (remaining: string) =>
      `Remaining balance paid at venue: ${remaining}`,
  },
}

// C4 — Deposit transfer instructions (InstaPay / Vodafone Cash) with copyable account details.
export function PaymentPage() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const navigate = useNavigate()
  const {
    customer,
    draft,
    setPaymentMethod,
    setTransactionRef,
    startOrRefreshHold,
  } = useCustomerFlow()

  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)
  const [holdExpired, setHoldExpired] = useState(() =>
    Boolean(draft.holdExpiresAt && draft.holdExpiresAt <= Date.now()),
  )

  const selectedCourt =
    CLUB_CONFIG.courts.find((c) => c.id === draft.courtId) ??
    CLUB_CONFIG.courts[0]

  const pricing = useMemo(
    () => calculateBookingPricing(draft.startHour, draft.durationHours),
    [draft.startHour, draft.durationHours],
  )

  useEffect(() => {
    document.title = t.pageTitle
  }, [t.pageTitle])

  useEffect(() => {
    if (!customer?.verified) {
      navigate('/details', { replace: true })
      return
    }
    if (!draft.holdExpiresAt) {
      startOrRefreshHold()
    }
  }, [customer?.verified, draft.holdExpiresAt, navigate, startOrRefreshHold])

  const handleCopy = async (value: string) => {
    const cleanValue = value.trim()
    try {
      await navigator.clipboard.writeText(cleanValue)
      setCopyFailed(false)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
      setCopyFailed(true)
      window.setTimeout(() => setCopyFailed(false), 2500)
    }
  }

  const isInstapay = draft.paymentMethod === 'instapay'
  const depositFormatted = formatEgp(pricing.depositEgp)
  const remainingFormatted = formatEgp(pricing.remainingEgp)

  return (
    <div className="min-h-screen w-full flex flex-col bg-light-surface text-light-on-surface">
      <AppHeader
        maxWidthClass="max-w-3xl"
        backTo="/booking"
        backLabel={t.back}
        logoHeightClass="h-9"
      />

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        <HoldCountdownBanner
          expiresAt={draft.holdExpiresAt}
          variant="compact"
          onExpire={() => setHoldExpired(true)}
        />
        {holdExpired && (
          <Alert variant="error">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>
                {lang === 'ar'
                  ? 'انتهت مهلة الحجز المؤقت. من فضلك ارجع لاختيار معاد جديد.'
                  : 'Your temporary hold expired. Please return to select a slot again.'}
              </span>
              <button
                type="button"
                onClick={() => navigate('/booking')}
                className="font-label text-label-md underline cursor-pointer shrink-0"
              >
                {lang === 'ar' ? 'الرجوع للحجز' : 'Back to Booking'}
              </button>
            </div>
          </Alert>
        )}

        {/* Amount Due Banner */}
        <Card className="shadow-none flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">
              {t.amountDueLabel} ({pricing.depositPercent}%)
            </span>
            <span
              dir="ltr"
              className="font-mono text-headline-md tabular-nums font-bold text-light-primary text-start"
            >
              {depositFormatted}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {t.remainingNote(remainingFormatted)}
            </span>
          </div>
          <div className="flex flex-col gap-1 text-end">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {selectedCourt.shortName} • {draft.date}
            </span>
            <span
              dir="ltr"
              className="font-mono text-mono-md tabular-nums text-light-on-surface"
            >
              {formatTimeRange(draft.startHour, draft.durationHours)}
            </span>
          </div>
        </Card>

        {/* Payment Method Selection */}
        <Card className="shadow-none flex flex-col gap-4">
          <header className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
              {t.heading}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {t.subtitle}
            </p>
          </header>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              aria-pressed={isInstapay}
              onClick={() => setPaymentMethod('instapay')}
              className={`p-4 rounded-md flex items-center justify-center gap-2 font-headline text-title-md text-light-on-surface cursor-pointer transition-colors duration-state-change ${
                isInstapay
                  ? 'border-2 border-light-primary bg-light-primary-container/30'
                  : 'border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
              }`}
            >
              <Landmark
                className="w-5 h-5 text-light-primary shrink-0"
                aria-hidden="true"
              />
              <span>InstaPay</span>
            </button>

            <button
              type="button"
              aria-pressed={!isInstapay}
              onClick={() => setPaymentMethod('vodafone_cash')}
              className={`p-4 rounded-md flex items-center justify-center gap-2 font-headline text-title-md text-light-on-surface cursor-pointer transition-colors duration-state-change ${
                !isInstapay
                  ? 'border-2 border-light-primary bg-light-primary-container/30'
                  : 'border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
              }`}
            >
              <Smartphone
                className="w-5 h-5 text-light-error shrink-0"
                aria-hidden="true"
              />
              <span>{t.vfCash}</span>
            </button>
          </div>

          {/* Method Details Panel */}
          {isInstapay ? (
            <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {t.accountNameLabel}
                </span>
                <span className="font-headline text-title-md text-light-on-surface">
                  {CLUB_CONFIG.paymentAccounts.instapay.accountName}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 p-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {t.instapayIdLabel}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono text-title-md tabular-nums text-light-on-surface text-start"
                  >
                    {CLUB_CONFIG.paymentAccounts.instapay.accountValue}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(CLUB_CONFIG.paymentAccounts.instapay.accountValue)
                  }
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md cursor-pointer hover:opacity-90 transition-opacity shrink-0"
                >
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.copy}</span>
                </button>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  {t.instructionsTitle}
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  {t.instapaySteps(depositFormatted)}
                </p>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {t.walletNameLabel}
                </span>
                <span className="font-headline text-title-md text-light-on-surface">
                  {CLUB_CONFIG.paymentAccounts.vodafoneCash.walletName}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 p-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {t.vfNumberLabel}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono text-title-md tabular-nums text-light-on-surface text-start"
                  >
                    {CLUB_CONFIG.paymentAccounts.vodafoneCash.walletNumber}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      CLUB_CONFIG.paymentAccounts.vodafoneCash.walletNumber,
                    )
                  }
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md cursor-pointer hover:opacity-90 transition-opacity shrink-0"
                >
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.copy}</span>
                </button>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  {t.instructionsTitle}
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  {t.vfSteps(depositFormatted)}
                </p>
              </div>
            </div>
          )}

          {copied && <Alert variant="success">{t.copiedMsg}</Alert>}
          {copyFailed && (
            <Alert variant="warning">
              {lang === 'ar'
                ? 'تعذر النسخ التلقائي — من فضلك انسخ الرقم يدوياً.'
                : 'Auto-copy unavailable — please copy the number manually.'}
            </Alert>
          )}

          <InputField
            id="paymentRefInput"
            name="transactionRef"
            type="text"
            mono
            dir="ltr"
            label={t.refLabel}
            placeholder="e.g. IPN-948271"
            value={draft.transactionRef}
            onChange={(e) => setTransactionRef(e.target.value)}
          />

          <Button
            type="button"
            disabled={holdExpired}
            onClick={() => navigate('/upload-proof')}
            className="w-full"
          >
            <Upload className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.ctaUpload}</span>
          </Button>
        </Card>
      </main>
    </div>
  )
}
