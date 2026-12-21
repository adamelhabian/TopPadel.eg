import type { ReactNode } from 'react'
import { AlertCircle, CheckCircle2, Clock, Info } from 'lucide-react'

export type AlertVariant = 'info' | 'success' | 'warning' | 'error'

interface AlertProps {
  variant: AlertVariant
  icon?: ReactNode
  children: ReactNode
  className?: string
  role?: 'status' | 'alert'
}

const variantClasses: Record<AlertVariant, string> = {
  info: 'bg-light-primary-container/50 border-light-primary/20 text-light-on-primary-container',
  success:
    'bg-light-success-container border-light-success/20 text-light-on-success-container',
  warning:
    'bg-light-warning-container border-light-warning/20 text-light-on-warning-container',
  error:
    'bg-light-error-container border-light-error/20 text-light-on-error-container',
}

const defaultIcons: Record<AlertVariant, ReactNode> = {
  info: <Info className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />,
  success: (
    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
  ),
  warning: <Clock className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />,
  error: <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />,
}

export function Alert({
  variant,
  icon,
  children,
  className = '',
  role,
}: AlertProps) {
  const computedRole =
    role ?? (variant === 'error' || variant === 'warning' ? 'alert' : 'status')

  return (
    <div
      role={computedRole}
      className={`flex items-start gap-sm p-md rounded-md border ${variantClasses[variant]} ${className}`}
    >
      {icon ?? defaultIcons[variant]}
      <div className="flex-1 min-w-0 font-body text-body-sm">{children}</div>
    </div>
  )
}
