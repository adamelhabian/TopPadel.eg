// Calculates hourly Off-Peak/Peak rates, deposit percentage, and remaining venue balance.
import { CLUB_CONFIG } from '../config/clubConfig'
import type { BookingPricing, PriceBreakdownLine, PricePeriod } from '../types/customer'

export function formatHour(hour: number): string {
  const normalized = ((hour % 24) + 24) % 24
  return `${String(normalized).padStart(2, '0')}:00`
}

export function formatTimeRange(startHour: number, durationHours: number): string {
  return `${formatHour(startHour)} – ${formatHour(startHour + durationHours)}`
}

export function getPeriodForHour(hour: number): PricePeriod {
  const { peakStartHour, peakEndHour } = CLUB_CONFIG.pricing
  return hour >= peakStartHour && hour < peakEndHour ? 'peak' : 'off-peak'
}

export function calculateBookingPricing(
  startHour: number,
  durationHours: number,
): BookingPricing {
  const { offPeakRateEgp, peakRateEgp } = CLUB_CONFIG.pricing
  const { depositPercent } = CLUB_CONFIG

  const lines: PriceBreakdownLine[] = []
  let totalEgp = 0

  for (let i = 0; i < durationHours; i++) {
    const h = startHour + i
    const period = getPeriodForHour(h)
    const rate = period === 'peak' ? peakRateEgp : offPeakRateEgp
    totalEgp += rate
    lines.push({
      startHour: h,
      endHour: h + 1,
      label: `${formatHour(h)} – ${formatHour(h + 1)} (${period === 'peak' ? 'Peak' : 'Off-Peak'})`,
      period,
      amountEgp: rate,
    })
  }

  const depositEgp = Math.round((totalEgp * depositPercent) / 100)
  const remainingEgp = totalEgp - depositEgp

  return {
    lines,
    totalEgp,
    depositPercent,
    depositEgp,
    remainingEgp,
  }
}

export function formatEgp(amount: number): string {
  return `${amount.toLocaleString('en-US')} EGP`
}
