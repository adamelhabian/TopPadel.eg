import { Badge } from '../../../components/ui/Badge'
import { Card } from '../../../components/ui/Card'
import { useLanguage } from '../../../context/language'
import { AdminLayout } from '../components/AdminLayout'
import { mockCustomers } from '../mockData'

export function CustomerManagementPage() {
  const { lang } = useLanguage()
  const isAr = lang === 'ar'

  return (
    <AdminLayout
      title={isAr ? 'إدارة العملاء' : 'Customer Management'}
      subtitle={isAr ? 'قائمة عملاء النادي وسجل حجوزاتهم' : 'Registered players and booking activity'}
    >
      <Card className="overflow-x-auto">
        <table className="w-full text-start border-collapse min-w-[680px]">
          <thead>
            <tr className="border-b border-light-outline-variant text-light-on-surface-variant font-label text-label-sm">
              <th className="py-2.5 text-start">{isAr ? 'الاسم' : 'Name'}</th>
              <th className="py-2.5 text-start">{isAr ? 'الموبايل' : 'Phone'}</th>
              <th className="py-2.5 text-start">{isAr ? 'الحجوزات' : 'Bookings'}</th>
              <th className="py-2.5 text-start">{isAr ? 'إجمالي الإنفاق' : 'Total Spent'}</th>
              <th className="py-2.5 text-start">{isAr ? 'آخر حجز' : 'Last Booking'}</th>
              <th className="py-2.5 text-start">{isAr ? 'الحالة' : 'Status'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/60 font-body text-body-sm">
            {mockCustomers.map((customer) => (
              <tr key={customer.id}>
                <td className="py-3 font-medium">{customer.name}</td>
                <td dir="ltr" className="py-3 font-mono text-start">{customer.phone}</td>
                <td dir="ltr" className="py-3 font-mono text-start">{customer.totalBookings}</td>
                <td dir="ltr" className="py-3 font-mono text-start">{customer.totalSpentEgp} EGP</td>
                <td dir="ltr" className="py-3 font-mono text-start">{customer.lastBookingDate}</td>
                <td className="py-3">
                  <Badge variant={customer.status === 'active' ? 'success' : 'error'}>
                    {customer.status === 'active'
                      ? isAr ? 'نشط' : 'Active'
                      : isAr ? 'محظور' : 'Blocked'}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AdminLayout>
  )
}
