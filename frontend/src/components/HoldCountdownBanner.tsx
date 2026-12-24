import { useEffect, useState } from 'react'
import { Timer } from 'lucide-react'
import { useLanguage } from '../context/language'

interface HoldCountdownBannerProps {
  expiresAt: number | null
  variant?: 'full' | 'compact'
  onExpire?: () => void
}

function formatRemaining(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000))
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/**
 * Displays the live 10-minute booking hold countdown across C3, C4, and C5.
 * Triggers `onExpire` once `expiresAt` is reached so the UI can release/reset the hold.
 */
export function HoldCountdownBanner({
  expiresAt,
  variant = 'full',
  onExpire,
}: HoldCountdownBannerProps) {
  const { lang } = useLanguage()
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!expiresAt) return
    const id = window.setInterval(() => {
      const current = Date.now()
      setNow(current)
      if (current >= expiresAt) {
        onExpire?.()
        window.clearInterval(id)
      }
    }, 1000)
    return () => window.clearInterval(id)
  }, [expiresAt, onExpire])

  const remainingMs = expiresAt ? Math.max(0, expiresAt - now) : 10 * 60 * 1000
  const timerLabel = expiresAt ? formatRemaining(remainingMs) : '10:00'
  const expired = Boolean(expiresAt && remainingMs === 0)

  if (variant === 'compact') {
    return (
      <section className="bg-light-warning-container border border-light-warning/30 rounded-lg p-3 flex items-center justify-between gap-3 text-light-on-warning-container">
        <div className="flex items-center gap-2 min-w-0">
          <Timer className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span className="font-body text-body-md">
            {expired
              ? lang === 'ar'
                ? 'انتهت مهلة الحجز المؤقت (محاكاة):'
                : 'Temporary hold expired (simulated):'
              : lang === 'ar'
                ? 'باقي على انتهاء الحجز المؤقت:'
                : 'Time left on temporary hold:'}
          </span>
        </div>
        <span
          dir="ltr"
          className="px-3 py-1 rounded-full bg-light-surface-container-lowest font-mono text-title-md tabular-nums font-bold shrink-0"
        >
          {timerLabel}
        </span>
      </section>
    )
  }

  return (
    <section className="bg-light-warning-container border border-light-warning/30 rounded-lg p-4 flex flex-col gap-2 text-light-on-warning-container">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <Timer className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span className="font-headline text-title-md">
            {lang === 'ar' ? 'حجز مؤقت للمعاد' : 'Temporary 10-Minute Hold'}
          </span>
        </div>
        <span
          dir="ltr"
          className="px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-on-warning-container font-mono text-title-md tabular-nums font-bold shrink-0"
        >
          {timerLabel}
        </span>
      </div>
      <p className="font-body text-body-sm">
        {lang === 'ar'
          ? 'المعاد محجوز لك مؤقتاً لمدة 10 دقايق. لو الوقت خلص قبل إرسال إثبات الدفع، المعاد بيتفتح تاني تلقائي. الحجز مش بيتأكد غير بعد مراجعة الدفع. (مؤقت محاكاة للعرض حتى ربط الخادم)'
          : 'This slot is temporarily held for 10 minutes. If the timer expires before payment proof is submitted, the slot is released. Bookings are not confirmed until payment is verified. (Simulated client-side hold pending backend integration)'}
      </p>
    </section>
  )
}
