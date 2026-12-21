import type { ReactNode } from 'react'

type CardVariant = 'elevated' | 'outlined'

interface CardProps {
  variant?: CardVariant
  className?: string
  children: ReactNode
}

const variantClasses: Record<CardVariant, string> = {
  elevated:
    'bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm',
  outlined:
    'bg-light-surface-container-low border border-light-outline-variant rounded-md p-4',
}

export function Card({
  variant = 'elevated',
  className = '',
  children,
}: CardProps) {
  return (
    <article className={`${variantClasses[variant]} ${className}`}>
      {children}
    </article>
  )
}
