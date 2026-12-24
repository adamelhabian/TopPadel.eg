import { useEffect, useMemo, useState, type ChangeEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Camera,
  Hourglass,
  Image as ImageIcon,
  MailCheck,
  ReceiptText,
} from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { HoldCountdownBanner } from '../components/HoldCountdownBanner'
import { Alert } from '../components/ui/Alert'
import { Button, ButtonLink } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { InputField } from '../components/ui/InputField'
import { CLUB_CONFIG } from '../config/clubConfig'
import { useCustomerFlow } from '../context/customerFlow'
import { useLanguage } from '../context/language'
import { submitPaymentProofMock } from '../services/bookingService'
import { calculateBookingPricing, formatEgp } from '../services/pricing'

const MAX_FILE_BYTES = 10 * 1024 * 1024 // 10 MB
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp']

const copy = {
  ar: {
    pageTitle: 'TopPadel — رفع إثبات الدفع',
    back: 'رجوع',
    heading: 'رفع إثبات الدفع',
    subtitle: 'ارفع صورة إيصال التحويل لمراجعة العربون وتأكيد حجزك.',
    expectedLabel: 'قيمة العربون المطلوبة',
    dropTitle: 'اختار صورة الإيصال أو صوّرها بالكاميرا',
    dropHint: 'PNG, JPG حتى 10 ميجا',
    pickFile: 'اختار من المعرض / الكاميرا',
    previewLabel: 'معاينة الإيصال',
    replace: 'تغيير الصورة',
    remove: 'حذف',
    refLabel: 'رقم المرجع (اختياري)',
    ctaSubmit: 'إرسال إثبات الدفع للمراجعة',
    ctaSubmitting: 'جاري رفع الإيصال...',
    goToTracking: 'متابعة حالة الحجز',
    missingFileErr: 'من فضلك ارفع صورة إيصال التحويل أولاً قبل الإرسال.',
    fileTypeErr: 'صيغة الملف غير مدعومة. من فضلك اختر صورة PNG أو JPG.',
    fileSizeErr: 'حجم الملف أكبر من 10 ميجا. من فضلك اختر صورة أصغر.',
    uploadingTitle: 'جاري رفع الإيصال...',
    uploadingBody: 'استنى لحظة لحد ما الصورة تترفع وتتسجل للمراجعة.',
    submittedTitle: 'تم إرسال الإثبات — في انتظار المراجعة',
    submittedBody:
      'الإدارة هتراجع الإيصال وتأكد حجزك قريب. مش هيتم تأكيد الحجز قبل المراجعة (بيئة عرض: محاكاة إرسال).',
  },
  en: {
    pageTitle: 'TopPadel — Upload Payment Proof',
    back: 'Back',
    heading: 'Upload Payment Proof',
    subtitle: 'Upload a screenshot or photo of your transfer receipt for review.',
    expectedLabel: 'Expected deposit amount',
    dropTitle: 'Choose receipt image or take a photo',
    dropHint: 'PNG, JPG up to 10 MB',
    pickFile: 'Choose from Gallery / Camera',
    previewLabel: 'Receipt preview',
    replace: 'Replace image',
    remove: 'Remove',
    refLabel: 'Transaction reference (optional)',
    ctaSubmit: 'Submit Proof for Review',
    ctaSubmitting: 'Uploading receipt...',
    goToTracking: 'Track Booking Status',
    missingFileErr: 'Please upload your transfer receipt image before submitting.',
    fileTypeErr: 'Unsupported file format. Please choose a PNG or JPG image.',
    fileSizeErr: 'File is larger than 10 MB. Please choose a smaller image.',
    uploadingTitle: 'Uploading receipt...',
    uploadingBody: 'Please wait while your image is submitted for review.',
    submittedTitle: 'Proof submitted — awaiting verification',
    submittedBody:
      'Our team will review your receipt shortly. Your booking is not confirmed until approved. (Mock submission pending backend)',
  },
}

