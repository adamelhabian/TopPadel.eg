import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BellRing,
  Calendar,
  CalendarX,
  Clock,
  CreditCard,
  Hourglass,
  ReceiptText,
  Wallet,
  Wrench,
} from 'lucide-react'
import { useLanguage } from '../../../context/language'
import { AdminLayout, type AdminDateRange } from '../components/AdminLayout'

const CHART_BARS: Record<
  AdminDateRange | 'daily' | 'weekly' | 'monthly',
  Array<{ labelAr: string; labelEn: string; dep: number; venue: number }>
> = {
  today: [
    { labelAr: 'الخميس', labelEn: 'Thu', dep: 45, venue: 30 },
    { labelAr: 'الجمعة', labelEn: 'Fri', dep: 80, venue: 55 },
    { labelAr: 'السبت', labelEn: 'Sat', dep: 70, venue: 50 },
    { labelAr: 'الأحد', labelEn: 'Sun', dep: 35, venue: 25 },
    { labelAr: 'الإثنين', labelEn: 'Mon', dep: 50, venue: 35 },
    { labelAr: 'الثلاثاء', labelEn: 'Tue', dep: 62, venue: 42 },
    { labelAr: 'الأربعاء', labelEn: 'Wed', dep: 74, venue: 52 },
  ],
  daily: [
    { labelAr: 'الخميس', labelEn: 'Thu', dep: 45, venue: 30 },
    { labelAr: 'الجمعة', labelEn: 'Fri', dep: 80, venue: 55 },
    { labelAr: 'السبت', labelEn: 'Sat', dep: 70, venue: 50 },
    { labelAr: 'الأحد', labelEn: 'Sun', dep: 35, venue: 25 },
    { labelAr: 'الإثنين', labelEn: 'Mon', dep: 50, venue: 35 },
    { labelAr: 'الثلاثاء', labelEn: 'Tue', dep: 62, venue: 42 },
    { labelAr: 'الأربعاء', labelEn: 'Wed', dep: 74, venue: 52 },
  ],
  week: [
    { labelAr: 'أسبوع 1', labelEn: 'W1', dep: 60, venue: 40 },
    { labelAr: 'أسبوع 2', labelEn: 'W2', dep: 72, venue: 48 },
    { labelAr: 'أسبوع 3', labelEn: 'W3', dep: 68, venue: 52 },
    { labelAr: 'أسبوع 4', labelEn: 'W4', dep: 85, venue: 58 },
  ],
  weekly: [
    { labelAr: 'أسبوع 1', labelEn: 'W1', dep: 60, venue: 40 },
    { labelAr: 'أسبوع 2', labelEn: 'W2', dep: 72, venue: 48 },
    { labelAr: 'أسبوع 3', labelEn: 'W3', dep: 68, venue: 52 },
    { labelAr: 'أسبوع 4', labelEn: 'W4', dep: 85, venue: 58 },
  ],
  month: [
    { labelAr: 'سبتمبر', labelEn: 'Sep', dep: 55, venue: 38 },
    { labelAr: 'أكتوبر', labelEn: 'Oct', dep: 64, venue: 44 },
    { labelAr: 'نوفمبر', labelEn: 'Nov', dep: 75, venue: 49 },
    { labelAr: 'ديسمبر', labelEn: 'Dec', dep: 88, venue: 60 },
  ],
  monthly: [
    { labelAr: 'سبتمبر', labelEn: 'Sep', dep: 55, venue: 38 },
    { labelAr: 'أكتوبر', labelEn: 'Oct', dep: 64, venue: 44 },
    { labelAr: 'نوفمبر', labelEn: 'Nov', dep: 75, venue: 49 },
    { labelAr: 'ديسمبر', labelEn: 'Dec', dep: 88, venue: 60 },
  ],
}

