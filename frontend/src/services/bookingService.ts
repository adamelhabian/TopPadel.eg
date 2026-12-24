// Mock booking availability, overlap prevention, and payment-proof submission service.
import { CLUB_CONFIG } from '../config/clubConfig'
import type {
  BookingRecord,
  PaymentMethod,
  PaymentRecord,
} from '../types/customer'
import { calculateBookingPricing } from './pricing'

export type SlotAvailability = 'available' | 'held' | 'booked' | 'unavailable'

export interface DateOption {
  iso: string // YYYY-MM-DD
  dayNumber: number
  weekdayAr: string
  weekdayEn: string
  isToday: boolean
  isPast: boolean
  isAvailable: boolean
}

export interface TimeSlotOption {
  hour: number
  status: SlotAvailability
  period: 'off-peak' | 'peak'
}

const WEEKDAYS_AR = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']
const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function formatIsoDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getMonthYearLabel(isoDate: string, lang: 'ar' | 'en'): string {
  const date = new Date(`${isoDate}T00:00:00`)
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function getBookingDateOptions(today = new Date()): DateOption[] {
  const base = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const offsets = [-1, 0, 1, 2, 3, 4]

  return offsets.map((offset) => {
    const d = new Date(base)
    d.setDate(base.getDate() + offset)
    const dayIdx = d.getDay()
    const isPast = offset < 0
    const isClosed = offset === 3
    return {
      iso: formatIsoDate(d),
      dayNumber: d.getDate(),
      weekdayAr: offset === 0 ? 'اليوم' : WEEKDAYS_AR[dayIdx],
      weekdayEn: offset === 0 ? 'Today' : WEEKDAYS_EN[dayIdx],
      isToday: offset === 0,
      isPast,
      isAvailable: !isPast && !isClosed,
    }
  })
}

export function getMockTimeSlots(
  dateIso: string,
  courtId: string,
  existingBookings: BookingRecord[] = [],
): TimeSlotOption[] {
  const { openHour, closeHour } = CLUB_CONFIG.operatingHours
  const { peakStartHour, peakEndHour } = CLUB_CONFIG.pricing
  const slots: TimeSlotOption[] = []

  // Simple deterministic mock pattern per date/court
  const seed = dateIso.charCodeAt(dateIso.length - 1) + courtId.charCodeAt(courtId.length - 1)

  for (let hour = openHour; hour < closeHour; hour++) {
    let status: SlotAvailability = 'available'
    if (hour === 19) status = 'held'
    else if (hour === 20) status = 'booked'
    else if (hour === 21) status = 'unavailable'
    else if (seed % 2 === 0 && hour === 15) status = 'booked'

    // Reflect submitted/active customer bookings on this date & court to prevent double-booking
    for (const bk of existingBookings) {
      if (
        bk.date === dateIso &&
        bk.courtId === courtId &&
        hour >= bk.startHour &&
        hour < bk.startHour + bk.durationHours
      ) {
        if (bk.status === 'confirmed') status = 'booked'
        else if (bk.status === 'pending' || bk.status === 'review') {
          if (status !== 'booked') status = 'held'
        }
      }
    }

    const period = hour >= peakStartHour && hour < peakEndHour ? 'peak' : 'off-peak'
    slots.push({ hour, status, period })
  }

  return slots
}

export function canBookDuration(
  slots: TimeSlotOption[],
  startHour: number,
  durationHours: number,
): boolean {
  for (let i = 0; i < durationHours; i++) {
    const slot = slots.find((s) => s.hour === startHour + i)
    if (!slot || slot.status !== 'available') {
      return false
    }
  }
  return true
}

export function findFirstValidStartHour(
  slots: TimeSlotOption[],
  durationHours: number,
): number | null {
  for (const slot of slots) {
    if (canBookDuration(slots, slot.hour, durationHours)) {
      return slot.hour
    }
  }
  return null
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

export function createInitialMockBookings(): {
  bookings: BookingRecord[]
  payments: PaymentRecord[]
} {
  const today = new Date()
  const pastDate = new Date(today)
  pastDate.setDate(today.getDate() - 7)
  const pastIso = formatIsoDate(pastDate)
  const pastPricing = calculateBookingPricing(20, 1)

  const bookings: BookingRecord[] = [
    {
      id: 'bk-hist-0982',
      reference: '#TP-2026-0982',
      date: pastIso,
      courtId: 'court-1',
      courtName: 'Court 1',
      startHour: 20,
      durationHours: 1,
      status: 'completed',
      pricing: pastPricing,
      paymentMethod: 'instapay',
      transactionRef: 'IPN-821044',
      createdAt: `${pastIso}T12:00:00Z`,
    },
  ]

  const payments: PaymentRecord[] = [
    {
      id: 'pay-0982',
      bookingReference: '#TP-2026-0982',
      method: 'instapay',
      amountEgp: pastPricing.depositEgp,
      transactionRef: 'IPN-821044',
      date: pastIso,
      status: 'approved',
    },
  ]

  return { bookings, payments }
}

/**
 * Mock proof upload & submission abstracted for future backend integration.
 * Never auto-confirms payment — always returns 'review'.
 */
export async function submitPaymentProofMock(params: {
  date: string
  courtId: string
  courtName: string
  startHour: number
  durationHours: 1 | 2 | 3
  paymentMethod: PaymentMethod
  transactionRef: string
  receiptFileName: string
}): Promise<{ booking: BookingRecord; payment: PaymentRecord }> {
  await delay(900)

  const pricing = calculateBookingPricing(params.startHour, params.durationHours)
  const randomSuffix = Math.floor(1000 + Math.random() * 9000)
  const reference = `#TP-${new Date().getFullYear()}-${randomSuffix}`
  const id = `bk-${Date.now()}`
  const todayIso = formatIsoDate(new Date())

  const booking: BookingRecord = {
    id,
    reference,
    date: params.date,
    courtId: params.courtId,
    courtName: params.courtName,
    startHour: params.startHour,
    durationHours: params.durationHours,
    status: 'review',
    pricing,
    paymentMethod: params.paymentMethod,
    transactionRef: params.transactionRef.trim() || undefined,
    receiptFileName: params.receiptFileName,
    createdAt: new Date().toISOString(),
  }

  const payment: PaymentRecord = {
    id: `pay-${Date.now()}`,
    bookingReference: reference,
    method: params.paymentMethod,
    amountEgp: pricing.depositEgp,
    transactionRef: params.transactionRef.trim() || '—',
    date: todayIso,
    status: 'pending_review',
  }

  return { booking, payment }
}
