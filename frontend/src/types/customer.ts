export type BookingStatus =
  | 'pending'
  | 'review'
  | 'confirmed'
  | 'expired'
  | 'cancelled'
  | 'completed'
  | 'noshow'

export type PaymentMethod = 'instapay' | 'vodafone_cash'

export type PaymentRecordStatus = 'pending_review' | 'approved' | 'rejected'

export type PricePeriod = 'off-peak' | 'peak'

export interface CustomerProfile {
  fullName: string
  phone: string // local 11-digit Egyptian format: 01XXXXXXXXX
  email?: string
  verified: boolean
}

export interface Court {
  id: string
  nameAr: string
  nameEn: string
  shortName: string
  subtitleAr: string
  subtitleEn: string
}

export interface PriceBreakdownLine {
  startHour: number
  endHour: number
  label: string
  period: PricePeriod
  amountEgp: number
}

export interface BookingPricing {
  lines: PriceBreakdownLine[]
  totalEgp: number
  depositPercent: number
  depositEgp: number
  remainingEgp: number
}

export interface BookingDraft {
  date: string // YYYY-MM-DD
  courtId: string
  startHour: number // 0..23
  durationHours: 1 | 2 | 3
  holdExpiresAt: number | null // epoch ms
  paymentMethod: PaymentMethod
  transactionRef: string
  receiptFileName: string | null
  receiptPreviewUrl: string | null
}

export interface BookingRecord {
  id: string
  reference: string // e.g. #TP-2026-1048
  date: string
  courtId: string
  courtName: string
  startHour: number
  durationHours: number
  status: BookingStatus
  pricing: BookingPricing
  paymentMethod?: PaymentMethod
  transactionRef?: string
  receiptFileName?: string
  createdAt: string
}

export interface PaymentRecord {
  id: string
  bookingReference: string
  method: PaymentMethod
  amountEgp: number
  transactionRef: string
  date: string
  status: PaymentRecordStatus
}
