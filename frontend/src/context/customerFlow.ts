import { createContext, useContext } from 'react'
import type {
  BookingDraft,
  BookingRecord,
  CustomerProfile,
  PaymentMethod,
  PaymentRecord,
} from '../types/customer'

export interface CustomerFlowContextValue {
  customer: CustomerProfile | null
  draft: BookingDraft
  bookings: BookingRecord[]
  payments: PaymentRecord[]
  activeBookingId: string | null
  setPendingCustomer: (profile: Omit<CustomerProfile, 'verified'>) => void
  markCustomerVerified: () => void
  signOut: () => void
  updateDraft: (patch: Partial<BookingDraft>) => void
  startOrRefreshHold: () => void
  clearHold: () => void
  setPaymentMethod: (method: PaymentMethod) => void
  setTransactionRef: (ref: string) => void
  setReceipt: (fileName: string | null, previewUrl: string | null) => void
  addSubmittedBooking: (booking: BookingRecord, payment: PaymentRecord) => void
  setActiveBookingId: (id: string | null) => void
}

export const CustomerFlowContext = createContext<
  CustomerFlowContextValue | undefined
>(undefined)

export function useCustomerFlow(): CustomerFlowContextValue {
  const ctx = useContext(CustomerFlowContext)
  if (!ctx) {
    throw new Error('useCustomerFlow must be used within CustomerFlowProvider')
  }
  return ctx
}
