import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { CustomerFlowProvider } from './context/CustomerFlowContext'
import { LanguageProvider } from './context/LanguageContext'
import { BookingPage } from './pages/BookingPage'
import { BookingTrackingPage } from './pages/BookingTrackingPage'
import { CustomerAccountPage } from './pages/CustomerAccountPage'
import { CustomerDetailsPage } from './pages/CustomerDetailsPage'
import { HomePage } from './pages/HomePage'
import { LearnPadelPage } from './pages/LearnPadelPage'
import { OtpVerificationPage } from './pages/OtpVerificationPage'
import { PaymentPage } from './pages/PaymentPage'
import { SplashPage } from './pages/SplashPage'
import { UploadProofPage } from './pages/UploadProofPage'
import { AdminLoginPage } from './features/admin/pages/AdminLoginPage'
import { AdminMfaPage } from './features/admin/pages/AdminMfaPage'
import { AdminOverviewPage } from './features/admin/pages/AdminOverviewPage'
import { BookingManagementPage } from './features/admin/pages/BookingManagementPage'
import { ManualBookingPage } from './features/admin/pages/ManualBookingPage'
import { CalendarSchedulePage } from './features/admin/pages/CalendarSchedulePage'
import { PaymentVerificationPage } from './features/admin/pages/PaymentVerificationPage'
import { PricingHoursPage } from './features/admin/pages/PricingHoursPage'
import { CourtManagementPage } from './features/admin/pages/CourtManagementPage'
import { CustomerManagementPage } from './features/admin/pages/CustomerManagementPage'
import { ReportsAnalyticsPage } from './features/admin/pages/ReportsAnalyticsPage'
import { AutomatedDailyReportsPage } from './features/admin/pages/AutomatedDailyReportsPage'
import { OptionalModulesPage } from './features/admin/pages/OptionalModulesPage'
import { AdminSettingsPage } from './features/admin/pages/AdminSettingsPage'

export function App() {
  return (
    <LanguageProvider>
      <CustomerFlowProvider>
        <BrowserRouter>
          <Routes>
            {/* Customer public & booking flow routes */}
            <Route path="/" element={<SplashPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/learn-padel" element={<LearnPadelPage />} />
            <Route path="/details" element={<CustomerDetailsPage />} />
            <Route path="/verify-otp" element={<OtpVerificationPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/upload-proof" element={<UploadProofPage />} />
            <Route path="/tracking" element={<BookingTrackingPage />} />
            <Route
              path="/tracking/:bookingId"
              element={<BookingTrackingPage />}
            />
            <Route path="/account" element={<CustomerAccountPage />} />

            {/* Admin routes (A5 intentionally excluded) */}
            <Route path="/owner/login" element={<AdminLoginPage />} />
            <Route path="/owner/mfa" element={<AdminMfaPage />} />
            <Route path="/owner" element={<AdminOverviewPage />} />
            <Route path="/owner/bookings" element={<BookingManagementPage />} />
            <Route path="/owner/bookings/new" element={<ManualBookingPage />} />
            <Route path="/owner/calendar" element={<CalendarSchedulePage />} />
            <Route path="/owner/payments" element={<PaymentVerificationPage />} />
            <Route path="/owner/pricing" element={<PricingHoursPage />} />
            <Route path="/owner/courts" element={<CourtManagementPage />} />
            <Route path="/owner/customers" element={<CustomerManagementPage />} />
            <Route path="/owner/reports" element={<ReportsAnalyticsPage />} />
            <Route path="/owner/daily-reports" element={<AutomatedDailyReportsPage />} />
            <Route path="/owner/modules" element={<OptionalModulesPage />} />
            <Route path="/owner/settings" element={<AdminSettingsPage />} />

            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </BrowserRouter>
      </CustomerFlowProvider>
    </LanguageProvider>
  )
}

export default App
