interface LogoMarkProps {
  size?: number
  className?: string
}

export function LogoMark({ size = 32, className }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="url(#logo-gradient)" />
      <text
        x="16"
        y="22"
        textAnchor="middle"
        fontFamily="ui-monospace, 'Cascadia Code', 'Source Code Pro', monospace"
        fontSize="13"
        fontWeight="600"
        fill="white"
        letterSpacing="-0.5"
      >
        &lt;/&gt;
      </text>
      <defs>
        <linearGradient id="logo-gradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
    </svg>
  )
}
