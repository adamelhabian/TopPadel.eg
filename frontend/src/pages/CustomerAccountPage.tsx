import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BadgeCheck } from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { Badge } from '../components/ui/Badge'
import { ButtonLink } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { useCustomerFlow } from '../context/customerFlow'
import { useLanguage } from '../context/language'
import { maskLocalPhone } from '../services/authService'
import { formatEgp, formatTimeRange } from '../services/pricing'
import type { BookingStatus, PaymentRecordStatus } from '../types/customer'

type AccountTab = 'upcoming' | 'history' | 'payments' | 'settings'

const copy = {
  ar: {
    pageTitle: 'TopPadel — حساب العميل',
    headerTitle: 'حسابي',
    bookNew: 'احجز ملعب',
    guestName: 'ضيف TopPadel',
    verifiedPhone: 'رقم مؤكد',
    notVerified: 'غير مؤكد',
    tabsAria: 'أقسام الحساب',
    tabUpcoming: 'الحجوزات القادمة',
    tabHistory: 'سجل الحجوزات',
    tabPayments: 'سجل المدفوعات',
    tabSettings: 'الأمان والحساب',
    balanceHint: (amount: string) => `المتبقي عند الحضور: ${amount}`,
    viewDetails: 'عرض التفاصيل',
    emptyUpcoming: 'لا توجد حجوزات قادمة حالياً.',
    emptyHistory: 'لا توجد حجوزات سابقة بعد.',
    emptyPayments: 'لا توجد مدفوعات مسجلة بعد.',
    secTitle: 'إعدادات الحساب والأمان',
    sessionLabel: 'الجلسة النشطة',
    sessionDesc:
      'الجهاز ده مسجل دخول بأمان بدون الحاجة لتأكيد SMS في كل زيارة.',
    guestSessionDesc: 'أكمل بياناتك للتحقق من رقم الموبايل وحجز ملعب.',
    signOut: 'تسجيل الخروج',
    verifyNow: 'إدخال البيانات والتحقق',
    bookingStatus: {
      pending: 'في انتظار الدفع',
      review: 'تحت المراجعة',
      confirmed: 'مؤكد',
      expired: 'منتهي',
      cancelled: 'ملغي',
      completed: 'مكتمل',
      noshow: 'عدم حضور',
    } as Record<BookingStatus, string>,
    paymentStatus: {
      pending_review: 'تحت المراجعة',
      approved: 'مقبول',
      rejected: 'مرفوض',
    } as Record<PaymentRecordStatus, string>,
    instapay: 'InstaPay',
    vodafoneCash: 'فودافون كاش',
  },
  en: {
    pageTitle: 'TopPadel — My Account',
    headerTitle: 'My Account',
    bookNew: 'Book a Court',
    guestName: 'TopPadel Guest',
    verifiedPhone: 'Verified number',
    notVerified: 'Not verified',
    tabsAria: 'Account sections',
    tabUpcoming: 'Upcoming Bookings',
    tabHistory: 'Booking History',
    tabPayments: 'Payment History',
    tabSettings: 'Account & Security',
    balanceHint: (amount: string) => `Remaining at venue: ${amount}`,
    viewDetails: 'View Details',
    emptyUpcoming: 'No upcoming bookings yet.',
    emptyHistory: 'No past bookings yet.',
    emptyPayments: 'No payment records yet.',
    secTitle: 'Account & Security Settings',
    sessionLabel: 'Active Session',
    sessionDesc:
      'This device is securely signed in so you do not need SMS OTP on every visit.',
    guestSessionDesc: 'Enter your details to verify your mobile number and book a court.',
    signOut: 'Sign Out',
    verifyNow: 'Enter Details & Verify',
    bookingStatus: {
      pending: 'Pending payment',
      review: 'Under review',
      confirmed: 'Confirmed',
      expired: 'Expired',
      cancelled: 'Cancelled',
      completed: 'Completed',
      noshow: 'No-show',
    } as Record<BookingStatus, string>,
    paymentStatus: {
      pending_review: 'Under review',
      approved: 'Approved',
      rejected: 'Rejected',
    } as Record<PaymentRecordStatus, string>,
    instapay: 'InstaPay',
    vodafoneCash: 'Vodafone Cash',
  },
}

