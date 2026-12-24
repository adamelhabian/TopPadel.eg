import { useEffect, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  CheckCircle2,
  Clock,
  Hourglass,
  Info,
  MapPin,
  TimerOff,
  Trophy,
  UserX,
  XCircle,
} from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { Badge } from '../components/ui/Badge'
import { ButtonLink } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { CLUB_CONFIG } from '../config/clubConfig'
import { useCustomerFlow } from '../context/customerFlow'
import { useLanguage } from '../context/language'
import { formatEgp, formatTimeRange } from '../services/pricing'
import type { BookingStatus } from '../types/customer'

interface StatusMeta {
  bannerClass: string
  icon: ReactNode
  ar: { badge: string; heading: string; desc: string }
  en: { badge: string; heading: string; desc: string }
}

const STATUS_META: Record<BookingStatus, StatusMeta> = {
  pending: {
    bannerClass:
      'bg-light-warning-container border-light-warning/20 text-light-on-warning-container',
    icon: <Clock className="w-6 h-6 shrink-0" aria-hidden="true" />,
    ar: {
      badge: 'في انتظار الدفع',
      heading: 'كمل دفع العربون لتأكيد الحجز',
      desc: 'المعاد محجوز مؤقتاً. ادفع العربون وارفع الإيصال قبل انتهاء المهلة.',
    },
    en: {
      badge: 'Pending payment',
      heading: 'Complete deposit payment to confirm',
      desc: 'Slot is temporarily held. Pay the deposit and upload proof before the timer expires.',
    },
  },
  review: {
    bannerClass:
      'bg-light-primary-container/60 border-light-primary/20 text-light-on-primary-container',
    icon: <Hourglass className="w-6 h-6 shrink-0" aria-hidden="true" />,
    ar: {
      badge: 'الدفع تحت المراجعة',
      heading: 'تم إرسال الإثبات — في انتظار المراجعة',
      desc: 'الإدارة بتراجع صورة التحويل دلوقتي وهنبلغك أول ما يتأكد. الحجز غير مؤكد بعد.',
    },
    en: {
      badge: 'Payment under review',
      heading: 'Proof submitted — awaiting verification',
      desc: 'Our team is reviewing your transfer receipt. Your booking is not confirmed yet.',
    },
  },
  confirmed: {
    bannerClass:
      'bg-light-success-container border-light-success/20 text-light-on-success-container',
    icon: <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />,
    ar: {
      badge: 'مؤكد',
      heading: 'حجزك اتأكد بنجاح',
      desc: 'مستنيينك في النادي قبل معادك بـ 10 دقايق. الباقي يُدفع عند الوصول.',
    },
    en: {
      badge: 'Confirmed',
      heading: 'Your booking is confirmed',
      desc: 'We look forward to seeing you 10 minutes before your slot. Pay the remaining balance at the venue.',
    },
  },
  expired: {
    bannerClass:
      'bg-light-surface-container-high border-light-outline-variant text-light-on-surface',
    icon: <TimerOff className="w-6 h-6 shrink-0" aria-hidden="true" />,
    ar: {
      badge: 'منتهي الصلاحية',
      heading: 'انتهت مهلة الحجز المؤقت',
      desc: 'لم يتم إرسال إثبات الدفع في الوقت المحدد. تقدر تحجز معاد جديد.',
    },
    en: {
      badge: 'Expired',
      heading: 'Temporary hold expired',
      desc: 'Payment proof was not submitted in time. You can start a new booking anytime.',
    },
  },
  cancelled: {
    bannerClass:
      'bg-light-error-container border-light-error/20 text-light-on-error-container',
    icon: <XCircle className="w-6 h-6 shrink-0" aria-hidden="true" />,
    ar: {
      badge: 'ملغي',
      heading: 'تم إلغاء الحجز',
      desc: 'تم إلغاء هذا الحجز. تواصل مع النادي لو عندك أي استفسار.',
    },
    en: {
      badge: 'Cancelled',
      heading: 'Booking cancelled',
      desc: 'This booking has been cancelled. Contact the club if you have any questions.',
    },
  },
  completed: {
    bannerClass:
      'bg-light-surface-container border-light-outline-variant text-light-on-surface',
    icon: <Trophy className="w-6 h-6 shrink-0" aria-hidden="true" />,
    ar: {
      badge: 'مكتمل',
      heading: 'تمت المباراة بنجاح',
      desc: 'نتمنى تكون استمتعت باللعب في TopPadel!',
    },
    en: {
      badge: 'Completed',
      heading: 'Session completed',
      desc: 'We hope you enjoyed your match at TopPadel!',
    },
  },
  noshow: {
    bannerClass:
      'bg-light-error-container border-light-error/20 text-light-on-error-container',
    icon: <UserX className="w-6 h-6 shrink-0" aria-hidden="true" />,
    ar: {
      badge: 'عدم حضور',
      heading: 'لم يتم الحضور للمعاد',
      desc: 'تم تسجيل عدم حضور لهذا الحجز حسب سياسة النادي.',
    },
    en: {
      badge: 'No-show',
      heading: 'Marked as no-show',
      desc: 'This booking was marked as a no-show per club policy.',
    },
  },
}

