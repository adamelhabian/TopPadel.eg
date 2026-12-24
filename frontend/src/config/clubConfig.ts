import type { Court } from '../types/customer'

/**
 * Central club configuration for pricing, operating hours, hold duration,
 * and placeholder payment/venue details (to be replaced by backend config).
 */
export const CLUB_CONFIG = {
  brandName: 'TopPadel',
  locationFooter: 'TopPadel Court • Zifta, El Gharbia',
  venueAddressAr: '[عنوان النادي بالكامل — اسم الشارع، الحي، المدينة]',
  venueAddressEn: '[Full Venue Address — Street, District, City]',
  depositPercent: 25,
  holdDurationMinutes: 10,
  otpExpiryMinutes: 5,
  otpResendSeconds: 45,
  pricing: {
    offPeakRateEgp: 300,
    peakRateEgp: 450,
    // Hours [start, end) considered peak; all other operating hours are off-peak
    peakStartHour: 18,
    peakEndHour: 24,
  },
  operatingHours: {
    openHour: 14,
    closeHour: 23, // last start slot is 22:00
  },
  paymentAccounts: {
    instapay: {
      accountName: 'TopPadel Club',
      accountValue: '01119432342',
    },
    vodafoneCash: {
      walletName: 'TopPadel Wallet',
      walletNumber: '[010 XXXX XXXX]',
    },
  },
  courts: [
    {
      id: 'court-1',
      shortName: 'Court 1',
      nameAr: 'Court 1 — بانورامي',
      nameEn: 'Court 1 — Panoramic',
      subtitleAr: 'إضاءة ليلية • متاح',
      subtitleEn: 'LED floodlights • Available',
    },
  ] as Court[],
}
