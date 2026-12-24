import { useState } from 'react'
import { Alert } from '../../../components/ui/Alert'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { InputField } from '../../../components/ui/InputField'
import { useLanguage } from '../../../context/language'
import { AdminLayout } from '../components/AdminLayout'

export function PricingHoursPage() {
  const { lang } = useLanguage()
  const isAr = lang === 'ar'
  const [offPeakRate, setOffPeakRate] = useState('350')
  const [peakRate, setPeakRate] = useState('450')
  const [depositPercent, setDepositPercent] = useState('30')
  const [saved, setSaved] = useState(false)

  return (
    <AdminLayout
      title={isAr ? 'الأسعار ومواعيد العمل' : 'Pricing & Operating Hours'}
      subtitle={isAr ? 'إعداد أسعار النهار والذروة ونسبة العربون' : 'Configure off-peak, peak rates, and deposit percentage'}
    >
      {saved && (
        <Alert variant="success">
          {isAr
            ? 'تم حفظ التعديلات محلياً في المعاينة (لا يوجد ربط بالخادم بعد).'
            : 'Saved locally in preview mode (backend not connected yet).'}
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="flex flex-col gap-4">
          <h2 className="font-headline text-title-lg">
            {isAr ? 'أسعار الساعة (ج.م)' : 'Hourly Rates (EGP)'}
          </h2>
          <InputField
            id="off-peak-rate"
            type="number"
            dir="ltr"
            label={isAr ? 'سعر وقت النهار (Off-Peak)' : 'Off-Peak Rate'}
            value={offPeakRate}
            onChange={(e) => {
              setSaved(false)
              setOffPeakRate(e.target.value)
            }}
          />
          <InputField
            id="peak-rate"
            type="number"
            dir="ltr"
            label={isAr ? 'سعر وقت الذروة (Peak)' : 'Peak Rate'}
            value={peakRate}
            onChange={(e) => {
              setSaved(false)
              setPeakRate(e.target.value)
            }}
          />
          <InputField
            id="deposit-percent"
            type="number"
            dir="ltr"
            label={isAr ? 'نسبة العربون (%)' : 'Deposit Percentage (%)'}
            value={depositPercent}
            onChange={(e) => {
              setSaved(false)
              setDepositPercent(e.target.value)
            }}
          />
        </Card>

        <Card className="flex flex-col gap-4">
          <h2 className="font-headline text-title-lg">
            {isAr ? 'مواعيد العمل' : 'Operating Hours'}
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <InputField
              id="open-time"
              type="time"
              dir="ltr"
              label={isAr ? 'وقت الفتح' : 'Opening Time'}
              defaultValue="10:00"
            />
            <InputField
              id="close-time"
              type="time"
              dir="ltr"
              label={isAr ? 'وقت الإغلاق' : 'Closing Time'}
              defaultValue="02:00"
            />
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {isAr
              ? 'فترة الذروة تبدأ افتراضياً من الساعة 18:00 حتى الإغلاق.'
              : 'Peak hours default from 18:00 until closing time.'}
          </p>
          <div className="mt-auto">
            <Button
              type="button"
              variant="primary"
              onClick={() => setSaved(true)}
            >
              {isAr ? 'حفظ الإعدادات' : 'Save Changes'}
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  )
}