const copy = {
  ar: {
    pageTitle: 'TopPadel — تأكيد ومتابعة الحجز',
    myAccount: 'حسابي',
    refTitle: 'رقم مرجع الحجز',
    dateLabel: 'التاريخ والوقت',
    durationLabel: 'المدة',
    durationVal: (h: number) => (h === 1 ? '1 ساعة' : h === 2 ? '2 ساعة' : '3 ساعات'),
    depositPaidLabel: 'العربون المدفوع',
    depositPendingLabel: 'العربون (قيد المراجعة)',
    depositDueLabel: 'العربون المطلوب',
    remainingLabel: 'المتبقي للدفع في النادي',
    locationTitle: 'عنوان النادي',
    instructionsTitle: 'تعليمات الحضور',
    instructionsVal: 'يرجى الحضور قبل المعاد بـ 10 دقائق وتقديم رقم المرجع عند الاستقبال.',
    emptyTitle: 'لا يوجد حجز محدد',
    emptyDesc: 'ابدأ بحجز ملعب جديد أو راجع حجوزاتك السابقة من حسابك.',
    bookNew: 'احجز ملعب جديد',
    viewAccount: 'عرض حسابي',
  },
  en: {
    pageTitle: 'TopPadel — Booking Tracking',
    myAccount: 'My Account',
    refTitle: 'Booking Reference',
    dateLabel: 'Date & Time',
    durationLabel: 'Duration',
    durationVal: (h: number) => (h === 1 ? '1 hour' : `${h} hours`),
    depositPaidLabel: 'Deposit paid',
    depositPendingLabel: 'Deposit (under review)',
    depositDueLabel: 'Deposit due',
    remainingLabel: 'Remaining balance at venue',
    locationTitle: 'Venue Location',
    instructionsTitle: 'Booking Instructions',
    instructionsVal: 'Please arrive 10 minutes early and show your booking reference at reception.',
    emptyTitle: 'No booking found',
    emptyDesc: 'Start a new booking or check your booking history in your account.',
    bookNew: 'Book a Court',
    viewAccount: 'Go to My Account',
  },
}

