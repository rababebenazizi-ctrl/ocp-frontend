import { Home, Info, Upload, MessageSquare, Lightbulb, Shield, X } from 'lucide-react';
import SidebarItem from './SidebarItem';
import { OCPIndustrieLogo } from '../Logo/OCPIndustrieLogo';
import { useAuth } from '../../hooks/useAuth';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { profile } = useAuth();
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <div className={`
        w-64 bg-gradient-to-b from-[#1E2E4A] via-[#274569] to-[#2D5C87] dark:from-[#0F172A] dark:via-[#1E293B] dark:to-[#334155] text-white min-h-screen
        fixed left-0 top-0 flex flex-col border-r border-[#36C98E]/30 dark:border-[#36C98E]/20 shadow-xl z-50
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="px-5 py-8 border-b border-white/10 bg-gradient-to-br from-[#1E2E4A] to-[#274569] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#36C98E]/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[#3BA3F2]/10 to-transparent rounded-full blur-2xl" />

          <div className="flex items-start justify-between relative z-10">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <OCPIndustrieLogo size="md" showText={false} />
                <div>
                  <h2 className="text-lg font-bold text-white tracking-tight leading-none">
                    OCP Smart
                  </h2>
                  <p className="text-sm font-medium text-[#36C98E] leading-none mt-0.5">
                    Industrie
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-0.5 w-6 bg-gradient-to-r from-[#36C98E] to-transparent rounded-full" />
                <p className="text-xs text-white/60 font-medium">
                  Plateforme Intelligente
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-1.5 hover:bg-white/10 rounded-lg transition-all hover:scale-110"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <div className="mb-6">
            <p className="text-xs text-white/40 uppercase tracking-wider mb-3 px-4 font-semibold">PRINCIPAL</p>
            <SidebarItem icon={Home} label="Tableau de bord" to="/" onClick={onClose} />
            <SidebarItem icon={Info} label="À propos" to="/about" onClick={onClose} />
          </div>

          <div className="mb-6">
            <p className="text-xs text-white/40 uppercase tracking-wider mb-3 px-4 font-semibold">SERVICES</p>
            <SidebarItem icon={Upload} label="Importation" to="/docs-uploader" onClick={onClose} />
            <SidebarItem icon={MessageSquare} label="Assistant IA" to="/assistant" onClick={onClose} />
            <SidebarItem icon={Lightbulb} label="Solutions" to="/smart-solution" onClick={onClose} />
          </div>

          {profile?.is_admin && (
            <div className="mb-6">
              <p className="text-xs text-white/40 uppercase tracking-wider mb-3 px-4 font-semibold">ADMINISTRATION</p>
              <SidebarItem icon={Shield} label="Gestion des accès" to="/access-management" onClick={onClose} />
            </div>
          )}
        </nav>
      </div>
    </>
  );
}
