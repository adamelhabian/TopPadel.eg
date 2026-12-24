import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Ban, CreditCard } from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { HoldCountdownBanner } from '../components/HoldCountdownBanner'
import { Alert } from '../components/ui/Alert'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { CLUB_CONFIG } from '../config/clubConfig'
import { useCustomerFlow } from '../context/customerFlow'
import { useLanguage } from '../context/language'
import {
  canBookDuration,
  findFirstValidStartHour,
  getBookingDateOptions,
  getMockTimeSlots,
  getMonthYearLabel,
} from '../services/bookingService'
import {
  calculateBookingPricing,
  formatEgp,
  formatHour,
  formatTimeRange,
} from '../services/pricing'

const copy = {
  ar: {
    pageTitle: 'TopPadel — حجز ملعب',
    headerTitle: 'حجز ملعب',
    myAccount: 'حسابي',
    stepDate: 'اختار اليوم',
    stepCourt: 'اختار الملعب',
    stepTime: 'اختار المعاد والمدة',
    available: 'متاح',
    past: 'ماضي',
    unavailable: 'غير متاح',
    selectedStart: 'مختار (بداية)',
    selectedHour: (n: number) => `مختار (ساعة ${n})`,
    held: 'محجوز مؤقتاً',
    booked: 'محجوز',
    legendSelected: 'مختار',
    legendAvailable: 'متاح',
    legendHeld: 'محجوز مؤقتاً',
    legendBooked: 'محجوز',
    durationLabel: (h: number) => (h === 1 ? '1 ساعة' : h === 2 ? '2 ساعة' : '3 ساعات'),
    overlapMsg: 'مينفعش تختار المدة دي من هنا عشان هتتعارض مع معاد محجوز بالفعل.',
    summaryTitle: 'ملخص الحجز والسعر',
    sumDate: 'التاريخ',
    sumCourt: 'الملعب',
    sumTime: 'الوقت',
    sumDuration: 'المدة',
    breakdownTitle: 'تفصيل السعر حسب الفترة',
    totalLabel: 'إجمالي الحجز',
    depositDueNow: 'العربون المطلوب دلوقتي',
    depositPct: (pct: number) => `نسبة العربون: ${pct}%`,
    remainingLabel: 'المتبقي عند الحضور في النادي',
    ctaPay: 'المتابعة للدفع',
    noSlotSelected: 'من فضلك اختار معاد متاح للمتابعة.',
  },
  en: {
    pageTitle: 'TopPadel — Book a Court',
    headerTitle: 'Book a Court',
    myAccount: 'My Account',
    stepDate: 'Select Date',
    stepCourt: 'Select Court',
    stepTime: 'Select Time & Duration',
    available: 'Available',
    past: 'Past',
    unavailable: 'Unavailable',
    selectedStart: 'Selected (start)',
    selectedHour: (n: number) => `Selected (hr ${n})`,
    held: 'Held',
    booked: 'Booked',
    legendSelected: 'Selected',
    legendAvailable: 'Available',
    legendHeld: 'Held',
    legendBooked: 'Booked',
    durationLabel: (h: number) => (h === 1 ? '1 hour' : `${h} hours`),
    overlapMsg:
      'This duration cannot start at the selected slot because it overlaps an existing booking.',
    summaryTitle: 'Booking & Price Summary',
    sumDate: 'Date',
    sumCourt: 'Court',
    sumTime: 'Time',
    sumDuration: 'Duration',
    breakdownTitle: 'Price breakdown by period',
    totalLabel: 'Total booking price',
    depositDueNow: 'Deposit due now',
    depositPct: (pct: number) => `Deposit rate: ${pct}%`,
    remainingLabel: 'Remaining balance at venue',
    ctaPay: 'Continue to Payment',
    noSlotSelected: 'Please select an available time slot to continue.',
  },
}

const DURATIONS: Array<1 | 2 | 3> = [1, 2, 3]

