interface OCPIndustrieLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showText?: boolean;
}

export function OCPIndustrieLogo({ size = 'md', className = '', showText = false }: OCPIndustrieLogoProps) {
  const sizes = {
    sm: 36,
    md: 44,
    lg: 56,
  };

  const dimension = sizes[size];
  const iconSize = dimension * 0.6;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className="rounded-xl bg-gradient-to-r from-[#4ECCA3] via-[#3DBEAA] to-[#5B9FE3] flex items-center justify-center shadow-lg relative overflow-hidden"
        style={{ width: dimension, height: dimension }}
      >
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M50 15 L55 20 L60 15 L65 20 L70 15 L70 30 L15 30 L15 15 L20 20 L25 15 L30 20 L35 15 L40 20 L45 15 Z"
            fill="white"
            fillOpacity="0.95"
          />

          <rect x="20" y="30" width="8" height="25" fill="white" fillOpacity="0.85" />
          <rect x="32" y="35" width="8" height="20" fill="white" fillOpacity="0.9" />
          <rect x="44" y="32" width="8" height="23" fill="white" fillOpacity="0.88" />
          <rect x="56" y="28" width="8" height="27" fill="white" fillOpacity="0.9" />

          <circle cx="35" cy="65" r="12" fill="none" stroke="white" strokeWidth="3" opacity="1" />
          <circle cx="35" cy="65" r="7" fill="none" stroke="white" strokeWidth="2.5" opacity="1" />
          <path
            d="M35 58 L35 54 M35 76 L35 72 M28 65 L24 65 M46 65 L42 65 M29.5 59.5 L26.5 56.5 M40.5 70.5 L43.5 73.5 M40.5 59.5 L43.5 56.5 M29.5 70.5 L26.5 73.5"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="1"
          />

          <circle cx="65" cy="65" r="9" fill="none" stroke="white" strokeWidth="2.5" opacity="0.95" />
          <circle cx="65" cy="65" r="5" fill="none" stroke="white" strokeWidth="2" opacity="0.95" />
          <path
            d="M65 58 L65 56 M65 74 L65 72 M58 65 L56 65 M74 65 L72 65 M59.5 59.5 L58 58 M70.5 70.5 L72 72 M70.5 59.5 L72 58 M59.5 70.5 L58 72"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.95"
          />

          <rect x="15" y="80" width="70" height="6" rx="1" fill="white" fillOpacity="0.9" />
          <rect x="20" y="75" width="8" height="5" fill="white" fillOpacity="0.95" />
          <rect x="32" y="75" width="8" height="5" fill="white" fillOpacity="0.95" />
          <rect x="44" y="75" width="8" height="5" fill="white" fillOpacity="0.95" />
          <rect x="56" y="75" width="8" height="5" fill="white" fillOpacity="0.95" />
          <rect x="68" y="75" width="8" height="5" fill="white" fillOpacity="0.95" />
        </svg>

        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className="text-base font-bold text-white leading-tight">OCP Smart</span>
          <span className="text-xs font-medium text-white/70 leading-tight">Industrie</span>
        </div>
      )}
    </div>
  );
}
