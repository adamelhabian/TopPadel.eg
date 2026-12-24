import { useState } from 'react'
import { Badge } from '../../../components/ui/Badge'
import { Card } from '../../../components/ui/Card'
import { useLanguage } from '../../../context/language'
import { AdminLayout } from '../components/AdminLayout'
import { mockOptionalModules } from '../mockData'

export function OptionalModulesPage() {
  const { lang } = useLanguage()
  const isAr = lang === 'ar'
  const [modules, setModules] = useState(mockOptionalModules)

  const toggleModule = (id: string) => {
    setModules((prev) =>
      prev.map((m) => (m.id === id ? { ...m, enabled: !m.enabled } : m))
    )
  }

  return (
    <AdminLayout
      title={isAr ? 'الوحدات الاختيارية' : 'Optional Modules'}
      subtitle={isAr ? 'تفعيل أو تعطيل المزايا الإضافية في المنصة' : 'Toggle optional platform capabilities'}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {modules.map((mod) => (
          <Card key={mod.id} className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-headline text-title-md">
                {isAr ? mod.titleAr : mod.titleEn}
              </h2>
              <Badge variant={mod.enabled ? 'success' : 'neutral'}>
                {mod.enabled
                  ? isAr ? 'مفعّل' : 'Enabled'
                  : isAr ? 'معطّل' : 'Disabled'}
              </Badge>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {isAr ? mod.descAr : mod.descEn}
            </p>
            <div className="mt-auto pt-1">
              <button
                type="button"
                onClick={() => toggleModule(mod.id)}
                className={`px-4 py-1.5 rounded-md font-label text-label-md border cursor-pointer transition-colors ${
                  mod.enabled
                    ? 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                    : 'bg-light-primary text-light-on-primary border-light-primary hover:bg-light-primary-dark'
                }`}
              >
                {mod.enabled
                  ? isAr ? 'تعطيل' : 'Disable'
                  : isAr ? 'تفعيل' : 'Enable'}
              </button>
            </div>
          </Card>
        ))}
      </div>
    </AdminLayout>
  )
}