// C6 — Booking confirmation and live status tracking across all 7 lifecycle states.
export function BookingTrackingPage() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const { bookingId } = useParams<{ bookingId?: string }>()
  const { bookings, activeBookingId } = useCustomerFlow()

  const booking =
    bookings.find((b) => b.id === bookingId) ??
    bookings.find((b) => b.id === activeBookingId) ??
    bookings[0] ??
    null

  useEffect(() => {
    document.title = t.pageTitle
  }, [t.pageTitle])

  return (
    <div className="min-h-screen w-full flex flex-col bg-light-surface text-light-on-surface">
      <AppHeader
        maxWidthClass="max-w-2xl"
        logoHeightClass="h-9"
        rightSlot={
          <Link
            to="/account"
            className="px-3 py-2 rounded-md text-light-primary hover:underline font-label text-label-md"
          >
            {t.myAccount}
          </Link>
        }
      />

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-4">
        {!booking ? (
          <Card className="flex flex-col items-center text-center gap-3">
            <h1 className="font-headline text-title-lg text-light-on-surface">
              {t.emptyTitle}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {t.emptyDesc}
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <ButtonLink to="/booking" variant="primary">
                {t.bookNew}
              </ButtonLink>
              <ButtonLink to="/account" variant="secondary">
                {t.viewAccount}
              </ButtonLink>
            </div>
          </Card>
        ) : (
          <>
            {/* Status Banner */}
            {(() => {
              const meta = STATUS_META[booking.status]
              const copyStatus = meta[lang]
              return (
                <section
                  className={`rounded-lg p-6 border flex items-start gap-3 ${meta.bannerClass}`}
                >
                  {meta.icon}
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-md">
                      {copyStatus.badge}
                    </span>
                    <h1 className="font-headline text-headline-lg-mobile">
                      {copyStatus.heading}
                    </h1>
                    <p className="font-body text-body-md">{copyStatus.desc}</p>
                  </div>
                </section>
              )
            })()}

            {/* Booking Details Card */}
            <Card className="flex flex-col gap-4">
              <header className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {t.refTitle}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono text-title-lg tabular-nums font-bold text-light-on-surface text-start"
                  >
                    {booking.reference}
                  </span>
                </div>
                <Badge variant="primary">{booking.courtName}</Badge>
              </header>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-body-md font-body">
                <div className="flex flex-col gap-1 p-3 rounded-md bg-light-surface-container-low">
                  <dt className="text-label-sm font-label text-light-on-surface-variant">
                    {t.dateLabel}
                  </dt>
                  <dd
                    dir="ltr"
                    className="font-mono text-mono-md tabular-nums font-semibold text-light-on-surface text-start"
                  >
                    {booking.date} •{' '}
                    {formatTimeRange(booking.startHour, booking.durationHours)}
                  </dd>
                </div>

                <div className="flex flex-col gap-1 p-3 rounded-md bg-light-surface-container-low">
                  <dt className="text-label-sm font-label text-light-on-surface-variant">
                    {t.durationLabel}
                  </dt>
                  <dd className="font-label text-label-lg text-light-on-surface">
                    {t.durationVal(booking.durationHours)}
                  </dd>
                </div>

                <div className="flex flex-col gap-1 p-3 rounded-md bg-light-surface-container-low">
                  <dt className="text-label-sm font-label text-light-on-surface-variant">
                    {booking.status === 'review'
                      ? t.depositPendingLabel
                      : booking.status === 'pending' ||
                          booking.status === 'expired'
                        ? t.depositDueLabel
                        : t.depositPaidLabel}
                  </dt>
                  <dd
                    dir="ltr"
                    className={`font-mono text-title-md tabular-nums font-bold text-start ${
                      booking.status === 'confirmed' ||
                      booking.status === 'completed'
                        ? 'text-light-success'
                        : 'text-light-primary'
                    }`}
                  >
                    {formatEgp(booking.pricing.depositEgp)}
                  </dd>
                </div>

                <div className="flex flex-col gap-1 p-3 rounded-md bg-light-surface-container-low">
                  <dt className="text-label-sm font-label text-light-on-surface-variant">
                    {t.remainingLabel}
                  </dt>
                  <dd
                    dir="ltr"
                    className="font-mono text-title-md tabular-nums font-bold text-light-on-surface text-start"
                  >
                    {formatEgp(booking.pricing.remainingEgp)}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col gap-2 pt-3 border-t border-light-outline-variant">
                <div className="flex items-start gap-2">
                  <MapPin
                    className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface">
                      {t.locationTitle}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {lang === 'ar'
                        ? CLUB_CONFIG.venueAddressAr
                        : CLUB_CONFIG.venueAddressEn}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Info
                    className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface">
                      {t.instructionsTitle}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {t.instructionsVal}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                {booking.status === 'pending' && (
                  <ButtonLink to="/payment" variant="primary" className="w-full">
                    {lang === 'ar' ? 'استكمال الدفع' : 'Complete Payment'}
                  </ButtonLink>
                )}
                <ButtonLink to="/account" variant="secondary" className="w-full">
                  {t.viewAccount}
                </ButtonLink>
                <ButtonLink to="/booking" variant="primary" className="w-full">
                  {t.bookNew}
                </ButtonLink>
              </div>
            </Card>
          </>
        )}
      </main>
    </div>
  )
}
