import { useState } from 'react'
import { FileText } from 'lucide-react'
import { Alert } from '../../../components/ui/Alert'
import { Badge } from '../../../components/ui/Badge'
import { Card } from '../../../components/ui/Card'
import { useLanguage } from '../../../context/language'
import { AdminLayout } from '../components/AdminLayout'

export function AutomatedDailyReportsPage() {
  const { lang } = useLanguage()
  const isAr = lang === 'ar'
  const [enabled, setEnabled] = useState(true)

  const recentReports = [
    { date: '2026-12-23', bookings: 11, revenue: '4,650 EGP', status: 'sent' },
    { date: '2026-12-22', bookings: 9, revenue: '3,800 EGP', status: 'sent' },
    { date: '2026-12-21', bookings: 13, revenue: '5,400 EGP', status: 'sent' },
  ]

  return (
    <AdminLayout
      title={isAr ? 'التقارير اليومية التلقائية' : 'Automated Daily Reports'}
      subtitle={isAr ? 'إرسال ملخص يومي لإدارة النادي' : 'Daily summary delivery settings and history'}
    >
      <Card className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-md bg-light-primary-container text-light-on-primary-container flex items-center justify-center">
            <FileText className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-headline text-title-md">
              {isAr ? 'التقرير اليومي التلقائي (23:59)' : 'Daily Summary Dispatch (23:59)'}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {isAr ? 'يرسل عبر البريد الإلكتروني أو واتساب للمالك.' : 'Sent to the owner via email or WhatsApp.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setEnabled((prev) => !prev)}
          className={`px-4 py-2 rounded-full font-label text-label-md border cursor-pointer transition-colors ${
            enabled
              ? 'bg-light-primary text-light-on-primary border-light-primary'
              : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant'
          }`}
        >
          {enabled ? (isAr ? 'مفعّل' : 'Enabled') : isAr ? 'متوقف' : 'Disabled'}
        </button>
      </Card>

      <Alert variant="info">
        {isAr
          ? 'الإرسال التلقائي سيعمل بعد ربط الـ Backend ومزود البريد/الواتساب.'
          : 'Automated dispatch will activate after backend and notification provider integration.'}
      </Alert>

      <Card className="overflow-x-auto">
        <table className="w-full text-start border-collapse min-w-[480px]">
          <thead>
            <tr className="border-b border-light-outline-variant text-light-on-surface-variant font-label text-label-sm">
              <th className="py-2.5 text-start">{isAr ? 'التاريخ' : 'Date'}</th>
              <th className="py-2.5 text-start">{isAr ? 'الحجوزات' : 'Bookings'}</th>
              <th className="py-2.5 text-start">{isAr ? 'الإيراد' : 'Revenue'}</th>
              <th className="py-2.5 text-start">{isAr ? 'الحالة' : 'Status'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/60 font-body text-body-sm">
            {recentReports.map((r) => (
              <tr key={r.date}>
                <td dir="ltr" className="py-3 font-mono text-start">{r.date}</td>
                <td dir="ltr" className="py-3 font-mono text-start">{r.bookings}</td>
                <td dir="ltr" className="py-3 font-mono text-start">{r.revenue}</td>
                <td className="py-3">
                  <Badge variant="success">{isAr ? 'تم الإرسال' : 'Sent'}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AdminLayout>
  )
}
