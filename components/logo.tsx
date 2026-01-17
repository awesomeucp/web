interface LogoProps {
  className?: string
}

export function Logo({ className = "h-9 w-9" }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={className}
    >
      <rect width="100" height="100" rx="20" className="fill-primary" />
      <g className="fill-primary-foreground">
        {/* AwesomeUCP - Network/Connection symbol */}
        {/* Center node */}
        <circle cx="50" cy="50" r="12" />
        {/* Top node */}
        <circle cx="50" cy="22" r="8" />
        {/* Bottom left node */}
        <circle cx="26" cy="68" r="8" />
        {/* Bottom right node */}
        <circle cx="74" cy="68" r="8" />
        {/* Connecting lines */}
        <rect x="48" y="30" width="4" height="12" rx="2" />
        <rect
          x="32"
          y="54"
          width="12"
          height="4"
          rx="2"
          transform="rotate(-45 38 56)"
        />
        <rect
          x="56"
          y="54"
          width="12"
          height="4"
          rx="2"
          transform="rotate(45 62 56)"
        />
      </g>
    </svg>
  )
}
