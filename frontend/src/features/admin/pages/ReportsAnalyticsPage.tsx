import { BarChart3 } from 'lucide-react'
import { Card } from '../../../components/ui/Card'
import { useLanguage } from '../../../context/language'
import { AdminLayout } from '../components/AdminLayout'

export function ReportsAnalyticsPage() {
  const { lang } = useLanguage()
  const isAr = lang === 'ar'

  const monthlyStats = [
    { label: isAr ? 'إجمالي الإيرادات (تقديري)' : 'Estimated Revenue', value: '48,500 EGP' },
    { label: isAr ? 'إجمالي الحجوزات' : 'Total Bookings', value: '112' },
    { label: isAr ? 'متوسط نسبة الإشغال' : 'Average Occupancy', value: '68%' },
    { label: isAr ? 'معدل الإلغاء' : 'Cancellation Rate', value: '4.5%' },
  ]

  return (
    <AdminLayout
      title={isAr ? 'التقارير والتحليلات' : 'Reports & Analytics'}
      subtitle={isAr ? 'مؤشرات الأداء الشهرية للنادي' : 'Monthly club performance metrics'}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {monthlyStats.map((stat) => (
          <Card key={stat.label} className="flex flex-col gap-2">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {stat.label}
            </span>
            <span dir="ltr" className="font-mono text-headline-sm text-light-primary text-start">
              {stat.value}
            </span>
          </Card>
        ))}
      </div>

      <Card className="flex flex-col items-center justify-center text-center gap-3 py-12">
        <span className="w-12 h-12 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center">
          <BarChart3 className="w-6 h-6" aria-hidden="true" />
        </span>
        <h2 className="font-headline text-title-lg">
          {isAr ? 'الرسوم البيانية التفصيلية' : 'Detailed Revenue Charts'}
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
          {isAr
            ? 'سيتم ربط الرسوم البيانية التفاعلية بالبيانات الحقيقية فور جاهزية الـ Backend.'
            : 'Interactive charts will be wired to live data once the backend API is ready.'}
        </p>
      </Card>
    </AdminLayout>
  )
}
