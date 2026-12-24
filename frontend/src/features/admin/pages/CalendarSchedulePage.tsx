import { useState } from 'react'
import { Ban, ChevronLeft, ChevronRight, Plus, Wrench } from 'lucide-react'
import { useLanguage } from '../../../context/language'
import { AdminLayout } from '../components/AdminLayout'

export function CalendarSchedulePage() {
  const { lang } = useLanguage()
  const isAr = lang === 'ar'
  const [view, setView] = useState<'day' | 'week' | 'month'>('day')
  const [multiCourt, setMultiCourt] = useState(false)

  const slots = [
    { time: '14:00 – 15:00', court1: { state: 'available', label: isAr ? 'متاح' : 'Available' }, court2: { state: 'available', label: isAr ? 'متاح' : 'Available' } },
    { time: '15:00 – 16:00', court1: { state: 'confirmed', label: isAr ? 'مؤكد • سلمى حسن' : 'Confirmed • Salma' }, court2: { state: 'available', label: isAr ? 'متاح' : 'Available' } },
    { time: '16:00 – 17:00', court1: { state: 'confirmed', label: isAr ? 'مؤكد • عمر فاروق' : 'Confirmed • Omar' }, court2: { state: 'completed', label: isAr ? 'مكتمل • كريم' : 'Completed • Karim' } },
    { time: '17:00 – 19:00', court1: { state: 'confirmed', label: isAr ? 'مؤكد • أحمد محمود (120 د)' : 'Confirmed • Ahmed (120m)' }, court2: { state: 'available', label: isAr ? 'متاح' : 'Available' } },
    { time: '19:00 – 20:00', court1: { state: 'review', label: isAr ? 'مراجعة الدفع • كريم عادل' : 'Payment Review • Karim' }, court2: { state: 'hold', label: isAr ? 'حجز مؤقت • 08:12' : 'Temporary Hold • 08:12' } },
    { time: '20:00 – 21:00', court1: { state: 'review', label: isAr ? 'مراجعة الدفع • يوسف طارق' : 'Payment Review • Youssef' }, court2: { state: 'available', label: isAr ? 'متاح' : 'Available' } },
    { time: '21:00 – 22:00', court1: { state: 'confirmed', label: isAr ? 'مؤكد • طارق نبيل' : 'Confirmed • Tarek' }, court2: { state: 'blocked', label: isAr ? 'صيانة الإضاءة' : 'Lighting maintenance' } },
  ]

  const slotTone = (state: string) => {
    switch (state) {
      case 'confirmed':
        return 'bg-light-success-container text-light-on-success-container border-light-success/40'
      case 'review':
        return 'bg-light-warning-container text-light-on-warning-container border-light-warning/40'
      case 'hold':
        return 'bg-light-secondary-container text-light-on-secondary-container border-light-primary/30'
      case 'completed':
        return 'bg-light-primary-container text-light-on-primary-container border-light-primary/30'
      case 'blocked':
        return 'bg-light-error-container text-light-on-error-container border-light-error/30'
      default:
        return 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant/60'
    }
  }

  return (
    <AdminLayout title={isAr ? 'جدول الملعب والتقويم' : 'Court Calendar & Schedule'}>
      {/* Toolbar */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-md border border-light-outline-variant bg-light-surface-container-low p-1 gap-1">
              {(['day', 'week', 'month'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setView(v)}
                  className={`px-3 py-1 rounded-sm font-label text-label-md cursor-pointer ${
                    view === v ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-lowest text-light-on-surface'
                  }`}
                >
                  {v === 'day' ? (isAr ? 'يومي' : 'Day') : v === 'week' ? (isAr ? 'أسبوعي' : 'Week') : isAr ? 'شهري' : 'Month'}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button type="button" className="w-9 h-9 rounded-md border border-light-outline-variant flex items-center justify-center hover:bg-light-surface-container-low cursor-pointer">
                <ChevronRight className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" aria-hidden="true" />
              </button>
              <span className="px-3 font-headline text-title-md">
                {isAr ? 'الأربعاء، 16 ديسمبر 2026' : 'Wednesday, Dec 16, 2026'}
              </span>
              <button type="button" className="w-9 h-9 rounded-md border border-light-outline-variant flex items-center justify-center hover:bg-light-surface-container-low cursor-pointer">
                <ChevronLeft className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={multiCourt ? 'multi' : 'single'}
              onChange={(e) => setMultiCourt(e.target.value === 'multi')}
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface font-label text-label-md"
            >
              <option value="single">{isAr ? 'Court 1 (الملعب الحالي)' : 'Court 1 (Default)'}</option>
              <option value="multi">{isAr ? 'معاينة تعدد الملاعب (Court 1 + 2)' : 'Multi-court (Court 1 + 2)'}</option>
            </select>
            <button type="button" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-light-outline-variant font-label text-label-md cursor-pointer">
              <Ban className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? 'حظر فترة' : 'Block Slot'}</span>
            </button>
            <button type="button" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-light-warning/40 bg-light-warning-container/60 text-light-on-warning-container font-label text-label-md cursor-pointer">
              <Wrench className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? 'إضافة صيانة' : 'Maintenance'}</span>
            </button>
            <button type="button" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer">
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? 'إنشاء حجز' : 'New Booking'}</span>
            </button>
          </div>
        </div>

        {/* 6-State Legend */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-light-outline-variant/60 font-label text-label-sm">
          <span className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant">{isAr ? 'متاح' : 'Available'}</span>
          <span className="px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container">{isAr ? 'حجز مؤقت' : 'Hold'}</span>
          <span className="px-2.5 py-1 rounded-full bg-light-warning-container text-light-on-warning-container">{isAr ? 'مراجعة الدفع' : 'Review'}</span>
          <span className="px-2.5 py-1 rounded-full bg-light-success-container text-light-on-success-container">{isAr ? 'مؤكد' : 'Confirmed'}</span>
          <span className="px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container">{isAr ? 'مكتمل' : 'Completed'}</span>
          <span className="px-2.5 py-1 rounded-full bg-light-error-container text-light-on-error-container">{isAr ? 'محظور / صيانة' : 'Blocked / Maint.'}</span>
        </div>
      </section>

      {view === 'day' && (
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 overflow-x-auto">
          <table className="w-full border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b border-light-outline-variant text-label-md font-label text-light-on-surface-variant">
                <th className="py-2.5 px-3 text-start w-40">{isAr ? 'الوقت' : 'Time'}</th>
                <th className="py-2.5 px-3 text-start">Court 1</th>
                {multiCourt && <th className="py-2.5 px-3 text-start">Court 2</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60">
              {slots.map((s) => (
                <tr key={s.time}>
                  <td dir="ltr" className="py-2.5 px-3 font-mono text-body-sm text-start">{s.time}</td>
                  <td className="py-2 px-3">
                    <div className={`px-3 py-2 rounded-md border font-label text-label-sm ${slotTone(s.court1.state)}`}>
                      {s.court1.label}
                    </div>
                  </td>
                  {multiCourt && (
                    <td className="py-2 px-3">
                      <div className={`px-3 py-2 rounded-md border font-label text-label-sm ${slotTone(s.court2.state)}`}>
                        {s.court2.label}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {view === 'week' && (
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 overflow-x-auto">
          <h2 className="font-headline text-title-lg mb-3">{isAr ? 'الجدول الأسبوعي — Court 1 (13 – 19 ديسمبر)' : 'Weekly Schedule — Court 1 (Dec 13–19)'}</h2>
          <table className="w-full min-w-[700px] border-collapse text-start">
            <thead>
              <tr className="border-b border-light-outline-variant text-label-md font-label text-light-on-surface-variant">
                <th className="py-2 px-2 text-start">{isAr ? 'الوقت' : 'Time'}</th>
                <th className="py-2 px-2 text-start">{isAr ? 'الأحد 13' : 'Sun 13'}</th>
                <th className="py-2 px-2 text-start">{isAr ? 'الإثنين 14' : 'Mon 14'}</th>
                <th className="py-2 px-2 text-start">{isAr ? 'الثلاثاء 15' : 'Tue 15'}</th>
                <th className="py-2 px-2 text-start text-light-primary">{isAr ? 'الأربعاء 16' : 'Wed 16'}</th>
                <th className="py-2 px-2 text-start">{isAr ? 'الخميس 17' : 'Thu 17'}</th>
                <th className="py-2 px-2 text-start">{isAr ? 'الجمعة 18' : 'Fri 18'}</th>
                <th className="py-2 px-2 text-start">{isAr ? 'السبت 19' : 'Sat 19'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60 text-body-sm">
              <tr>
                <td dir="ltr" className="py-3 px-2 font-mono">17:00 – 19:00</td>
                <td className="py-3 px-2"><span className="px-2 py-0.5 rounded-sm bg-light-primary-container text-light-on-primary-container">{isAr ? 'مكتمل' : 'Done'}</span></td>
                <td className="py-3 px-2"><span className="px-2 py-0.5 rounded-sm bg-light-primary-container text-light-on-primary-container">{isAr ? 'مكتمل' : 'Done'}</span></td>
                <td className="py-3 px-2"><span className="px-2 py-0.5 rounded-sm bg-light-primary-container text-light-on-primary-container">{isAr ? 'مكتمل' : 'Done'}</span></td>
                <td className="py-3 px-2"><span className="px-2 py-0.5 rounded-sm bg-light-success-container text-light-on-success-container">{isAr ? 'مؤكد • أحمد' : 'Confirmed'}</span></td>
                <td className="py-3 px-2"><span className="px-2 py-0.5 rounded-sm bg-light-error-container text-light-on-error-container">{isAr ? 'صيانة' : 'Maint.'}</span></td>
                <td className="py-3 px-2"><span className="px-2 py-0.5 rounded-sm bg-light-success-container text-light-on-success-container">{isAr ? 'مؤكد' : 'Confirmed'}</span></td>
                <td className="py-3 px-2"><span className="px-2 py-0.5 rounded-sm bg-light-warning-container text-light-on-warning-container">{isAr ? 'مراجعة' : 'Review'}</span></td>
              </tr>
            </tbody>
          </table>
        </section>
      )}

      {view === 'month' && (
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5">
          <h2 className="font-headline text-title-lg mb-3">{isAr ? 'ديسمبر 2026 — ملخص الإشغال' : 'December 2026 — Occupancy'}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {[
              { day: '13', info: isAr ? '5 حجوزات' : '5 bookings', cls: 'text-light-success' },
              { day: '14', info: isAr ? '6 حجوزات' : '6 bookings', cls: 'text-light-success' },
              { day: '15', info: isAr ? '6 حجوزات' : '6 bookings', cls: 'text-light-success' },
              { day: isAr ? '16 (اليوم)' : '16 (Today)', info: isAr ? '7 حجوزات • 2 مراجعة' : '7 • 2 review', cls: 'text-light-on-primary-container', active: true },
              { day: '17', info: isAr ? 'صيانة 10–12' : 'Maint. 10–12', cls: 'text-light-error' },
              { day: '18', info: isAr ? '8 حجوزات' : '8 bookings', cls: 'text-light-primary' },
              { day: '19', info: isAr ? '7 حجوزات' : '7 bookings', cls: 'text-light-primary' },
            ].map((d) => (
              <div key={d.day} className={`p-3 rounded-md border flex flex-col gap-1 ${d.active ? 'bg-light-primary-container border-light-primary' : 'bg-light-surface-container-low border-light-outline-variant'}`}>
                <span className="font-mono text-label-md font-bold">{d.day}</span>
                <span className={`font-label text-label-sm ${d.cls}`}>{d.info}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </AdminLayout>
  )
}
