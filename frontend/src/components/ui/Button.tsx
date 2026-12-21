import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type ButtonVariant = 'primary' | 'secondary' | 'tertiary'
type ButtonSize = 'default' | 'compact'

const baseClasses =
  'inline-flex items-center justify-center font-label transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary'

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-light-primary hover:bg-light-primary-dark active:bg-light-primary-dark text-light-on-primary focus-visible:ring-offset-2',
  secondary:
    'bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low text-light-on-surface',
  tertiary: 'text-light-primary hover:bg-light-primary-container/40',
}

const sizeClasses: Record<ButtonSize, string> = {
  default: 'gap-sm min-h-12 px-xl py-md rounded-md text-label-lg',
  compact: 'gap-xs min-h-10 px-lg py-sm rounded-md text-label-md',
}

function getButtonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  className = '',
) {
  return `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'default',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${getButtonClasses(variant, size, className)} cursor-pointer disabled:cursor-not-allowed`}
      {...props}
    >
      {children}
    </button>
  )
}

interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

export function ButtonLink({
  variant = 'primary',
  size = 'default',
  className = '',
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={getButtonClasses(variant, size, className)} {...props}>
      {children}
    </Link>
  )
}

interface AnchorButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

export function AnchorButton({
  variant = 'primary',
  size = 'default',
  className = '',
  children,
  ...props
}: AnchorButtonProps) {
  return (
    <a className={getButtonClasses(variant, size, className)} {...props}>
      {children}
    </a>
  )
}
