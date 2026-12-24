import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Search, SearchX, X } from 'lucide-react'
import { useLanguage } from '../../../context/language'
import { AdminLayout } from '../components/AdminLayout'

interface BookingRow {
  ref: string
  customer: string
  phone: string
  court: string
  date: string
  time: string
  dur: string
  total: number
  deposit: number
  remaining: number
  source: 'Website' | 'WhatsApp' | 'Phone' | 'Walk-in' | 'Admin'
  status: 'confirmed' | 'review' | 'completed' | 'noshow' | 'cancelled'
  payStatus: 'paid_full' | 'deposit' | 'review' | 'refunded'
}

const BOOKINGS_DATA: BookingRow[] = [
  { ref: 'TP-2041', customer: 'كريم عادل', phone: '01012345678', court: 'Court 1', date: '2026-12-16', time: '19:00 – 20:00', dur: '60m', total: 400, deposit: 200, remaining: 200, source: 'Website', status: 'review', payStatus: 'review' },
  { ref: 'TP-2042', customer: 'يوسف طارق', phone: '01122334455', court: 'Court 1', date: '2026-12-16', time: '20:00 – 21:00', dur: '60m', total: 400, deposit: 200, remaining: 200, source: 'WhatsApp', status: 'review', payStatus: 'review' },
  { ref: 'TP-2040', customer: 'أحمد محمود', phone: '01099887766', court: 'Court 1', date: '2026-12-16', time: '17:00 – 19:00', dur: '120m', total: 800, deposit: 400, remaining: 400, source: 'Website', status: 'confirmed', payStatus: 'deposit' },
  { ref: 'TP-2039', customer: 'سلمى حسن', phone: '01233445566', court: 'Court 1', date: '2026-12-16', time: '15:00 – 16:00', dur: '60m', total: 400, deposit: 400, remaining: 0, source: 'Website', status: 'confirmed', payStatus: 'paid_full' },
  { ref: 'TP-2038', customer: 'رامي سمير', phone: '01544556677', court: 'Court 1', date: '2026-12-16', time: '14:00 – 15:00', dur: '60m', total: 350, deposit: 200, remaining: 0, source: 'Phone', status: 'cancelled', payStatus: 'refunded' },
  { ref: 'TP-2035', customer: 'عمر فاروق', phone: '01055667788', court: 'Court 1', date: '2026-12-15', time: '18:00 – 19:00', dur: '60m', total: 400, deposit: 400, remaining: 0, source: 'Walk-in', status: 'completed', payStatus: 'paid_full' },
  { ref: 'TP-2034', customer: 'زياد نبيل', phone: '01166778899', court: 'Court 1', date: '2026-12-15', time: '21:00 – 22:00', dur: '60m', total: 450, deposit: 200, remaining: 250, source: 'Admin', status: 'noshow', payStatus: 'deposit' },
]

