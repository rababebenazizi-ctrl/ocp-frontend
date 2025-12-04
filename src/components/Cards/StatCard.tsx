import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: string;
  trend?: 'up' | 'down';
  bgColor: string;
  iconColor: string;
}

export default function StatCard({ title, value, icon: Icon, change, trend, bgColor, iconColor }: StatCardProps) {
  return (
    <div className="relative bg-white dark:bg-[#1E293B] rounded-xl sm:rounded-2xl shadow-md border border-[#E5E7EB] dark:border-slate-700 p-4 sm:p-5 md:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-400 group overflow-hidden">
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#36C98E]/5 to-[#3BA3F2]/5 dark:from-[#36C98E]/10 dark:to-[#3BA3F2]/10 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-700"></div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <p className="text-[10px] sm:text-xs font-bold text-[#6B7280] dark:text-slate-400 uppercase tracking-wider">{title}</p>
          <div className={`w-10 h-10 sm:w-12 sm:h-12 ${bgColor} dark:bg-slate-700 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}>
            <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${iconColor}`} />
          </div>
        </div>

        <div className="space-y-1.5 sm:space-y-2">
          <p className="text-2xl sm:text-3xl font-bold text-[#1A1F2C] dark:text-white group-hover:text-[#36C98E] transition-colors duration-300">{value}</p>
          {change && (
            <div className="flex items-center gap-2">
              <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${trend === 'up' ? 'bg-[#E8F8F5] dark:bg-[#36C98E]/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
                <span className={`text-xs font-bold ${trend === 'up' ? 'text-[#36C98E]' : 'text-red-500 dark:text-red-400'}`}>
                  {trend === 'up' ? '↑' : '↓'}
                </span>
                <span className={`text-[10px] sm:text-xs font-semibold ${trend === 'up' ? 'text-[#36C98E]' : 'text-red-500 dark:text-red-400'}`}>{change}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#36C98E] to-[#3BA3F2] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
    </div>
  );
}
