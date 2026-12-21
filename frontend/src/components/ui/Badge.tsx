import type { ReactNode } from 'react'

type BadgeVariant = 'primary' | 'neutral' | 'success' | 'warning' | 'error'

interface BadgeProps {
  variant?: BadgeVariant
  className?: string
  children: ReactNode
}

const variantClasses: Record<BadgeVariant, string> = {
  primary: 'bg-light-primary-container text-light-on-primary-container',
  neutral: 'bg-light-surface-container text-light-on-surface',
  success: 'bg-light-success-container text-light-on-success-container',
  warning: 'bg-light-warning-container text-light-on-warning-container',
  error: 'bg-light-error-container text-light-on-error-container',
}

export function Badge({
  variant = 'primary',
  className = '',
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-xs px-md py-xs rounded-full font-label text-label-md ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
