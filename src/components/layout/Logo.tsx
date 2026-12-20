type LogoProps = {
  size?: number
  className?: string
}

/**
 * RD monogram. The main stroke follows the text colour and the accent
 * follows --color-accent, so it adapts to light and dark themes by itself.
 */
export default function Logo({ size = 28, className }: LogoProps) {
  return (
    <svg
      className={className}
      width={size}
      height={Math.round((size * 92) / 98)}
      viewBox="4 4 98 92"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        stroke="currentColor"
        strokeWidth="9"
        d="M14 9.5V86M14 14H40A16 16 0 0 1 40 46H14M36 46L56 86M56 14A36 36 0 0 1 56 86"
      />
      <path
        style={{ stroke: 'var(--color-accent)' }}
        strokeWidth="6"
        d="M68 32A20 20 0 0 1 68 68M28 62V86"
      />
    </svg>
  )
}
