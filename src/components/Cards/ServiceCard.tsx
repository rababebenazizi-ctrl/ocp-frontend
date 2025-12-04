import { LucideIcon, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  bgColor: string;
  iconColor: string;
  to: string;
}

export default function ServiceCard({ title, description, icon: Icon, bgColor, iconColor, to }: ServiceCardProps) {
  return (
    <Link
      to={to}
      className="relative bg-white dark:bg-[#1E293B] rounded-xl sm:rounded-2xl shadow-md border border-[#E5E7EB] dark:border-slate-700 p-4 sm:p-5 md:p-6 hover:shadow-xl hover:border-[#36C98E] hover:-translate-y-1 transition-all duration-400 group overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#36C98E]/5 to-[#3BA3F2]/5 dark:from-[#36C98E]/10 dark:to-[#3BA3F2]/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3 sm:mb-4">
          <div className={`w-12 h-12 sm:w-14 sm:h-14 ${bgColor} dark:bg-slate-700 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-md`}>
            <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${iconColor}`} />
          </div>
          <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#F9FAFB] dark:bg-slate-700 rounded-lg flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-[#36C98E] group-hover:to-[#3BA3F2] transition-all duration-400">
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#6B7280] dark:text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
          </div>
        </div>

        <div className="space-y-1.5 sm:space-y-2">
          <h3 className="text-base sm:text-lg font-bold text-[#1A1F2C] dark:text-white group-hover:text-[#36C98E] transition-colors duration-300">{title}</h3>
          <p className="text-xs sm:text-sm text-[#6B7280] dark:text-slate-400 leading-relaxed">{description}</p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#36C98E] to-[#3BA3F2] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
    </Link>
  );
}
