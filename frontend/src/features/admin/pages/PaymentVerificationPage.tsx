import { useState } from 'react'
import { BellRing, CheckCircle2, Sparkles, UploadCloud, XCircle } from 'lucide-react'
import { useLanguage } from '../../../context/language'
import { AdminLayout } from '../components/AdminLayout'

interface QueueItem {
  ref: string
  customer: string
  method: string
  txnRef: string
  amount: string
  slot: string
  ago: string
  matchConfidence: string
}

const QUEUE_ITEMS: QueueItem[] = [
  {
    ref: 'TP-2041',
    customer: 'كريم عادل',
    method: 'InstaPay',
    txnRef: 'IPN-948271',
    amount: '200 EGP',
    slot: 'Court 1 • 2026-12-16 • 19:00 – 20:00',
    ago: 'منذ 12 دقيقة',
    matchConfidence: 'High (Amount + Ref match)',
  },
  {
    ref: 'TP-2042',
    customer: 'يوسف طارق',
    method: 'Vodafone Cash',
    txnRef: 'VF-331029',
    amount: '200 EGP',
    slot: 'Court 1 • 2026-12-16 • 20:00 – 21:00',
    ago: 'منذ 28 دقيقة',
    matchConfidence: 'Medium (Amount match only)',
  },
]

