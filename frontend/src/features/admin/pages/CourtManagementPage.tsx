import { useState } from 'react'
import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { useLanguage } from '../../../context/language'
import { AdminLayout } from '../components/AdminLayout'
import { mockCourts } from '../mockData'

export function CourtManagementPage() {
  const { lang } = useLanguage()
  const isAr = lang === 'ar'
  const [courts, setCourts] = useState(mockCourts)

  const toggleStatus = (id: string) => {
    setCourts((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === 'active' ? 'maintenance' : 'active' }
          : c
      )
    )
  }

  return (
    <AdminLayout
      title={isAr ? 'إدارة الملاعب' : 'Court Management'}
      subtitle={isAr ? 'حالة الملاعب، النوع، والأسعار الأساسية' : 'Manage court availability, specs, and rates'}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {courts.map((court) => (
          <Card key={court.id} className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-headline text-title-lg">{court.name}</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {court.type} • {court.surface}
                </p>
              </div>
              <Badge variant={court.status === 'active' ? 'success' : 'warning'}>
                {court.status === 'active'
                  ? isAr ? 'نشط' : 'Active'
                  : isAr ? 'صيانة' : 'Maintenance'}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-3 p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant/60 font-body text-body-sm">
              <div>
                <span className="text-light-on-surface-variant block">
                  {isAr ? 'نهار (Off-Peak)' : 'Off-Peak'}
                </span>
                <span dir="ltr" className="font-mono font-semibold inline-block">
                  {court.hourlyOffPeak} EGP/hr
                </span>
              </div>
              <div>
                <span className="text-light-on-surface-variant block">
                  {isAr ? 'ذروة (Peak)' : 'Peak'}
                </span>
                <span dir="ltr" className="font-mono font-semibold inline-block">
                  {court.hourlyPeak} EGP/hr
                </span>
              </div>
            </div>

            <Button
              type="button"
              variant="secondary"
              size="compact"
              onClick={() => toggleStatus(court.id)}
            >
              {court.status === 'active'
                ? isAr ? 'تحويل لوضع الصيانة' : 'Set to Maintenance'
                : isAr ? 'تفعيل الملعب' : 'Activate Court'}
            </Button>
          </Card>
        ))}
      </div>
    </AdminLayout>
  )
}
