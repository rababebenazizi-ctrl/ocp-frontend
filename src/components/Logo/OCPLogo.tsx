interface OCPLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function OCPLogo({ size = 'md', className = '' }: OCPLogoProps) {
  const sizes = {
    sm: 32,
    md: 40,
    lg: 56,
  };

  const dimension = sizes[size];

  return (
    <svg
      width={dimension}
      height={dimension}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="ocpGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#34D399', stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: '#14B8A6', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#0891B2', stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      {/* Hexagon */}
      <path
        d="M50 5 L85 27.5 L85 72.5 L50 95 L15 72.5 L15 27.5 Z"
        fill="url(#ocpGradient)"
        stroke="white"
        strokeWidth="2"
      />

      {/* Industrial gear symbol */}
      <circle cx="50" cy="50" r="18" fill="white" opacity="0.95" />

      {/* Gear teeth */}
      <path
        d="M50 28 L52 32 L48 32 Z
           M72 50 L68 52 L68 48 Z
           M50 72 L48 68 L52 68 Z
           M28 50 L32 48 L32 52 Z
           M65 35 L63 38 L61 35 Z
           M65 65 L61 65 L63 62 Z
           M35 65 L39 65 L37 62 Z
           M35 35 L37 38 L39 35 Z"
        fill="url(#ocpGradient)"
      />

      {/* Center circle */}
      <circle cx="50" cy="50" r="8" fill="url(#ocpGradient)" />

      {/* Industrial lines */}
      <line x1="50" y1="42" x2="50" y2="35" stroke="url(#ocpGradient)" strokeWidth="2" />
      <line x1="50" y1="58" x2="50" y2="65" stroke="url(#ocpGradient)" strokeWidth="2" />
      <line x1="42" y1="50" x2="35" y2="50" stroke="url(#ocpGradient)" strokeWidth="2" />
      <line x1="58" y1="50" x2="65" y2="50" stroke="url(#ocpGradient)" strokeWidth="2" />
    </svg>
  );
}

export function OCPLogoSimple({ size = 'md', className = '' }: OCPLogoProps) {
  const sizes = {
    sm: 32,
    md: 40,
    lg: 56,
  };

  const dimension = sizes[size];

  return (
    <svg
      width={dimension}
      height={dimension}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="ocpGradientSimple" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#10B981', stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: '#14B8A6', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#06B6D4', stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      {/* Hexagon */}
      <path
        d="M50 8 L82 28 L82 72 L50 92 L18 72 L18 28 Z"
        fill="url(#ocpGradientSimple)"
      />

      {/* OCP Letters */}
      <text
        x="50"
        y="60"
        fontFamily="Arial, sans-serif"
        fontSize="32"
        fontWeight="bold"
        fill="white"
        textAnchor="middle"
      >
        OCP
      </text>

      {/* Industrial accent line */}
      <path
        d="M30 45 L70 45"
        stroke="white"
        strokeWidth="3"
        opacity="0.4"
      />
    </svg>
  );
}