const BOOKING_BADGE_VARIANT: Record<
  BookingStatus,
  'primary' | 'neutral' | 'success' | 'warning' | 'error'
> = {
  pending: 'warning',
  review: 'primary',
  confirmed: 'success',
  expired: 'neutral',
  cancelled: 'error',
  completed: 'neutral',
  noshow: 'error',
}

const PAYMENT_BADGE_VARIANT: Record<
  PaymentRecordStatus,
  'primary' | 'success' | 'error'
> = {
  pending_review: 'primary',
  approved: 'success',
  rejected: 'error',
}

const UPCOMING_STATUSES: BookingStatus[] = ['pending', 'review', 'confirmed']

// C7 — Customer account hub for upcoming bookings, history, payment records, and sign-out.
export function CustomerAccountPage() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const navigate = useNavigate()
  const { customer, bookings, payments, setActiveBookingId, signOut } =
    useCustomerFlow()

  const [activeTab, setActiveTab] = useState<AccountTab>('upcoming')

  useEffect(() => {
    document.title = t.pageTitle
  }, [t.pageTitle])

  const upcomingBookings = bookings.filter((b) =>
    UPCOMING_STATUSES.includes(b.status),
  )
  const historyBookings = bookings.filter(
    (b) => !UPCOMING_STATUSES.includes(b.status),
  )

  const displayName = customer?.fullName || t.guestName
  const avatarInitial = displayName.trim().charAt(0) || 'T'
  const maskedPhone = customer?.phone ? maskLocalPhone(customer.phone) : '—'

  const handleSignOut = () => {
    signOut()
    navigate('/details', { replace: true })
  }

  const tabs: Array<{ id: AccountTab; label: string }> = [
    { id: 'upcoming', label: t.tabUpcoming },
    { id: 'history', label: t.tabHistory },
    { id: 'payments', label: t.tabPayments },
    { id: 'settings', label: t.tabSettings },
  ]

  return (
    <div className="min-h-screen w-full flex flex-col bg-light-surface text-light-on-surface">
      <AppHeader
        maxWidthClass="max-w-4xl"
        title={t.headerTitle}
        logoHeightClass="h-9"
        rightSlot={
          <ButtonLink to="/booking" variant="primary" size="compact">
            {t.bookNew}
          </ButtonLink>
        }
      />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Profile Summary Card */}
        <Card className="shadow-none flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center font-headline text-title-lg shrink-0">
              {avatarInitial}
            </div>
            <div className="flex flex-col">
              <h1 className="font-headline text-title-lg text-light-on-surface">
                {displayName}
              </h1>
              <span
                dir="ltr"
                className="font-mono text-mono-md tabular-nums text-light-on-surface-variant text-start"
              >
                {maskedPhone}
              </span>
            </div>
          </div>

          <Badge variant={customer?.verified ? 'success' : 'neutral'}>
            <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{customer?.verified ? t.verifiedPhone : t.notVerified}</span>
          </Badge>
        </Card>

        {/* Navigation Tabs */}
        <nav
          role="tablist"
          aria-label={t.tabsAria}
          className="flex flex-wrap gap-2 border-b border-light-outline-variant pb-2"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 rounded-md font-label text-label-lg cursor-pointer transition-colors duration-state-change ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </nav>

        {/* Tab 1: Upcoming Bookings */}
        {activeTab === 'upcoming' && (
          <section role="tabpanel" className="flex flex-col gap-3">
            {upcomingBookings.length === 0 ? (
              <Card className="shadow-none text-center flex flex-col items-center gap-3">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.emptyUpcoming}
                </p>
                <ButtonLink to="/booking" variant="primary">
                  {t.bookNew}
                </ButtonLink>
              </Card>
            ) : (
              upcomingBookings.map((b) => (
                <Card
                  key={b.id}
                  className="shadow-none flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        dir="ltr"
                        className="font-mono text-title-md tabular-nums font-bold text-light-on-surface"
                      >
                        {b.reference}
                      </span>
                      <Badge
                        variant={BOOKING_BADGE_VARIANT[b.status]}
                        className="px-2 text-label-sm"
                      >
                        {t.bookingStatus[b.status]}
                      </Badge>
                    </div>
                    <span className="font-body text-body-md text-light-on-surface">
                      {b.courtName} •{' '}
                      <span dir="ltr" className="font-mono tabular-nums">
                        {b.date} • {formatTimeRange(b.startHour, b.durationHours)}
                      </span>
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {t.balanceHint(formatEgp(b.pricing.remainingEgp))}
                    </span>
                  </div>

                  <ButtonLink
                    to={`/tracking/${b.id}`}
                    variant="secondary"
                    size="compact"
                    onClick={() => setActiveBookingId(b.id)}
                    className="text-light-primary hover:border-light-primary"
                  >
                    {t.viewDetails}
                  </ButtonLink>
                </Card>
              ))
            )}
          </section>
        )}

        {/* Tab 2: Booking History */}
        {activeTab === 'history' && (
          <section role="tabpanel" className="flex flex-col gap-3">
            {historyBookings.length === 0 ? (
              <Card className="shadow-none text-center">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.emptyHistory}
                </p>
              </Card>
            ) : (
              historyBookings.map((b) => (
                <Card
                  key={b.id}
                  className="shadow-none flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        dir="ltr"
                        className="font-mono text-title-md tabular-nums font-bold text-light-on-surface"
                      >
                        {b.reference}
                      </span>
                      <Badge
                        variant={BOOKING_BADGE_VARIANT[b.status]}
                        className="px-2 text-label-sm"
                      >
                        {t.bookingStatus[b.status]}
                      </Badge>
                    </div>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {b.courtName} •{' '}
                      <span dir="ltr" className="font-mono tabular-nums">
                        {b.date} • {formatTimeRange(b.startHour, b.durationHours)}
                      </span>
                    </span>
                  </div>

                  <ButtonLink
                    to={`/tracking/${b.id}`}
                    variant="secondary"
                    size="compact"
                    onClick={() => setActiveBookingId(b.id)}
                  >
                    {t.viewDetails}
                  </ButtonLink>
                </Card>
              ))
            )}
          </section>
        )}

        {/* Tab 3: Payment History */}
        {activeTab === 'payments' && (
          <section role="tabpanel" className="flex flex-col gap-3">
            {payments.length === 0 ? (
              <Card className="shadow-none text-center">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.emptyPayments}
                </p>
              </Card>
            ) : (
              payments.map((p) => (
                <Card
                  key={p.id}
                  className="shadow-none flex items-center justify-between gap-3 flex-wrap"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-headline text-title-md text-light-on-surface">
                      {p.method === 'instapay' ? t.instapay : t.vodafoneCash} •{' '}
                      <span dir="ltr" className="font-mono tabular-nums">
                        {p.bookingReference}
                      </span>
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono text-body-sm tabular-nums text-light-on-surface-variant text-start"
                    >
                      {p.date} • Ref: {p.transactionRef}
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span
                      dir="ltr"
                      className="font-mono text-title-md tabular-nums font-bold text-light-on-surface"
                    >
                      {formatEgp(p.amountEgp)}
                    </span>
                    <Badge
                      variant={PAYMENT_BADGE_VARIANT[p.status]}
                      className="px-2 text-label-sm"
                    >
                      {t.paymentStatus[p.status]}
                    </Badge>
                  </div>
                </Card>
              ))
            )}
          </section>
        )}

        {/* Tab 4: Security & Account Settings */}
        {activeTab === 'settings' && (
          <Card className="shadow-none flex flex-col gap-4">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              {t.secTitle}
            </h2>
            <div className="flex flex-wrap items-center justify-between gap-3 py-2 border-b border-light-outline-variant/60">
              <div className="flex flex-col">
                <span className="font-label text-label-lg text-light-on-surface">
                  {t.sessionLabel}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {customer?.verified ? t.sessionDesc : t.guestSessionDesc}
                </span>
              </div>

              {customer ? (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="px-3 py-2 rounded-md border border-light-error/40 text-light-error font-label text-label-md hover:bg-light-error-container/40 cursor-pointer transition-colors duration-state-change"
                >
                  {t.signOut}
                </button>
              ) : (
                <ButtonLink to="/details" variant="primary" size="compact">
                  {t.verifyNow}
                </ButtonLink>
              )}
            </div>
          </Card>
        )}
      </main>
    </div>
  )
}
