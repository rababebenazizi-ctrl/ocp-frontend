import { Home, Info, Upload, MessageSquare, Lightbulb, X } from 'lucide-react';
import SidebarItem from './SidebarItem';
import { OCPIndustrieLogo } from '../Logo/OCPIndustrieLogo';
import { useLanguage } from '../../hooks/useLanguage';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { t, language } = useLanguage();
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <div className={`
        w-64 bg-white dark:bg-[#0D1F1A] text-gray-800 dark:text-white min-h-screen
        fixed left-0 top-0 flex flex-col border-r border-gray-200 dark:border-[#1D3A2F] shadow-lg z-50
        transition-all duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="px-5 py-6 border-b border-gray-200 dark:border-[#1D3A2F] bg-white dark:bg-[#0D1F1A] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-50 dark:from-green-900/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-green-50 dark:from-green-900/20 to-transparent rounded-full blur-2xl" />

          <div className="flex items-start justify-between relative z-10">
            <div className="flex-1">
              <div className="flex items-center gap-3.5">
                <OCPIndustrieLogo size="sm" showText={false} />
                <div className="flex flex-col">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight leading-tight">
                    OCP Smart
                  </h2>
                  <p className="text-base font-semibold text-[#009639] dark:text-[#40B76A] leading-tight mt-0.5">
                    Industrie
                  </p>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-1.5 hover:bg-gray-100 dark:hover:bg-[#0D1F1A] rounded-lg transition-all hover:scale-110 text-gray-600 dark:text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <div className="mb-6">
            <p className="text-xs text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-3 px-4 font-semibold">{language === 'fr' ? 'PRINCIPAL' : 'MAIN'}</p>
            <SidebarItem icon={Home} label={t.nav.dashboard} to="/" onClick={onClose} />
            <SidebarItem icon={Info} label={t.nav.about} to="/about" onClick={onClose} />
          </div>

          <div className="mb-6">
            <p className="text-xs text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-3 px-4 font-semibold">{language === 'fr' ? 'SERVICES' : 'SERVICES'}</p>
            <SidebarItem icon={Upload} label={t.nav.docsUploader} to="/docs-uploader" onClick={onClose} />
            <SidebarItem icon={MessageSquare} label={t.nav.assistant} to="/assistant" onClick={onClose} />
            <SidebarItem icon={Lightbulb} label={t.nav.smartSolution} to="/smart-solution" onClick={onClose} />
          </div>
        </nav>
      </div>
    </>
  );
}
