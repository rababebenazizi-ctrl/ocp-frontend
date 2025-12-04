import UserMenu from './UserMenu';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <div className="bg-white dark:bg-[#1E293B] border-b border-[#E5E7EB] dark:border-slate-700 pl-20 pr-4 lg:pl-8 lg:pr-8 py-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h1 className="text-xl lg:text-2xl font-bold text-[#1A1F2C] dark:text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-[#6B7280] dark:text-slate-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>
        <UserMenu />
      </div>
    </div>
  );
}