export function PaymentVerificationPage() {
  const { lang } = useLanguage()
  const isAr = lang === 'ar'
  const [selectedRef, setSelectedRef] = useState(QUEUE_ITEMS[0].ref)
  const [decisions, setDecisions] = useState<Record<string, 'approved' | 'rejected'>>({})
  const [note, setNote] = useState('')

  const active = QUEUE_ITEMS.find((q) => q.ref === selectedRef) ?? QUEUE_ITEMS[0]
  const activeDecision = decisions[active.ref]

  return (
    <AdminLayout title={isAr ? 'مراجعة المدفوعات والتحقق' : 'Payment Verification'}>
      {/* Clear 4-Stage Verification Distinction Banner */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-headline text-title-md">
            {isAr ? 'مراحل التحقق من الدفع (لا يتم التأكيد تلقائياً)' : 'Payment Verification Stages (Never Auto-Confirmed)'}
          </h2>
          <span className="font-body text-body-sm text-light-error font-semibold">
            {isAr
              ? 'رفع الإيصال أو المطابقة المقترحة لا يثبتان الدفع دون اعتماد المالك'
              : 'Receipt upload or suggested match never confirms payment without owner approval'}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { icon: UploadCloud, cls: 'bg-light-surface-container-low border-light-outline-variant', icCls: 'text-light-primary', title: isAr ? '1. تم رفع الإيصال' : '1. Receipt Uploaded', sub: isAr ? 'ادعاء عميل غير مؤكد' : 'Unverified customer claim' },
            { icon: BellRing, cls: 'bg-light-surface-container-low border-light-outline-variant', icCls: 'text-light-primary', title: isAr ? '2. رصد إشعار وارد' : '2. Notification Detected', sub: isAr ? 'حدث مالي وارد' : 'Incoming payment alert' },
            { icon: Sparkles, cls: 'bg-light-warning-container/60 border-light-warning/30', icCls: 'text-light-warning', title: isAr ? '3. مطابقة مقترحة' : '3. Suggested Match', sub: isAr ? 'توصية استرشادية للمراجعة' : 'Advisory match hint' },
            { icon: CheckCircle2, cls: 'bg-light-success-container/60 border-light-success/30', icCls: 'text-light-success', title: isAr ? '4. اعتماد المالك' : '4. Owner Approval', sub: isAr ? 'الإثبات الرسمي النهائي' : 'Final official confirmation' },
          ].map((s) => {
            const Icon = s.icon
            return (
              <div key={s.title} className={`p-3 rounded-md border flex items-center gap-2.5 ${s.cls}`}>
                <Icon className={`w-5 h-5 shrink-0 ${s.icCls}`} aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-label text-label-md">{s.title}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">{s.sub}</span>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Split Review Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.7fr] gap-6 items-start">
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
          <header className="flex items-center justify-between border-b border-light-outline-variant pb-2">
            <h2 className="font-headline text-title-lg">{isAr ? 'قائمة انتظار المراجعة' : 'Review Queue'}</h2>
            <span className="px-2 py-0.5 rounded-full bg-light-warning-container text-light-on-warning-container font-mono text-label-sm tabular-nums">
              {QUEUE_ITEMS.length}
            </span>
          </header>
          <div className="flex flex-col gap-2">
            {QUEUE_ITEMS.map((item) => {
              const dec = decisions[item.ref]
              const isSelected = item.ref === active.ref
              return (
                <button
                  key={item.ref}
                  type="button"
                  onClick={() => setSelectedRef(item.ref)}
                  className={`text-start p-3 rounded-md border flex flex-col gap-1 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-light-primary-container/40 border-light-primary'
                      : 'bg-light-surface-container-low border-light-outline-variant hover:border-light-primary/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-headline text-title-md">{item.customer}</span>
                    <span dir="ltr" className="font-mono font-bold text-light-primary">{item.amount}</span>
                  </div>
                  <span dir="ltr" className="font-mono text-label-sm text-light-on-surface-variant">#{item.ref} • {item.txnRef}</span>
                  <div className="flex items-center justify-between text-body-sm text-light-on-surface-variant">
                    <span>{item.method} • {item.ago}</span>
                    <span className={`px-2 py-0.5 rounded-full font-label text-label-sm ${dec === 'approved' ? 'bg-light-success-container text-light-on-success-container' : dec === 'rejected' ? 'bg-light-error-container text-light-on-error-container' : 'bg-light-warning-container text-light-on-warning-container'}`}>
                      {dec === 'approved' ? (isAr ? 'معتمد' : 'Approved') : dec === 'rejected' ? (isAr ? 'مرفوض' : 'Rejected') : isAr ? 'معلّق' : 'Pending'}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4">
          <header className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
            <div>
              <h2 className="font-headline text-title-lg">{active.customer} — #{active.ref}</h2>
              <span dir="ltr" className="font-mono text-body-sm text-light-on-surface-variant">{active.slot}</span>
            </div>
            <span dir="ltr" className="font-mono text-headline-sm font-bold text-light-primary">{active.amount}</span>
          </header>

          <div className="p-3 rounded-md bg-light-warning-container/50 border border-light-warning/30 flex items-start gap-2">
            <Sparkles className="w-5 h-5 text-light-warning shrink-0 mt-0.5" aria-hidden="true" />
            <div className="font-body text-body-sm">
              <strong>{isAr ? 'مطابقة مقترحة (للمراجعة فقط):' : 'Suggested Match (Advisory Only):'}</strong>{' '}
              {active.matchConfidence}
            </div>
          </div>

          <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-3 font-body text-body-sm">
            <div><span className="text-light-on-surface-variant block">{isAr ? 'الطريقة' : 'Method'}</span><strong>{active.method}</strong></div>
            <div><span className="text-light-on-surface-variant block">{isAr ? 'رقم المرجع' : 'Transaction Ref'}</span><strong dir="ltr" className="font-mono">{active.txnRef}</strong></div>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md">{isAr ? 'ملاحظات المالك / سبب الرفض' : 'Owner notes / rejection reason'}</span>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={isAr ? 'مثال: مطابقة تامة مع إشعار البنك' : 'e.g. Matches bank alert'}
              className="w-full px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface font-body text-body-md"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDecisions((prev) => ({ ...prev, [active.ref]: 'approved' }))}
              className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-11 px-4 rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-dark cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? 'اعتماد الدفع (معاينة)' : 'Approve Payment (Preview)'}</span>
            </button>
            <button
              type="button"
              onClick={() => setDecisions((prev) => ({ ...prev, [active.ref]: 'rejected' }))}
              className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-11 px-4 rounded-md border border-light-error/40 text-light-error font-label text-label-md hover:bg-light-error-container/40 cursor-pointer"
            >
              <XCircle className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? 'رفض الإيصال' : 'Reject Receipt'}</span>
            </button>
          </div>
          {activeDecision && (
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {isAr ? `الحالة الحالية (محلياً): ${activeDecision === 'approved' ? 'معتمد من المالك' : 'مرفوض'}` : `Local preview state: ${activeDecision}`}
            </p>
          )}
        </section>
      </div>

      {/* Verification History */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-3">
        <header className="flex items-center justify-between">
          <h2 className="font-headline text-title-lg">{isAr ? 'سجل المراجعات السابقة' : 'Verification History'}</h2>
          <span className="font-label text-label-sm text-light-on-surface-variant">{isAr ? 'قرارات المالك المعتمدة والمرفوضة' : 'Owner approved & rejected decisions'}</span>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-light-outline-variant text-label-md font-label text-light-on-surface-variant">
                <th className="py-2 px-2 text-start">{isAr ? 'المرجع' : 'Ref'}</th>
                <th className="py-2 px-2 text-start">{isAr ? 'العميل' : 'Customer'}</th>
                <th className="py-2 px-2 text-start">{isAr ? 'الطريقة' : 'Method'}</th>
                <th className="py-2 px-2 text-start">{isAr ? 'المبلغ' : 'Amount'}</th>
                <th className="py-2 px-2 text-start">{isAr ? 'القرار' : 'Decision'}</th>
                <th className="py-2 px-2 text-start">{isAr ? 'ملاحظات' : 'Notes'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60 font-body text-body-sm">
              <tr>
                <td dir="ltr" className="py-3 px-2 font-mono font-semibold text-light-primary">#TP-2040</td>
                <td className="py-3 px-2">أحمد محمود</td>
                <td className="py-3 px-2">InstaPay (IPN-948112)</td>
                <td dir="ltr" className="py-3 px-2 font-mono">400 EGP</td>
                <td className="py-3 px-2"><span className="px-2 py-0.5 rounded-full bg-light-success-container text-light-on-success-container font-label text-label-sm">{isAr ? 'معتمد من المالك' : 'Approved'}</span></td>
                <td className="py-3 px-2 text-light-on-surface-variant">{isAr ? 'مطابقة تامة مع إشعار البنك' : 'Matched bank alert'}</td>
              </tr>
              <tr>
                <td dir="ltr" className="py-3 px-2 font-mono font-semibold text-light-primary">#TP-2032</td>
                <td className="py-3 px-2">تامر شوقي</td>
                <td className="py-3 px-2">InstaPay (IPN-947880)</td>
                <td dir="ltr" className="py-3 px-2 font-mono">200 EGP</td>
                <td className="py-3 px-2"><span className="px-2 py-0.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm">{isAr ? 'مرفوض' : 'Rejected'}</span></td>
                <td className="py-3 px-2 text-light-error">{isAr ? 'صورة الإيصال غير واضحة' : 'Unclear receipt image'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </AdminLayout>
  )
}
