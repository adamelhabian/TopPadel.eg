import { useState } from 'react'
import { Alert } from '../../../components/ui/Alert'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { InputField } from '../../../components/ui/InputField'
import { useLanguage } from '../../../context/language'
import { AdminLayout } from '../components/AdminLayout'

export function AdminSettingsPage() {
  const { lang } = useLanguage()
  const isAr = lang === 'ar'
  const [saved, setSaved] = useState(false)

  return (
    <AdminLayout
      title={isAr ? 'الإعدادات العامة والأمان' : 'General Settings & Security'}
      subtitle={isAr ? 'بيانات النادي، حسابات الدفع، وإعدادات الحماية' : 'Club details, payment accounts, and security preferences'}
    >
      {saved && (
        <Alert variant="success">
          {isAr ? 'تم حفظ الإعدادات محلياً (معاينة).' : 'Settings saved locally (preview).'}
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="flex flex-col gap-4">
          <h2 className="font-headline text-title-lg">
            {isAr ? 'بيانات النادي' : 'Club Information'}
          </h2>
          <InputField
            id="club-name"
            label={isAr ? 'اسم النادي' : 'Club Name'}
            defaultValue="TopPadel"
          />
          <InputField
            id="club-phone"
            dir="ltr"
            label={isAr ? 'رقم التواصل / واتساب' : 'Contact Phone / WhatsApp'}
            defaultValue="+20 10 XXXX XXXX"
          />
          <InputField
            id="club-email"
            type="email"
            dir="ltr"
            label={isAr ? 'البريد الإلكتروني' : 'Email Address'}
            defaultValue="contact@toppadel.placeholder"
          />
        </Card>

        <Card className="flex flex-col gap-4">
          <h2 className="font-headline text-title-lg">
            {isAr ? 'حسابات استقبال العربون' : 'Deposit Payment Accounts'}
          </h2>
          <InputField
            id="instapay-account"
            dir="ltr"
            label="InstaPay"
            defaultValue="[TopPadel InstaPay Placeholder]"
          />
          <InputField
            id="vodafone-cash"
            dir="ltr"
            label="Vodafone Cash"
            defaultValue="[010 XXXX XXXX]"
          />
          <div className="mt-auto">
            <Button
              type="button"
              variant="primary"
              onClick={() => setSaved(true)}
            >
              {isAr ? 'حفظ الإعدادات' : 'Save Settings'}
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  )
}
