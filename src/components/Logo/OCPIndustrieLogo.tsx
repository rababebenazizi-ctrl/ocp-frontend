interface OCPIndustrieLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl';
  className?: string;
  showText?: boolean;
}

export function OCPIndustrieLogo({ size = 'md', className = '', showText = false }: OCPIndustrieLogoProps) {
  const sizes = {
    sm: 50,
    md: 120,
    lg: 160,
    xl: 220,
    xxl: 280,
    xxxl: 350,
  };

  const dimension = sizes[size];

  return (
    <div className={`flex items-center gap-6 ${className}`}>
      <img
        src="/ocp-group-l-start-up-1-1-1-1-1-1-1_(1) copy copy.png"
        alt="OCP Logo"
        className="object-contain"
        style={{
          width: dimension,
          height: dimension,
          imageRendering: 'high-quality'
        }}
      />

      {showText && (
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">OCP Smart</span>
          <span className="text-lg font-medium text-[#009639] dark:text-[#40B76A] leading-tight">Industrie</span>
        </div>
      )}
    </div>
  );
}
