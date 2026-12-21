import logoUrl from '../assets/toppadel-logo.png'

interface BrandLogoProps {
  className?: string
  imgClassName?: string
}

export function BrandLogo({
  className = '',
  imgClassName = 'h-10 sm:h-12 w-auto object-contain',
}: BrandLogoProps) {
  return (
    <span
      className={`bg-light-surface-container-lowest inline-flex items-center shrink-0 ${className}`}
    >
      <img
        src={logoUrl}
        alt="TopPadel"
        className={`object-contain select-none ${imgClassName}`}
      />
    </span>
  )
}
