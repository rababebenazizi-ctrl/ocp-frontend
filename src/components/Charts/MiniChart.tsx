interface MiniChartProps {
  data: number[];
  color?: string;
  label?: string;
}

export default function MiniChart({ data, color = '#3BA3F2', label }: MiniChartProps) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  return (
    <div className="space-y-2">
      {label && <p className="text-xs font-medium text-[#6B7280]">{label}</p>}
      <div className="flex items-end gap-1 h-16">
        {data.map((value, index) => {
          const height = ((value - min) / range) * 100;
          return (
            <div
              key={index}
              className="flex-1 rounded-t transition-all duration-300 hover:opacity-75"
              style={{
                backgroundColor: color,
                height: `${Math.max(height, 10)}%`,
                minHeight: '4px'
              }}
              title={`${value}`}
            />
          );
        })}
      </div>
    </div>
  );
}