export function AdminOverviewPage() {
  const { lang } = useLanguage()
  const isAr = lang === 'ar'
  const [dateRange, setDateRange] = useState<AdminDateRange>('today')
  const [chartRange, setChartRange] = useState<'daily' | 'weekly' | 'monthly'>('daily')

  const bars = CHART_BARS[chartRange]

  const todayBookings = [
    { name: 'سلمى حسن', time: '15:00 – 16:00', dur: isAr ? '60 د' : '60m', status: 'confirmed', pay: isAr ? 'مدفوع بالكامل' : 'Paid in full' },
    { name: 'عمر فاروق', time: '16:00 – 17:00', dur: isAr ? '60 د' : '60m', status: 'confirmed', pay: isAr ? 'عربون 200 • متبقي 200 EGP' : 'Dep 200 • Rem 200 EGP' },
    { name: 'أحمد محمود', time: '17:00 – 19:00', dur: isAr ? '120 د' : '120m', status: 'confirmed', pay: isAr ? 'عربون 400 • متبقي 400 EGP' : 'Dep 400 • Rem 400 EGP' },
    { name: 'كريم عادل', time: '19:00 – 20:00', dur: isAr ? '60 د' : '60m', status: 'review', pay: isAr ? 'إيصال InstaPay (200 EGP)' : 'InstaPay receipt (200 EGP)' },
    { name: 'يوسف طارق', time: '20:00 – 21:00', dur: isAr ? '60 د' : '60m', status: 'review', pay: isAr ? 'إيصال فودافون كاش (200 EGP)' : 'Vodafone Cash receipt (200 EGP)' },
    { name: 'طارق نبيل', time: '21:00 – 22:00', dur: isAr ? '60 د' : '60m', status: 'confirmed', pay: isAr ? 'عربون 200 • متبقي 200 EGP' : 'Dep 200 • Rem 200 EGP' },
  ]

  const reviewQueue = [
    { name: 'كريم عادل', ref: '#TP-2041 • IPN-948271', amount: '200 EGP', meta: isAr ? 'InstaPay • منذ 12 دقيقة' : 'InstaPay • 12m ago' },
    { name: 'يوسف طارق', ref: '#TP-2042 • VF-331029', amount: '200 EGP', meta: isAr ? 'Vodafone Cash • منذ 28 دقيقة' : 'Vodafone Cash • 28m ago' },
  ]

  const sources = [
    { label: isAr ? 'الموقع الإلكتروني (Website)' : 'Website', pct: 58, count: 86, color: 'bg-light-primary' },
    { label: isAr ? 'واتساب (WhatsApp)' : 'WhatsApp', pct: 22, count: 33, color: 'bg-light-success' },
    { label: isAr ? 'الهاتف (Phone)' : 'Phone', pct: 11, count: 16, color: 'bg-light-warning' },
    { label: isAr ? 'حضور مباشر (Walk-in)' : 'Walk-in', pct: 5, count: 7, color: 'bg-light-secondary' },
    { label: isAr ? 'الإدارة / الموظفون (Admin/Staff)' : 'Admin / Staff', pct: 4, count: 6, color: 'bg-light-outline' },
  ]

  return (
    <AdminLayout
      title={isAr ? 'نظرة عامة' : 'Overview'}
      dateRange={dateRange}
      onDateRangeChange={setDateRange}
    >
      {/* Urgent Action Banner */}
      <section className="bg-light-warning-container border border-light-warning/30 rounded-lg p-4 flex flex-wrap items-center justify-between gap-3 text-light-on-warning-container">
        <div className="flex items-center gap-3 min-w-0">
          <Clock className="w-6 h-6 shrink-0" aria-hidden="true" />
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-title-md">
              {isAr ? 'عندك 2 إيصالات دفع في انتظار المراجعة' : 'You have 2 payment receipts waiting for review'}
            </span>
            <span className="font-body text-body-sm">
              {isAr
                ? 'راجعهم عشان تأكد حجوزات النهاردة أو تفتح المواعيد المنتهية.'
                : 'Review them to confirm today’s bookings or release expired holds.'}
            </span>
          </div>
        </div>
        <Link
          to="/owner/payments"
          className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md shrink-0 hover:bg-light-primary-dark"
        >
          {isAr ? 'مراجعة المدفوعات' : 'Review Payments'}
        </Link>
      </section>

      {/* Group 1: Collections & Booking Value */}
      <section className="flex flex-col gap-3 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            {isAr ? 'التحصيلات وقيمة الحجوزات' : 'Collections & Booking Value'}
          </h2>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            {isAr
              ? 'التحصيلات تشمل المبالغ المستلمة فعلياً فقط (لا تشمل قيمة الحجز غير المسددة أو الأرباح)'
              : 'Collections reflect actually received cash only (excluding unpaid balance or profit)'}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">{isAr ? 'تحصيلات اليوم' : 'Today Collections'}</span>
              <Calendar className="w-5 h-5 text-light-primary" aria-hidden="true" />
            </div>
            <span dir="ltr" className="font-mono text-headline-lg tabular-nums font-bold text-light-primary text-start">2,400 EGP</span>
            <span className="font-body text-body-sm text-light-success">{isAr ? '1,400 عربون + 1,000 بالنادي' : '1,400 deposits + 1,000 at venue'}</span>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">{isAr ? 'تحصيلات الأسبوع' : 'Week Collections'}</span>
              <Calendar className="w-5 h-5 text-light-primary" aria-hidden="true" />
            </div>
            <span dir="ltr" className="font-mono text-headline-lg tabular-nums font-bold text-light-on-surface text-start">14,800 EGP</span>
            <span className="font-body text-body-sm text-light-success">{isAr ? '+12% مقارنة بالأسبوع الماضي' : '+12% vs last week'}</span>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">{isAr ? 'تحصيلات الشهر' : 'Month Collections'}</span>
              <Wallet className="w-5 h-5 text-light-success" aria-hidden="true" />
            </div>
            <span dir="ltr" className="font-mono text-headline-lg tabular-nums font-bold text-light-success text-start">58,400 EGP</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">{isAr ? 'مبالغ مستلمة فعلياً' : 'Cash actually received'}</span>
          </article>

          <article className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">{isAr ? 'إجمالي قيمة الحجوزات' : 'Total Booking Value'}</span>
              <ReceiptText className="w-5 h-5 text-light-on-surface-variant" aria-hidden="true" />
            </div>
            <span dir="ltr" className="font-mono text-headline-lg tabular-nums font-bold text-light-on-surface text-start">74,200 EGP</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">{isAr ? 'القيمة الإجمالية (غير مساوٍ للتحصيل)' : 'Gross value (≠ collections)'}</span>
          </article>
        </div>
      </section>

      {/* Group 2: Cash Flow Breakdown */}
      <section className="flex flex-col gap-3 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            {isAr ? 'تفصيل التدفقات والأرصدة (الشهر الحالي)' : 'Cash Flow & Balances (This Month)'}
          </h2>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            {isAr
              ? '58,400 محصل + 14,600 متبقي + 1,200 مسترد = 74,200 قيمة الحجوزات'
              : '58,400 collected + 14,600 outstanding + 1,200 refunded = 74,200 value'}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">{isAr ? 'العربون المحصل' : 'Collected Deposits'}</span>
            <span dir="ltr" className="font-mono text-headline-lg tabular-nums font-bold text-light-primary text-start">36,200 EGP</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">{isAr ? 'مدفوع أونلاين (InstaPay & كاش)' : 'Paid online (InstaPay & Cash)'}</span>
          </article>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">{isAr ? 'المتبقي المحصل بالنادي' : 'Balance Collected at Venue'}</span>
            <span dir="ltr" className="font-mono text-headline-lg tabular-nums font-bold text-light-success text-start">22,200 EGP</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">{isAr ? 'تم دفعه عند الحضور' : 'Paid on arrival'}</span>
          </article>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">{isAr ? 'أرصدة متبقية مستحقة' : 'Outstanding Balances'}</span>
            <span dir="ltr" className="font-mono text-headline-lg tabular-nums font-bold text-light-warning text-start">14,600 EGP</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">{isAr ? 'مستحقة على العملاء (غير محصلة)' : 'Due from players (uncollected)'}</span>
          </article>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">{isAr ? 'المبالغ المستردة (Refunds)' : 'Refunds'}</span>
            <span dir="ltr" className="font-mono text-headline-lg tabular-nums font-bold text-light-error text-start">1,200 EGP</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">{isAr ? 'مرتجع لحجوزات ملغاة' : 'Returned for cancellations'}</span>
          </article>
        </div>
      </section>

      {/* Group 3: Operations & Utilization */}
      <section className="flex flex-col gap-3 min-w-0">
        <h2 className="font-headline text-title-lg text-light-on-surface">
          {isAr ? 'التشغيل وإشغال الملاعب' : 'Operations & Court Utilization'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {[
            { label: isAr ? 'حجوزات مؤكدة' : 'Confirmed Bookings', val: '142', sub: isAr ? '5 مؤكدة اليوم' : '5 confirmed today', cls: 'text-light-success' },
            { label: isAr ? 'حجوزات معلقة' : 'Pending Bookings', val: '6', sub: isAr ? 'بانتظار الدفع أو التأكيد' : 'Awaiting payment/approval', cls: 'text-light-warning' },
            { label: isAr ? 'مدفوعات للمراجعة' : 'Payments to Review', val: '2', sub: 'InstaPay & Vodafone Cash', cls: 'text-light-warning' },
            { label: isAr ? 'الساعات المحجوزة' : 'Booked Hours', val: '186 h', sub: isAr ? '7 ساعات محجوزة اليوم' : '7 hours booked today', cls: 'text-light-on-surface' },
            { label: isAr ? 'نسبة إشغال الملعب' : 'Court Occupancy', val: '68%', sub: isAr ? 'Court 1 • ذروة 18:00–23:00' : 'Court 1 • Peak 18:00–23:00', cls: 'text-light-primary' },
          ].map((kpi) => (
            <article key={kpi.label} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface-variant">{kpi.label}</span>
              <span dir="ltr" className={`font-mono text-headline-md tabular-nums font-bold text-start ${kpi.cls}`}>{kpi.val}</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">{kpi.sub}</span>
            </article>
          ))}
        </div>
      </section>

      {/* Analytics & Charts Grid (4 Charts) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-w-0">
        {/* Chart 1: Collections Trend */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4">
          <header className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-headline text-title-md">{isAr ? 'تطور التحصيلات' : 'Collections Trend'}</h3>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {isAr ? 'العربون أونلاين مقابل المتبقي المحصل بالنادي (EGP)' : 'Online deposits vs venue balance (EGP)'}
              </span>
            </div>
            <div className="inline-flex rounded-md border border-light-outline-variant bg-light-surface-container-low p-1 gap-1">
              {(['daily', 'weekly', 'monthly'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setChartRange(key)}
                  className={`px-2.5 py-1 rounded-sm font-label text-label-sm cursor-pointer ${
                    chartRange === key
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface'
                  }`}
                >
                  {key === 'daily' ? (isAr ? 'يومي' : 'Daily') : key === 'weekly' ? (isAr ? 'أسبوعي' : 'Weekly') : isAr ? 'شهري' : 'Monthly'}
                </button>
              ))}
            </div>
          </header>

          <div className="h-44 flex items-end justify-between gap-2 pt-3 border-b border-light-outline-variant pb-2">
            {bars.map((bar) => (
              <div key={bar.labelEn} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div className="w-full flex items-end justify-center gap-1 h-full">
                  <div className="w-3 sm:w-4 rounded-t-sm bg-light-primary" style={{ height: `${bar.dep}%` }} />
                  <div className="w-3 sm:w-4 rounded-t-sm bg-light-success" style={{ height: `${bar.venue}%` }} />
                </div>
                <span className="font-body text-label-sm text-light-on-surface-variant truncate">
                  {isAr ? bar.labelAr : bar.labelEn}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-label-sm font-label text-light-on-surface-variant">
            <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-light-primary" />{isAr ? 'العربون المحصل' : 'Deposits'}</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-light-success" />{isAr ? 'المتبقي المحصل بالنادي' : 'Venue Balance'}</span>
          </div>
        </article>

        {/* Chart 2: Booking Trend SVG */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4">
          <header className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-headline text-title-md">{isAr ? 'اتجاه الحجوزات (آخر 7 أيام)' : 'Booking Trend (Last 7 Days)'}</h3>
              <span className="font-body text-body-sm text-light-on-surface-variant">{isAr ? 'عدد الحجوزات المؤكدة والمعلقة يومياً' : 'Daily confirmed & pending bookings'}</span>
            </div>
            <span dir="ltr" className="px-2.5 py-1 rounded-full bg-light-success-container text-light-on-success-container font-mono text-label-sm tabular-nums">38 Bookings</span>
          </header>
          <svg viewBox="0 0 420 150" className="w-full h-44" role="img" aria-label="Booking trend chart">
            <line x1="24" y1="25" x2="404" y2="25" stroke="#E2E7FF" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="24" y1="65" x2="404" y2="65" stroke="#E2E7FF" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="24" y1="105" x2="404" y2="105" stroke="#C3C5D7" strokeWidth="1" />
            <polygon points="36,75 96,45 156,55 216,80 276,65 336,50 396,38 396,105 36,105" fill="#DBE1FF" opacity="0.55" />
            <polyline points="36,75 96,45 156,55 216,80 276,65 336,50 396,38" fill="none" stroke="#1A53D4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            {[[36,75,'5'],[96,45,'8'],[156,55,'7'],[216,80,'4'],[276,65,'5'],[336,50,'6'],[396,38,'7']].map(([cx,cy,lbl], i) => (
              <g key={String(cx)}>
                <circle cx={cx} cy={cy} r={i === 6 ? 5 : 4.5} fill={i === 6 ? '#0F766E' : '#1A53D4'} />
                <text x={cx} y={Number(cy) - 10} textAnchor="middle" fontSize="11" fill={i === 6 ? '#0F766E' : '#131B2E'} fontFamily="Source Code Pro">{lbl}</text>
              </g>
            ))}
          </svg>
        </article>

        {/* Chart 3: Booking Source Breakdown */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-3">
          <header className="flex items-center justify-between">
            <h3 className="font-headline text-title-md">{isAr ? 'مصادر الحجز (148 حجز)' : 'Booking Sources (148)'}</h3>
            <span className="font-label text-label-sm text-light-on-surface-variant">{isAr ? 'هذا الشهر' : 'This month'}</span>
          </header>
          <div className="flex flex-col gap-3">
            {sources.map((src) => (
              <div key={src.label} className="flex flex-col gap-1">
                <div className="flex justify-between font-body text-body-sm">
                  <span>{src.label}</span>
                  <span dir="ltr" className="font-mono tabular-nums font-semibold">{src.pct}% ({src.count})</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-light-surface-container">
                  <div className={`h-full rounded-full ${src.color}`} style={{ width: `${src.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* Chart 4: Payment Method Breakdown */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col justify-between gap-4">
          <div>
            <h3 className="font-headline text-title-md">{isAr ? 'طرق الدفع الإلكتروني (العربون)' : 'Online Deposit Methods'}</h3>
            <span className="font-body text-body-sm text-light-on-surface-variant">{isAr ? 'إجمالي العربون المحصل أونلاين: 36,200 EGP' : 'Total online deposits: 36,200 EGP'}</span>
          </div>
          <div className="w-full h-6 rounded-full overflow-hidden flex bg-light-surface-container">
            <div className="h-full bg-light-primary flex items-center justify-center text-light-on-primary font-mono text-label-sm" style={{ width: '64%' }}>64%</div>
            <div className="h-full bg-light-error flex items-center justify-center text-light-on-error font-mono text-label-sm" style={{ width: '36%' }}>36%</div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 font-headline text-title-md"><span className="w-3 h-3 rounded-full bg-light-primary" />InstaPay</span>
              <span dir="ltr" className="font-mono text-title-lg font-bold tabular-nums text-light-primary text-start">23,168 EGP</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">{isAr ? '64% من المدفوعات الأونلاين' : '64% of online payments'}</span>
            </div>
            <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 font-headline text-title-md"><span className="w-3 h-3 rounded-full bg-light-error" />Vodafone Cash</span>
              <span dir="ltr" className="font-mono text-title-lg font-bold tabular-nums text-light-on-surface text-start">13,032 EGP</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">{isAr ? '36% من المدفوعات الأونلاين' : '36% of online payments'}</span>
            </div>
          </div>
        </article>
      </section>

      {/* Two-Column Operational View */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.45fr_1fr] gap-6 items-start">
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4">
          <header className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-headline text-title-lg">{isAr ? 'حجوزات اليوم القادمة — Court 1' : "Today's Upcoming Bookings — Court 1"}</h2>
              <span className="font-body text-body-sm text-light-on-surface-variant">{isAr ? '5 حجوزات نشطة + 2 بانتظار المراجعة' : '5 active + 2 pending review'}</span>
            </div>
            <Link to="/owner/calendar" className="px-3 py-1.5 rounded-md border border-light-outline-variant hover:border-light-primary font-label text-label-md text-light-primary">
              {isAr ? 'حظر معاد (Block Slot)' : 'Block Slot'}
            </Link>
          </header>

          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse min-w-[560px]">
              <thead>
                <tr className="border-b border-light-outline-variant text-label-md font-label text-light-on-surface-variant">
                  <th className="py-2 text-start">{isAr ? 'العميل' : 'Customer'}</th>
                  <th className="py-2 text-start">{isAr ? 'الوقت' : 'Time'}</th>
                  <th className="py-2 text-start">{isAr ? 'المدة' : 'Duration'}</th>
                  <th className="py-2 text-start">{isAr ? 'حالة الحجز' : 'Status'}</th>
                  <th className="py-2 text-start">{isAr ? 'حالة الدفع' : 'Payment'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/60 font-body text-body-sm">
                {todayBookings.map((b) => (
                  <tr key={b.name}>
                    <td className="py-3 font-semibold">{b.name}</td>
                    <td dir="ltr" className="py-3 font-mono tabular-nums text-start">{b.time}</td>
                    <td className="py-3">{b.dur}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full font-label text-label-sm ${b.status === 'confirmed' ? 'bg-light-success-container text-light-on-success-container' : 'bg-light-warning-container text-light-on-warning-container'}`}>
                        {b.status === 'confirmed' ? (isAr ? 'مؤكد' : 'Confirmed') : isAr ? 'قيد المراجعة' : 'Review'}
                      </span>
                    </td>
                    <td className={`py-3 ${b.status === 'review' ? 'text-light-warning' : ''}`}>{b.pay}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4">
          <header className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg">{isAr ? 'مراجعة المدفوعات' : 'Payment Review'}</h2>
            <span className="px-2 py-0.5 rounded-full bg-light-warning-container text-light-on-warning-container font-mono text-label-sm tabular-nums">2</span>
          </header>
          <div className="flex flex-col gap-3">
            {reviewQueue.map((item) => (
              <article key={item.ref} className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-headline text-title-md block">{item.name}</span>
                    <span dir="ltr" className="font-mono text-label-sm text-light-on-surface-variant">{item.ref}</span>
                  </div>
                  <span dir="ltr" className="font-mono text-title-md font-bold text-light-primary">{item.amount}</span>
                </div>
                <div className="flex items-center justify-between text-body-sm text-light-on-surface-variant">
                  <span>{item.meta}</span>
                  <span className="px-2 py-0.5 rounded-full bg-light-warning-container text-light-on-warning-container font-label text-label-sm">{isAr ? 'بانتظار المراجعة' : 'Pending'}</span>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <Link to="/owner/payments" className="flex-1 text-center py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md">
                    {isAr ? 'مراجعة واعتماد' : 'Review & Approve'}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Alerts & Notifications Panel (6 Alert Types) */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BellRing className="w-5 h-5 text-light-primary" aria-hidden="true" />
            <h2 className="font-headline text-title-lg">{isAr ? 'التنبيهات والإشعارات التشغيلية' : 'Operational Alerts & Notifications'}</h2>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-light-surface-container font-mono text-label-sm tabular-nums">6</span>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {[
            { icon: ReceiptText, cls: 'bg-light-warning-container/60 border-light-warning/30', icCls: 'text-light-warning', title: isAr ? 'مراجعة مدفوعات معلقة' : 'Pending Payment Reviews', desc: isAr ? '2 إيصال تحويل (400 EGP) بانتظار تأكيد الإدارة.' : '2 transfer receipts (400 EGP) awaiting review.' },
            { icon: Clock, cls: 'bg-light-primary-container/50 border-light-primary/20', icCls: 'text-light-primary', title: isAr ? 'حجز قادم قريباً' : 'Upcoming Booking Soon', desc: isAr ? 'أحمد محمود يبدأ الساعة 17:00 على Court 1 (ساعتان).' : 'Ahmed Mahmoud starts at 17:00 on Court 1 (2h).' },
            { icon: CreditCard, cls: 'bg-light-warning-container/60 border-light-warning/30', icCls: 'text-light-warning', title: isAr ? 'أرصدة متبقية للتحصيل' : 'Balances Due at Venue', desc: isAr ? '3 حجوزات اليوم عليها متبقي بإجمالي 800 EGP.' : '3 bookings today have 800 EGP due at venue.' },
            { icon: CalendarX, cls: 'bg-light-error-container/60 border-light-error/30', icCls: 'text-light-error', title: isAr ? 'حجز ملغي اليوم' : 'Cancelled Booking Today', desc: isAr ? 'تم إلغاء حجز #TP-2038 ورد عربون 200 EGP.' : '#TP-2038 cancelled with 200 EGP deposit refunded.' },
            { icon: Wrench, cls: 'bg-light-surface-container-low border-light-outline-variant', icCls: 'text-light-on-surface-variant', title: isAr ? 'صيانة مجدولة للملعب' : 'Scheduled Maintenance', desc: isAr ? 'Court 1 غير متاح غداً 10:00 – 12:00 لصيانة الإضاءة.' : 'Court 1 closed tomorrow 10:00–12:00 for lighting.' },
            { icon: Hourglass, cls: 'bg-light-error-container/60 border-light-error/30', icCls: 'text-light-error', title: isAr ? 'حجز مؤقت على وشك الانتهاء' : 'Hold Expiring Soon', desc: isAr ? 'حجز #TP-2043 (22:00) ينتهي تعليقه خلال 10 دقائق.' : '#TP-2043 (22:00) temporary hold expires in 10m.' },
          ].map((al) => {
            const Icon = al.icon
            return (
              <article key={al.title} className={`p-3 rounded-md border flex items-start gap-3 ${al.cls}`}>
                <Icon className={`w-5 h-5 shrink-0 ${al.icCls}`} aria-hidden="true" />
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-headline text-label-lg">{al.title}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">{al.desc}</span>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </AdminLayout>
  )
}