// C5 — Payment receipt upload; moves booking to manual review without auto-approving.
export function UploadProofPage() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const navigate = useNavigate()
  const {
    customer,
    draft,
    setTransactionRef,
    setReceipt,
    addSubmittedBooking,
  } = useCustomerFlow()

  const [uploadError, setUploadError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submittedBookingId, setSubmittedBookingId] = useState<string | null>(
    null,
  )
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
    if (!customer?.verified && !submittedBookingId) {
      navigate('/details', { replace: true })
    }
  }, [customer?.verified, navigate, submittedBookingId])

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    if (!ALLOWED_TYPES.includes(file.type)) {
      setUploadError(t.fileTypeErr)
      return
    }
    if (file.size > MAX_FILE_BYTES) {
      setUploadError(t.fileSizeErr)
      return
    }

    setUploadError(null)
    const previewUrl = URL.createObjectURL(file)
    setReceipt(file.name, previewUrl)
  }

  const handleRemoveFile = () => {
    if (draft.receiptPreviewUrl) {
      URL.revokeObjectURL(draft.receiptPreviewUrl)
    }
    setReceipt(null, null)
    setUploadError(null)
  }

  const handleSubmit = async () => {
    if (draft.holdExpiresAt && draft.holdExpiresAt <= Date.now()) {
      setHoldExpired(true)
      setUploadError(
        lang === 'ar'
          ? 'انتهت مهلة الحجز المؤقت قبل رفع الإيصال. من فضلك ارجع لاختيار معاد جديد.'
          : 'The temporary hold expired before proof submission. Please return and pick a new slot.',
      )
      return
    }
    if (!draft.receiptFileName) {
      setUploadError(t.missingFileErr)
      return
    }

    setUploadError(null)
    setSubmitting(true)

    try {
      const { booking, payment } = await submitPaymentProofMock({
        date: draft.date,
        courtId: selectedCourt.id,
        courtName: selectedCourt.shortName,
        startHour: draft.startHour,
        durationHours: draft.durationHours,
        paymentMethod: draft.paymentMethod,
        transactionRef: draft.transactionRef,
        receiptFileName: draft.receiptFileName,
      })

      addSubmittedBooking(booking, payment)
      setSubmittedBookingId(booking.id)
    } finally {
      setSubmitting(false)
    }
  }

  const isSubmitted = Boolean(submittedBookingId)

  return (
    <div className="min-h-screen w-full flex flex-col bg-light-surface text-light-on-surface">
      <AppHeader
        maxWidthClass="max-w-2xl"
        backTo="/payment"
        backLabel={t.back}
        logoHeightClass="h-9"
      />

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-4">
        {!isSubmitted && (
          <>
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
                      ? 'انتهت مهلة الحجز المؤقت قبل إرسال الإيصال. من فضلك ارجع لاختيار معاد جديد.'
                      : 'Hold expired before submitting proof. Please pick a new slot.'}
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
          </>
        )}

        <Card className="flex flex-col gap-4">
          <header className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
              {t.heading}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {t.subtitle}
            </p>
          </header>

          {/* Expected Deposit Summary */}
          <div className="flex items-center justify-between gap-2 p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant">
            <span className="font-label text-label-md text-light-on-surface-variant">
              {t.expectedLabel}
            </span>
            <span
              dir="ltr"
              className="font-mono text-title-md tabular-nums font-bold text-light-primary"
            >
              {formatEgp(pricing.depositEgp)}
            </span>
          </div>

          {uploadError && <Alert variant="error">{uploadError}</Alert>}

          {submitting && (
            <Alert
              variant="info"
              icon={
                <Hourglass
                  className="w-5 h-5 shrink-0 mt-0.5 animate-pulse"
                  aria-hidden="true"
                />
              }
            >
              <div className="flex flex-col gap-1">
                <span className="font-headline text-title-md">
                  {t.uploadingTitle}
                </span>
                <span>{t.uploadingBody}</span>
              </div>
            </Alert>
          )}

          {isSubmitted && (
            <Alert
              variant="success"
              icon={
                <MailCheck
                  className="w-5 h-5 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              }
            >
              <div className="flex flex-col gap-1">
                <span className="font-headline text-title-md">
                  {t.submittedTitle}
                </span>
                <span>{t.submittedBody}</span>
              </div>
            </Alert>
          )}

          {/* Upload Dropzone */}
          {!draft.receiptFileName && !isSubmitted && (
            <div className="border-2 border-dashed border-light-outline-variant rounded-lg p-6 bg-light-surface-container-low flex flex-col items-center gap-3 text-center">
              <div className="w-12 h-12 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center">
                <Camera className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-title-md text-light-on-surface">
                  {t.dropTitle}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {t.dropHint}
                </span>
              </div>
              <label className="inline-flex items-center justify-center gap-2 min-h-10 px-4 py-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary text-light-on-surface font-label text-label-md cursor-pointer transition-colors duration-state-change">
                <ImageIcon
                  className="w-4 h-4 text-light-primary shrink-0"
                  aria-hidden="true"
                />
                <span>{t.pickFile}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  capture="environment"
                  className="sr-only"
                  onChange={handleFileChange}
                />
              </label>
            </div>
          )}

          {/* Image Preview */}
          {draft.receiptFileName && !isSubmitted && (
            <div className="border border-light-outline-variant rounded-lg p-3 bg-light-surface-container-low flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md text-light-on-surface">
                  {t.previewLabel}
                </span>
                <div className="flex items-center gap-2">
                  <label className="font-label text-label-md text-light-primary hover:underline cursor-pointer">
                    <span>{t.replace}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      capture="environment"
                      className="sr-only"
                      onChange={handleFileChange}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={handleRemoveFile}
                    className="font-label text-label-md text-light-error hover:underline cursor-pointer"
                  >
                    {t.remove}
                  </button>
                </div>
              </div>

              <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-3 flex flex-col items-center justify-center gap-2 text-light-on-surface-variant overflow-hidden">
                {draft.receiptPreviewUrl ? (
                  <img
                    src={draft.receiptPreviewUrl}
                    alt={draft.receiptFileName}
                    className="max-h-64 w-auto object-contain rounded-sm"
                  />
                ) : (
                  <ReceiptText
                    className="w-10 h-10 text-light-primary"
                    aria-hidden="true"
                  />
                )}
                <span dir="ltr" className="font-mono text-mono-md break-all text-center">
                  {draft.receiptFileName}
                </span>
              </div>
            </div>
          )}

          {!isSubmitted && (
            <>
              <InputField
                id="proofRefInput"
                name="transactionRef"
                type="text"
                mono
                dir="ltr"
                label={t.refLabel}
                placeholder="IPN-948271"
                value={draft.transactionRef}
                onChange={(e) => setTransactionRef(e.target.value)}
              />

              <Button
                type="button"
                disabled={submitting || holdExpired}
                onClick={handleSubmit}
                className={`w-full ${submitting ? 'bg-light-primary-dark cursor-wait' : ''}`}
              >
                <span>{submitting ? t.ctaSubmitting : t.ctaSubmit}</span>
              </Button>
            </>
          )}

          {isSubmitted && (
            <div className="flex flex-col sm:flex-row gap-2">
              <Button
                type="button"
                onClick={() => navigate(`/tracking/${submittedBookingId}`)}
                className="w-full"
              >
                {t.goToTracking}
              </Button>
              <ButtonLink to="/account" variant="secondary" className="w-full">
                {lang === 'ar' ? 'الذهاب لحسابي' : 'Go to My Account'}
              </ButtonLink>
            </div>
          )}
        </Card>
      </main>
    </div>
  )
}
