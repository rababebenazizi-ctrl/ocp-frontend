interface BarData {
  label: string;
  value: number;
  color?: string;
}

interface BarChartProps {
  data: BarData[];
  title: string;
  valueFormatter?: (value: number) => string;
}

export default function BarChart({ data, title, valueFormatter }: BarChartProps) {
  const maxValue = Math.max(...data.map(d => d.value));

  const defaultColors = [
    '#3BA3F2',
    '#36C98E',
    '#FF9800',
    '#9C27B0',
    '#F44336',
    '#4CAF50'
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg border border-[#E5E7EB] p-6">
      <h3 className="text-lg font-bold text-[#1A1F2C] mb-6">{title}</h3>
      <div className="space-y-4">
        {data.map((item, index) => {
          const percentage = (item.value / maxValue) * 100;
          const color = item.color || defaultColors[index % defaultColors.length];

          return (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#1A1F2C]">{item.label}</span>
                <span className="text-sm font-bold text-[#6B7280]">
                  {valueFormatter ? valueFormatter(item.value) : item.value}
                </span>
              </div>
              <div className="w-full bg-[#F3F4F6] rounded-full h-3 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: color
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
