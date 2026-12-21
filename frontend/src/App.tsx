import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { CustomerFlowProvider } from './context/CustomerFlowContext'
import { LanguageProvider } from './context/LanguageContext'
import { BookingPage } from './pages/BookingPage'
import { BookingTrackingPage } from './pages/BookingTrackingPage'
import { CustomerAccountPage } from './pages/CustomerAccountPage'
import { CustomerDetailsPage } from './pages/CustomerDetailsPage'
import { HomePage } from './pages/HomePage'
import { OtpVerificationPage } from './pages/OtpVerificationPage'
import { PaymentPage } from './pages/PaymentPage'
import { SplashPage } from './pages/SplashPage'
import { UploadProofPage } from './pages/UploadProofPage'

export function App() {
  return (
    <LanguageProvider>
      <CustomerFlowProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<SplashPage />} />
            <Route path="/home" element={<HomePage />} />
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
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </BrowserRouter>
      </CustomerFlowProvider>
    </LanguageProvider>
  )
}

export default App