// C3 — Court, date, duration, and time-slot selection with 10-minute hold countdown.
export function BookingPage() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const navigate = useNavigate()
  const { customer, bookings, draft, updateDraft, startOrRefreshHold, clearHold } =
    useCustomerFlow()

  const [overlapError, setOverlapError] = useState(false)
  const [holdExpired, setHoldExpired] = useState(false)

  const dateOptions = useMemo(() => getBookingDateOptions(), [])
  const hasMultipleCourts = CLUB_CONFIG.courts.length > 1
  const selectedCourt =
    CLUB_CONFIG.courts.find((c) => c.id === draft.courtId) ??
    CLUB_CONFIG.courts[0]

  const slots = useMemo(
    () => getMockTimeSlots(draft.date, draft.courtId, bookings),
    [draft.date, draft.courtId, bookings],
  )

  const pricing = useMemo(
    () => calculateBookingPricing(draft.startHour, draft.durationHours),
    [draft.startHour, draft.durationHours],
  )

  const isSelectionValid = canBookDuration(
    slots,
    draft.startHour,
    draft.durationHours,
  )

  useEffect(() => {
    document.title = t.pageTitle
  }, [t.pageTitle])

  useEffect(() => {
    if (!customer?.verified) {
      navigate('/details', { replace: true })
      return
    }
    startOrRefreshHold()
  }, [customer?.verified, navigate, startOrRefreshHold])

  const handleDateSelect = (iso: string) => {
    const nextSlots = getMockTimeSlots(iso, draft.courtId, bookings)
    const fallbackStart = canBookDuration(
      nextSlots,
      draft.startHour,
      draft.durationHours,
    )
      ? draft.startHour
      : (findFirstValidStartHour(nextSlots, draft.durationHours) ??
        draft.startHour)
    setOverlapError(false)
    updateDraft({ date: iso, startHour: fallbackStart })
  }

  const handleCourtSelect = (courtId: string) => {
    const nextSlots = getMockTimeSlots(draft.date, courtId, bookings)
    const fallbackStart = canBookDuration(
      nextSlots,
      draft.startHour,
      draft.durationHours,
    )
      ? draft.startHour
      : (findFirstValidStartHour(nextSlots, draft.durationHours) ??
        draft.startHour)
    setOverlapError(false)
    updateDraft({ courtId, startHour: fallbackStart })
  }

  const handleRenewHold = () => {
    clearHold()
    setHoldExpired(false)
    updateDraft({
      holdExpiresAt: Date.now() + CLUB_CONFIG.holdDurationMinutes * 60 * 1000,
    })
  }

  const handleDurationSelect = (duration: 1 | 2 | 3) => {
    if (!canBookDuration(slots, draft.startHour, duration)) {
      setOverlapError(true)
      return
    }
    setOverlapError(false)
    updateDraft({ durationHours: duration })
  }

  const handleSlotSelect = (hour: number) => {
    if (!canBookDuration(slots, hour, draft.durationHours)) {
      setOverlapError(true)
      return
    }
    setOverlapError(false)
    updateDraft({ startHour: hour })
  }

  const handleContinue = () => {
    if (!isSelectionValid) {
      setOverlapError(true)
      return
    }
    startOrRefreshHold()
    navigate('/payment')
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-light-surface text-light-on-surface">
      <AppHeader
        maxWidthClass="max-w-5xl"
        title={t.headerTitle}
        logoHeightClass="h-10"
        rightSlot={
          <Link
            to="/account"
            className="px-3 py-2 rounded-md text-light-on-surface-variant hover:text-light-primary font-label text-label-md transition-colors duration-state-change"
          >
            {t.myAccount}
          </Link>
        }
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
        <div className="flex flex-col gap-6 min-w-0">
          {/* Step 1: Date Selection */}
          <Card className="shadow-none flex flex-col gap-4">
            <header className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-primary text-light-on-primary font-mono text-label-md tabular-nums shrink-0">
                  1
                </span>
                <h1 className="font-headline text-title-lg text-light-on-surface">
                  {t.stepDate}
                </h1>
              </div>
              <span className="font-label text-label-md text-light-on-surface-variant">
                {getMonthYearLabel(draft.date, lang)}
              </span>
            </header>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {dateOptions.map((d) => {
                const selected = draft.date === d.iso
                const label = lang === 'ar' ? d.weekdayAr : d.weekdayEn

                if (!d.isAvailable) {
                  return (
                    <button
                      key={d.iso}
                      type="button"
                      disabled
                      className={`flex flex-col items-center gap-1 p-3 rounded-md border cursor-not-allowed ${
                        d.isPast
                          ? 'bg-light-surface-container-low border-light-outline-variant/60 text-light-on-surface-variant/60'
                          : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface-variant'
                      }`}
                    >
                      <span className="font-label text-label-sm">{label}</span>
                      <span className="font-mono text-title-md tabular-nums">
                        {d.dayNumber}
                      </span>
                      <span className="font-label text-label-sm">
                        {d.isPast ? t.past : t.unavailable}
                      </span>
                    </button>
                  )
                }

                return (
                  <button
                    key={d.iso}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleDateSelect(d.iso)}
                    className={`flex flex-col items-center gap-1 p-3 rounded-md border cursor-pointer transition-colors duration-state-change ${
                      selected
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <span className="font-label text-label-sm">{label}</span>
                    <span className="font-mono text-title-md tabular-nums font-bold">
                      {d.dayNumber}
                    </span>
                    <span
                      className={`font-label text-label-sm ${
                        selected ? '' : 'text-light-success'
                      }`}
                    >
                      {t.available}
                    </span>
                  </button>
                )
              })}
            </div>
          </Card>

          {/* Optional Step 2: Court Selection (only when venue has >1 court) */}
          {hasMultipleCourts && (
            <Card className="shadow-none flex flex-col gap-4">
              <header className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-primary text-light-on-primary font-mono text-label-md tabular-nums shrink-0">
                  2
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  {t.stepCourt}
                </h2>
              </header>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CLUB_CONFIG.courts.map((court) => {
                  const selected = court.id === draft.courtId
                  return (
                    <button
                      key={court.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleCourtSelect(court.id)}
                      className={`p-3 rounded-md text-start flex flex-col gap-1 cursor-pointer transition-colors duration-state-change ${
                        selected
                          ? 'border-2 border-light-primary bg-light-primary-container/30'
                          : 'border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                      }`}
                    >
                      <span className="font-headline text-title-md text-light-on-surface">
                        {lang === 'ar' ? court.nameAr : court.nameEn}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {lang === 'ar' ? court.subtitleAr : court.subtitleEn}
                      </span>
                    </button>
                  )
                })}
              </div>
            </Card>
          )}

          {/* Time & Duration Selection */}
          <Card className="shadow-none flex flex-col gap-4">
            <header className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-primary text-light-on-primary font-mono text-label-md tabular-nums shrink-0">
                  {hasMultipleCourts ? 3 : 2}
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  {t.stepTime}
                </h2>
              </div>

              <div className="inline-flex rounded-md border border-light-outline-variant p-1 bg-light-surface-container-low gap-1">
                {DURATIONS.map((dur) => {
                  const active = draft.durationHours === dur
                  return (
                    <button
                      key={dur}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleDurationSelect(dur)}
                      className={`px-3 py-1 rounded-sm font-label text-label-md cursor-pointer transition-colors duration-state-change ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-lowest text-light-on-surface hover:text-light-primary'
                      }`}
                    >
                      {t.durationLabel(dur)}
                    </button>
                  )
                })}
              </div>
            </header>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-3 text-body-sm font-body text-light-on-surface-variant">
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-sm bg-light-primary inline-block" />
                <span>{t.legendSelected}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest inline-block" />
                <span>{t.legendAvailable}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-sm bg-light-warning-container border border-light-warning/40 inline-block" />
                <span>{t.legendHeld}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-sm bg-light-surface-container-high inline-block" />
                <span>{t.legendBooked}</span>
              </span>
            </div>

            {overlapError && (
              <Alert
                variant="error"
                icon={<Ban className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />}
              >
                {t.overlapMsg}
              </Alert>
            )}

            {/* Time Slots Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {slots.map((slot) => {
                const offset = slot.hour - draft.startHour
                const isSelectedStart = offset === 0 && isSelectionValid
                const isSelectedContinuation =
                  offset > 0 && offset < draft.durationHours && isSelectionValid

                if (slot.status === 'held') {
                  return (
                    <button
                      key={slot.hour}
                      type="button"
                      disabled
                      className="flex flex-col items-start gap-1 p-3 rounded-md border border-light-warning/30 bg-light-warning-container/60 text-light-on-warning-container cursor-not-allowed text-start"
                    >
                      <span dir="ltr" className="font-mono text-title-md tabular-nums">
                        {formatHour(slot.hour)}
                      </span>
                      <span className="font-label text-label-sm">{t.held}</span>
                    </button>
                  )
                }

                if (slot.status === 'booked') {
                  return (
                    <button
                      key={slot.hour}
                      type="button"
                      disabled
                      className="flex flex-col items-start gap-1 p-3 rounded-md border border-light-outline-variant bg-light-surface-container-high text-light-on-surface-variant cursor-not-allowed text-start"
                    >
                      <span dir="ltr" className="font-mono text-title-md tabular-nums">
                        {formatHour(slot.hour)}
                      </span>
                      <span className="font-label text-label-sm">{t.booked}</span>
                    </button>
                  )
                }

                if (slot.status === 'unavailable') {
                  return (
                    <button
                      key={slot.hour}
                      type="button"
                      disabled
                      className="flex flex-col items-start gap-1 p-3 rounded-md border border-light-outline-variant/60 bg-light-surface-container-low text-light-on-surface-variant/60 cursor-not-allowed text-start"
                    >
                      <span dir="ltr" className="font-mono text-title-md tabular-nums">
                        {formatHour(slot.hour)}
                      </span>
                      <span className="font-label text-label-sm">
                        {t.unavailable}
                      </span>
                    </button>
                  )
                }

                if (isSelectedStart) {
                  return (
                    <button
                      key={slot.hour}
                      type="button"
                      aria-pressed="true"
                      onClick={() => handleSlotSelect(slot.hour)}
                      className="flex flex-col items-start gap-1 p-3 rounded-md border-2 border-light-primary bg-light-primary text-light-on-primary text-start cursor-pointer"
                    >
                      <span dir="ltr" className="font-mono text-title-md tabular-nums">
                        {formatHour(slot.hour)}
                      </span>
                      <span className="font-label text-label-sm">
                        {t.selectedStart}
                      </span>
                    </button>
                  )
                }

                if (isSelectedContinuation) {
                  return (
                    <button
                      key={slot.hour}
                      type="button"
                      aria-pressed="true"
                      onClick={() => handleSlotSelect(slot.hour)}
                      className="flex flex-col items-start gap-1 p-3 rounded-md border-2 border-light-primary bg-light-primary-container text-light-on-primary-container text-start cursor-pointer"
                    >
                      <span dir="ltr" className="font-mono text-title-md tabular-nums">
                        {formatHour(slot.hour)}
                      </span>
                      <span className="font-label text-label-sm">
                        {t.selectedHour(offset + 1)}
                      </span>
                    </button>
                  )
                }

                return (
                  <button
                    key={slot.hour}
                    type="button"
                    aria-pressed="false"
                    onClick={() => handleSlotSelect(slot.hour)}
                    className="flex flex-col items-start gap-1 p-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary text-start cursor-pointer transition-colors duration-state-change"
                  >
                    <span
                      dir="ltr"
                      className="font-mono text-title-md tabular-nums text-light-on-surface"
                    >
                      {formatHour(slot.hour)}
                    </span>
                    <span className="font-label text-label-sm text-light-success">
                      {t.available} •{' '}
                      {slot.period === 'peak' ? 'Peak' : 'Off-Peak'}
                    </span>
                  </button>
                )
              })}
            </div>
          </Card>
        </div>

        {/* Sticky Sidebar: Hold Banner + Price Summary */}
        <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
          <HoldCountdownBanner
            expiresAt={draft.holdExpiresAt}
            variant="full"
            onExpire={() => setHoldExpired(true)}
          />
          {holdExpired && (
            <Alert variant="warning">
              <div className="flex flex-col gap-2">
                <span>
                  {lang === 'ar'
                    ? 'انتهت مهلة الحجز المؤقت. اضغط لتجديد الحجز المؤقت قبل المتابعة.'
                    : 'Your temporary hold expired. Renew the hold before continuing.'}
                </span>
                <button
                  type="button"
                  onClick={handleRenewHold}
                  className="self-start font-label text-label-md underline cursor-pointer"
                >
                  {lang === 'ar' ? 'تجديد المهلة (10 دقائق)' : 'Renew hold (10 min)'}
                </button>
              </div>
            </Alert>
          )}

          <Card className="flex flex-col gap-4">
            <header className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                {t.summaryTitle}
              </h2>
              <Badge variant="primary" className="px-2">
                {selectedCourt.shortName}
              </Badge>
            </header>

            <dl className="flex flex-col gap-2 text-body-md font-body">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-light-on-surface-variant">{t.sumDate}</dt>
                <dd
                  dir="ltr"
                  className="font-mono text-mono-md tabular-nums text-light-on-surface"
                >
                  {draft.date}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-light-on-surface-variant">{t.sumCourt}</dt>
                <dd className="font-label text-label-md text-light-on-surface">
                  {selectedCourt.shortName}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-light-on-surface-variant">{t.sumTime}</dt>
                <dd
                  dir="ltr"
                  className="font-mono text-mono-md tabular-nums text-light-on-surface"
                >
                  {formatTimeRange(draft.startHour, draft.durationHours)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-light-on-surface-variant">{t.sumDuration}</dt>
                <dd className="font-label text-label-md text-light-on-surface">
                  {t.durationLabel(draft.durationHours)}
                </dd>
              </div>
            </dl>

            <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant/60 flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface">
                {t.breakdownTitle}
              </span>
              {pricing.lines.map((line) => (
                <div
                  key={line.startHour}
                  className="flex items-center justify-between gap-2 text-body-sm font-body text-light-on-surface-variant"
                >
                  <span dir="ltr" className="font-mono tabular-nums">
                    {line.label}
                  </span>
                  <span dir="ltr" className="font-mono tabular-nums shrink-0">
                    {formatEgp(line.amountEgp)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant">
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {t.totalLabel}
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-title-md tabular-nums font-bold text-light-on-surface"
                >
                  {formatEgp(pricing.totalEgp)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 p-3 rounded-md bg-light-primary-container/50 text-light-on-primary-container">
                <div className="flex flex-col">
                  <span className="font-label text-label-lg">
                    {t.depositDueNow}
                  </span>
                  <span className="font-body text-body-sm">
                    {t.depositPct(pricing.depositPercent)}
                  </span>
                </div>
                <span
                  dir="ltr"
                  className="font-mono text-title-lg tabular-nums font-bold shrink-0"
                >
                  {formatEgp(pricing.depositEgp)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {t.remainingLabel}
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-title-md tabular-nums font-semibold text-light-on-surface"
                >
                  {formatEgp(pricing.remainingEgp)}
                </span>
              </div>
            </div>

            <Button
              type="button"
              onClick={handleContinue}
              disabled={!isSelectionValid || holdExpired}
              className="w-full"
            >
              <span>{t.ctaPay}</span>
              <CreditCard className="w-5 h-5 shrink-0" aria-hidden="true" />
            </Button>

            {!isSelectionValid && (
              <p className="font-body text-body-sm text-light-error text-center">
                {t.noSlotSelected}
              </p>
            )}
          </Card>
        </aside>
      </main>
    </div>
  )
}
