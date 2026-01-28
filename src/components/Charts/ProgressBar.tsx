interface ProgressBarProps {
  label: string;
  value: number;
  max: number;
  color?: string;
  showPercentage?: boolean;
}

export default function ProgressBar({
  label,
  value,
  max,
  color = 'bg-[#009639]',
  showPercentage = true
}: ProgressBarProps) {
  const percentage = Math.round((value / max) * 100);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[#1A1F2C]">{label}</span>
        {showPercentage && (
          <span className="text-sm font-bold text-[#009639]">{percentage}%</span>
        )}
      </div>
      <div className="relative w-full h-3 bg-[#F3F4F6] rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all duration-500 ease-out shadow-sm`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex items-center justify-between text-xs text-[#6B7280]">
        <span>{value}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}