export function BookingManagementPage() {
  const navigate = useNavigate()
  const { lang } = useLanguage()
  const isAr = lang === 'ar'
  const [search, setSearch] = useState('')
  const [dateFilter, setDateFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sourceFilter, setSourceFilter] = useState('all')
  const [payFilter, setPayFilter] = useState('all')
  const [selected, setSelected] = useState<BookingRow | null>(null)
  const [showCancelConfirm, setShowCancelConfirm] = useState(false)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return BOOKINGS_DATA.filter((b) => {
      if (q && !b.ref.toLowerCase().includes(q) && !b.customer.toLowerCase().includes(q)) return false
      if (dateFilter !== 'all' && b.date !== dateFilter) return false
      if (statusFilter !== 'all' && b.status !== statusFilter) return false
      if (sourceFilter !== 'all' && b.source !== sourceFilter) return false
      if (payFilter !== 'all' && b.payStatus !== payFilter) return false
      return true
    })
  }, [search, dateFilter, statusFilter, sourceFilter, payFilter])

  const resetFilters = () => {
    setSearch('')
    setDateFilter('all')
    setStatusFilter('all')
    setSourceFilter('all')
    setPayFilter('all')
  }

  const statusBadge = (status: BookingRow['status']) => {
    switch (status) {
      case 'confirmed':
        return { cls: 'bg-light-success-container text-light-on-success-container', label: isAr ? 'مؤكد' : 'Confirmed' }
      case 'review':
        return { cls: 'bg-light-warning-container text-light-on-warning-container', label: isAr ? 'قيد المراجعة' : 'Review' }
      case 'completed':
        return { cls: 'bg-light-primary-container text-light-on-primary-container', label: isAr ? 'مكتمل' : 'Completed' }
      case 'noshow':
        return { cls: 'bg-light-surface-container-high text-light-on-surface-variant', label: isAr ? 'لم يحضر' : 'No-show' }
      case 'cancelled':
        return { cls: 'bg-light-error-container text-light-on-error-container', label: isAr ? 'ملغي' : 'Cancelled' }
    }
  }

  return (
    <AdminLayout title={isAr ? 'إدارة الحجوزات' : 'Booking Management'}>
      {/* Action & Summary Bar */}
      <section className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md">
            {isAr ? 'إجمالي المعروض:' : 'Showing:'}{' '}
            <span dir="ltr" className="font-mono font-bold text-light-primary tabular-nums">{filtered.length}</span>
          </span>
          <span className="px-3 py-1 rounded-full bg-light-warning-container text-light-on-warning-container font-label text-label-md">
            {isAr ? '2 بانتظار المراجعة' : '2 pending review'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => navigate('/owner/bookings/new')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-dark cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{isAr ? 'إنشاء حجز يدوي' : 'Create Manual Booking'}</span>
        </button>
      </section>

      {/* Search & Filters Card */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
          <div className="xl:col-span-2 flex flex-col gap-1">
            <label htmlFor="bk-search" className="font-label text-label-sm text-light-on-surface-variant">
              {isAr ? 'بحث بالمرجع أو العميل' : 'Search by ref or customer'}
            </label>
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-light-on-surface-variant absolute start-3 pointer-events-none" aria-hidden="true" />
              <input
                id="bk-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isAr ? 'مثال: TP-2041 أو أحمد' : 'e.g. TP-2041 or Ahmed'}
                className="w-full ps-9 pe-3 py-2 rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="bk-date" className="font-label text-label-sm text-light-on-surface-variant">
              {isAr ? 'نطاق التاريخ' : 'Date range'}
            </label>
            <select
              id="bk-date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md"
            >
              <option value="all">{isAr ? 'كل التواريخ' : 'All dates'}</option>
              <option value="2026-12-16">{isAr ? 'اليوم (16 ديسمبر)' : 'Today (Dec 16)'}</option>
              <option value="2026-12-15">{isAr ? 'أمس (15 ديسمبر)' : 'Yesterday (Dec 15)'}</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="bk-status" className="font-label text-label-sm text-light-on-surface-variant">
              {isAr ? 'حالة الحجز' : 'Status'}
            </label>
            <select
              id="bk-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md"
            >
              <option value="all">{isAr ? 'كل الحالات' : 'All statuses'}</option>
              <option value="confirmed">{isAr ? 'مؤكد' : 'Confirmed'}</option>
              <option value="review">{isAr ? 'قيد المراجعة' : 'Review'}</option>
              <option value="completed">{isAr ? 'مكتمل' : 'Completed'}</option>
              <option value="noshow">{isAr ? 'لم يحضر' : 'No-show'}</option>
              <option value="cancelled">{isAr ? 'ملغي' : 'Cancelled'}</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="bk-source" className="font-label text-label-sm text-light-on-surface-variant">
              {isAr ? 'مصدر الحجز' : 'Source'}
            </label>
            <select
              id="bk-source"
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md"
            >
              <option value="all">{isAr ? 'كل المصادر' : 'All sources'}</option>
              <option value="Website">Website</option>
              <option value="WhatsApp">WhatsApp</option>
              <option value="Phone">Phone</option>
              <option value="Walk-in">Walk-in</option>
              <option value="Admin">Admin / Staff</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-light-outline-variant/60">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">{isAr ? 'حالة الدفع:' : 'Payment:'}</span>
            {[
              { key: 'all', label: isAr ? 'الكل' : 'All' },
              { key: 'paid_full', label: isAr ? 'مدفوع بالكامل' : 'Paid full' },
              { key: 'deposit', label: isAr ? 'عربون مدفوع' : 'Deposit' },
              { key: 'review', label: isAr ? 'قيد المراجعة' : 'Review' },
              { key: 'refunded', label: isAr ? 'مسترد' : 'Refunded' },
            ].map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => setPayFilter(chip.key)}
                className={`px-3 py-1 rounded-full font-label text-label-sm cursor-pointer ${
                  payFilter === chip.key
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
          >
            {isAr ? 'إعادة ضبط الفلاتر' : 'Reset filters'}
          </button>
        </div>
      </section>

      {filtered.length === 0 ? (
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-12 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-14 h-14 rounded-full bg-light-surface-container flex items-center justify-center text-light-primary">
            <SearchX className="w-7 h-7" aria-hidden="true" />
          </div>
          <h2 className="font-headline text-title-lg">{isAr ? 'لا توجد حجوزات مطابقة' : 'No matching bookings'}</h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            {isAr ? 'جرّب تغيير فلاتر البحث أو إعادة ضبطها لعرض جميع الحجوزات المسجلة.' : 'Try changing or resetting filters to view all bookings.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
          >
            {isAr ? 'إعادة ضبط الفلاتر' : 'Reset filters'}
          </button>
        </section>
      ) : (
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse min-w-[920px]">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant text-label-md font-label text-light-on-surface-variant">
                  <th className="py-3 px-3 text-start">{isAr ? 'المرجع' : 'Ref'}</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'العميل' : 'Customer'}</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'الملعب' : 'Court'}</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'التاريخ والوقت' : 'Date & Time'}</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'الإجمالي' : 'Total'}</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'العربون' : 'Deposit'}</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'المتبقي' : 'Remaining'}</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'المصدر' : 'Source'}</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'الحالة' : 'Status'}</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'إجراءات' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/60 font-body text-body-sm">
                {filtered.map((b) => {
                  const badge = statusBadge(b.status)
                  return (
                    <tr key={b.ref} className="hover:bg-light-surface-container-low/50">
                      <td dir="ltr" className="py-3 px-3 font-mono font-semibold text-light-primary text-start">#{b.ref}</td>
                      <td className="py-3 px-3 font-semibold">{b.customer}</td>
                      <td className="py-3 px-3">{b.court}</td>
                      <td dir="ltr" className="py-3 px-3 font-mono text-start">{b.date} • {b.time}</td>
                      <td dir="ltr" className="py-3 px-3 font-mono text-start">{b.total} EGP</td>
                      <td dir="ltr" className="py-3 px-3 font-mono text-start">{b.deposit} EGP</td>
                      <td dir="ltr" className="py-3 px-3 font-mono text-start">{b.remaining} EGP</td>
                      <td className="py-3 px-3">{b.source}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded-full font-label text-label-sm ${badge.cls}`}>{badge.label}</span>
                      </td>
                      <td className="py-3 px-3">
                        <button
                          type="button"
                          onClick={() => setSelected(b)}
                          className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
                        >
                          {isAr ? 'التفاصيل' : 'Details'}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Booking Details Modal */}
      {selected && !showCancelConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-secondary/40">
          <div className="w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col gap-4">
            <header className="flex items-center justify-between border-b border-light-outline-variant pb-3">
              <div>
                <h2 className="font-headline text-title-lg">{isAr ? 'تفاصيل الحجز' : 'Booking Details'}</h2>
                <span dir="ltr" className="font-mono text-label-md text-light-primary">#{selected.ref}</span>
              </div>
              <button
                type="button"
                aria-label={isAr ? 'إغلاق' : 'Close'}
                onClick={() => setSelected(null)}
                className="w-9 h-9 rounded-md flex items-center justify-center hover:bg-light-surface-container-low cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>
            <div className="grid grid-cols-2 gap-3 font-body text-body-sm">
              <div><span className="text-light-on-surface-variant block">{isAr ? 'العميل' : 'Customer'}</span><strong>{selected.customer}</strong></div>
              <div><span className="text-light-on-surface-variant block">{isAr ? 'الموبايل' : 'Phone'}</span><strong dir="ltr" className="font-mono">{selected.phone}</strong></div>
              <div><span className="text-light-on-surface-variant block">{isAr ? 'الموعد' : 'Schedule'}</span><strong dir="ltr" className="font-mono">{selected.date} • {selected.time}</strong></div>
              <div><span className="text-light-on-surface-variant block">{isAr ? 'المصدر' : 'Source'}</span><strong>{selected.source}</strong></div>
              <div><span className="text-light-on-surface-variant block">{isAr ? 'العربون' : 'Deposit'}</span><strong dir="ltr" className="font-mono">{selected.deposit} EGP</strong></div>
              <div><span className="text-light-on-surface-variant block">{isAr ? 'المتبقي' : 'Remaining'}</span><strong dir="ltr" className="font-mono">{selected.remaining} EGP</strong></div>
            </div>
            <footer className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-light-outline-variant">
              <button type="button" onClick={() => setSelected(null)} className="px-3 py-2 rounded-md border border-light-outline-variant font-label text-label-md cursor-pointer">
                {isAr ? 'إغلاق' : 'Close'}
              </button>
              <button
                type="button"
                onClick={() => setShowCancelConfirm(true)}
                className="px-3 py-2 rounded-md bg-light-error text-light-on-error font-label text-label-md cursor-pointer"
              >
                {isAr ? 'إلغاء الحجز' : 'Cancel Booking'}
              </button>
            </footer>
          </div>
        </div>
      )}

      {selected && showCancelConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-secondary/40">
          <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-error/40 rounded-lg p-6 flex flex-col gap-4">
            <h2 className="font-headline text-title-lg">{isAr ? 'تأكيد إلغاء الحجز' : 'Confirm Cancellation'}</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {isAr ? `هل أنت متأكد من إلغاء الحجز #${selected.ref}؟` : `Are you sure you want to cancel #${selected.ref}?`}
            </p>
            <div className="p-3 rounded-md bg-light-warning-container/60 border border-light-warning/30 font-body text-body-sm text-light-on-warning-container">
              {isAr
                ? 'سياسة الإلغاء المفعّلة: الإلغاء قبل الموعد بـ 24 ساعة يستحق استرداد كامل العربون.'
                : 'Policy: Cancellations 24h+ prior receive a full deposit refund.'}
            </div>
            <div className="flex items-center justify-end gap-2">
              <button type="button" onClick={() => setShowCancelConfirm(false)} className="px-4 py-2 rounded-md border border-light-outline-variant font-label text-label-md cursor-pointer">
                {isAr ? 'تراجع' : 'Keep'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCancelConfirm(false)
                  setSelected(null)
                }}
                className="px-4 py-2 rounded-md bg-light-error text-light-on-error font-label text-label-md cursor-pointer"
              >
                {isAr ? 'تأكيد الإلغاء (معاينة)' : 'Confirm Cancel (Preview)'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
