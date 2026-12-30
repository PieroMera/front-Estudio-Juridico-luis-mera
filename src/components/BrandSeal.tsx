interface BrandSealProps {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg'
}

export function BrandSeal({ variant = 'light', size = 'md' }: BrandSealProps) {
  const dimensions =
    size === 'sm'
      ? 'h-9 w-9 text-[11px]'
      : size === 'lg'
        ? 'h-14 w-14 text-lg'
        : 'h-10 w-10 text-xs'

  const colors =
    variant === 'light'
      ? 'border-brass-400/75 text-ivory-50 bg-navy-950/60'
      : 'border-brass-500 text-navy-900 bg-ivory-50'

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center border font-display font-semibold tracking-[0.06em] ${dimensions} ${colors}`}
      aria-hidden="true"
    >
      <span className="pointer-events-none absolute inset-[3px] border border-current/25" />
      <span>M&amp;A</span>
    </div>
  )
}
