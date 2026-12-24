// Manages customer registration, OTP verification, booking draft, and 10-minute hold state in sessionStorage.
import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { CLUB_CONFIG } from '../config/clubConfig'
import {
  createInitialMockBookings,
  formatIsoDate,
} from '../services/bookingService'
import type {
  BookingDraft,
  BookingRecord,
  CustomerProfile,
  PaymentMethod,
  PaymentRecord,
} from '../types/customer'
import { CustomerFlowContext } from './customerFlow'

const STORAGE_KEY = 'toppadel_customer_flow_v1'

interface PersistedState {
  customer: CustomerProfile | null
  draft: Omit<BookingDraft, 'receiptPreviewUrl'>
  bookings: BookingRecord[]
  payments: PaymentRecord[]
  activeBookingId: string | null
}

function createDefaultDraft(): BookingDraft {
  return {
    date: formatIsoDate(new Date()),
    courtId: CLUB_CONFIG.courts[0]?.id ?? 'court-1',
    startHour: 17,
    durationHours: 2,
    holdExpiresAt: null,
    paymentMethod: 'instapay',
    transactionRef: '',
    receiptFileName: null,
    receiptPreviewUrl: null,
  }
}

function loadInitialState(): {
  customer: CustomerProfile | null
  draft: BookingDraft
  bookings: BookingRecord[]
  payments: PaymentRecord[]
  activeBookingId: string | null
} {
  const defaults = createInitialMockBookings()
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return {
        customer: null,
        draft: createDefaultDraft(),
        bookings: defaults.bookings,
        payments: defaults.payments,
        activeBookingId: defaults.bookings[0]?.id ?? null,
      }
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>
    return {
      customer: parsed.customer ?? null,
      draft: {
        ...createDefaultDraft(),
        ...(parsed.draft ?? {}),
        receiptPreviewUrl: null,
      },
      bookings:
        Array.isArray(parsed.bookings) && parsed.bookings.length > 0
          ? parsed.bookings
          : defaults.bookings,
      payments:
        Array.isArray(parsed.payments) && parsed.payments.length > 0
          ? parsed.payments
          : defaults.payments,
      activeBookingId:
        parsed.activeBookingId ?? defaults.bookings[0]?.id ?? null,
    }
  } catch {
    return {
      customer: null,
      draft: createDefaultDraft(),
      bookings: defaults.bookings,
      payments: defaults.payments,
      activeBookingId: defaults.bookings[0]?.id ?? null,
    }
  }
}

export function CustomerFlowProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(loadInitialState)
  const [customer, setCustomer] = useState<CustomerProfile | null>(
    initial.customer,
  )
  const [draft, setDraft] = useState<BookingDraft>(initial.draft)
  const [bookings, setBookings] = useState<BookingRecord[]>(initial.bookings)
  const [payments, setPayments] = useState<PaymentRecord[]>(initial.payments)
  const [activeBookingId, setActiveBookingId] = useState<string | null>(
    initial.activeBookingId,
  )

  useEffect(() => {
    try {
      const toPersist: PersistedState = {
        customer,
        draft: {
          date: draft.date,
          courtId: draft.courtId,
          startHour: draft.startHour,
          durationHours: draft.durationHours,
          holdExpiresAt: draft.holdExpiresAt,
          paymentMethod: draft.paymentMethod,
          transactionRef: draft.transactionRef,
          receiptFileName: draft.receiptFileName,
        },
        bookings,
        payments,
        activeBookingId,
      }
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(toPersist))
    } catch {
      // Ignore storage quota errors
    }
  }, [customer, draft, bookings, payments, activeBookingId])

  const setPendingCustomer = useCallback(
    (profile: Omit<CustomerProfile, 'verified'>) => {
      setCustomer({
        fullName: profile.fullName.trim(),
        phone: profile.phone,
        email: profile.email?.trim() || undefined,
        verified: false,
      })
    },
    [],
  )

  const markCustomerVerified = useCallback(() => {
    setCustomer((prev) => (prev ? { ...prev, verified: true } : null))
  }, [])

  const signOut = useCallback(() => {
    setCustomer(null)
    setDraft(createDefaultDraft())
    try {
      sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage errors
    }
  }, [])

  const updateDraft = useCallback((patch: Partial<BookingDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }))
  }, [])

  const startOrRefreshHold = useCallback(() => {
    setDraft((prev) => {
      if (prev.holdExpiresAt && prev.holdExpiresAt > Date.now()) {
        return prev
      }
      return {
        ...prev,
        holdExpiresAt: Date.now() + CLUB_CONFIG.holdDurationMinutes * 60 * 1000,
      }
    })
  }, [])

  const clearHold = useCallback(() => {
    setDraft((prev) => ({ ...prev, holdExpiresAt: null }))
  }, [])

  const setPaymentMethod = useCallback((method: PaymentMethod) => {
    setDraft((prev) => ({ ...prev, paymentMethod: method }))
  }, [])

  const setTransactionRef = useCallback((ref: string) => {
    setDraft((prev) => ({ ...prev, transactionRef: ref }))
  }, [])

  const setReceipt = useCallback(
    (fileName: string | null, previewUrl: string | null) => {
      setDraft((prev) => {
        if (
          prev.receiptPreviewUrl &&
          prev.receiptPreviewUrl !== previewUrl &&
          prev.receiptPreviewUrl.startsWith('blob:')
        ) {
          URL.revokeObjectURL(prev.receiptPreviewUrl)
        }
        return {
          ...prev,
          receiptFileName: fileName,
          receiptPreviewUrl: previewUrl,
        }
      })
    },
    [],
  )

  const addSubmittedBooking = useCallback(
    (booking: BookingRecord, payment: PaymentRecord) => {
      setBookings((prev) => [booking, ...prev])
      setPayments((prev) => [payment, ...prev])
      setActiveBookingId(booking.id)
      setDraft((prev) => {
        if (
          prev.receiptPreviewUrl &&
          prev.receiptPreviewUrl.startsWith('blob:')
        ) {
          URL.revokeObjectURL(prev.receiptPreviewUrl)
        }
        return {
          ...prev,
          holdExpiresAt: null,
          transactionRef: '',
          receiptFileName: null,
          receiptPreviewUrl: null,
        }
      })
    },
    [],
  )

  return (
    <CustomerFlowContext.Provider
      value={{
        customer,
        draft,
        bookings,
        payments,
        activeBookingId,
        setPendingCustomer,
        markCustomerVerified,
        signOut,
        updateDraft,
        startOrRefreshHold,
        clearHold,
        setPaymentMethod,
        setTransactionRef,
        setReceipt,
        addSubmittedBooking,
        setActiveBookingId,
      }}
    >
      {children}
    </CustomerFlowContext.Provider>
  )
}
