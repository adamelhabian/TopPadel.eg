import type { InputHTMLAttributes } from 'react'
import { AlertCircle } from 'lucide-react'

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string
  label: string
  optionalTag?: string
  hint?: string
  error?: string
  mono?: boolean
}

export function InputField({
  id,
  label,
  optionalTag,
  hint,
  error,
  mono = false,
  className = '',
  ...props
}: InputFieldProps) {
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = error ? errorId : hint ? hintId : undefined

  return (
    <div className="flex flex-col gap-sm w-full">
      <div className="flex items-center justify-between gap-sm">
        <label
          htmlFor={id}
          className="font-label text-label-lg text-light-on-surface"
        >
          {label}
        </label>
        {optionalTag && (
          <span className="font-label text-label-md text-light-on-surface-variant">
            {optionalTag}
          </span>
        )}
      </div>

      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`w-full min-h-12 px-lg py-md rounded-md bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant/50 focus:outline-none focus:ring-2 transition-colors duration-state-change ${
          error
            ? 'border-2 border-light-error focus:border-light-error focus:ring-light-error/20'
            : 'border border-light-outline-variant focus:border-light-primary focus:ring-light-primary/20'
        } ${
          mono
            ? 'font-mono text-mono-md tabular-nums placeholder:font-body placeholder:text-body-lg'
            : 'font-body text-body-lg'
        } ${className}`}
        {...props}
      />

      {error ? (
        <span
          id={errorId}
          role="alert"
          className="font-body text-body-sm text-light-error flex items-center gap-xs"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </span>
      ) : hint ? (
        <span
          id={hintId}
          className="font-body text-body-sm text-light-on-surface-variant"
        >
          {hint}
        </span>
      ) : null}
    </div>
  )
}
