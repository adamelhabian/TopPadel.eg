// Frontend-only auth helpers for Egyptian mobile validation, masking, and mock SMS OTP.
import type { CustomerProfile } from '../types/customer'

export interface SendOtpResult {
  success: boolean
  expiresInSeconds: number
  error?: string
}

export interface VerifyOtpResult {
  success: boolean
  error?: 'invalid' | 'expired'
}

const EGYPTIAN_MOBILE_REGEX = /^01[0125][0-9]{8}$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function normalizePhoneDigits(value: string): string {
  return value.replace(/\D/g, '').slice(0, 11)
}

export function isValidEgyptianMobile(phone: string): boolean {
  return EGYPTIAN_MOBILE_REGEX.test(normalizePhoneDigits(phone))
}

export function isValidOptionalEmail(email: string): boolean {
  const trimmed = email.trim()
  if (!trimmed) return true
  return EMAIL_REGEX.test(trimmed)
}

export function toInternationalPhone(localPhone: string): string {
  const digits = normalizePhoneDigits(localPhone)
  return digits.startsWith('0') ? `+20${digits.slice(1)}` : `+20${digits}`
}

export function maskLocalPhone(localPhone: string): string {
  const digits = normalizePhoneDigits(localPhone)
  if (digits.length !== 11) return localPhone
  return `+20 ${digits.slice(1, 3)}****${digits.slice(-4)}`
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

/**
 * Mock SMS OTP service abstracted for future backend integration.
 */
export async function sendOtpCode(
  profile: Omit<CustomerProfile, 'verified'>,
): Promise<SendOtpResult> {
  await delay(650)
  if (!isValidEgyptianMobile(profile.phone)) {
    return { success: false, expiresInSeconds: 0, error: 'invalid_phone' }
  }
  return {
    success: true,
    expiresInSeconds: 300,
  }
}

/**
 * Mock OTP verification. Enter any 6 digits to verify; "000000" simulates an invalid/expired code.
 */
export async function verifyOtpCode(
  _localPhone: string,
  code: string,
): Promise<VerifyOtpResult> {
  await delay(650)
  const clean = code.replace(/\D/g, '')
  if (clean.length !== 6 || clean === '000000') {
    return { success: false, error: 'invalid' }
  }
  return { success: true }
}
