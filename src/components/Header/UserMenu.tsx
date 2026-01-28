import { useState, useRef, useEffect } from 'react';
import { Settings, LogOut, Sun, Moon, Monitor, Check, Languages } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../hooks/useLanguage';
import UserAvatar from './UserAvatar';

export default function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { profile, signOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState('User');

  useEffect(() => {
    if (profile?.full_name) {
      setDisplayName(profile.full_name);
    } else if (profile?.email) {
      setDisplayName(profile.email);
    }
  }, [profile?.full_name, profile?.email]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setIsOpen(false);
    await signOut();
  };

  const themeIcons = {
    light: Sun,
    dark: Moon,
    system: Monitor
  };

  const themeLabels = {
    light: t.common.light,
    dark: t.common.dark,
    system: t.common.system
  };

  const languageLabels = {
    fr: t.common.french,
    en: t.common.english
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="hover:opacity-80 transition-opacity"
      >
        <UserAvatar
          name={displayName}
          avatarUrl={profile?.avatar_url}
          size="md"
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-72 bg-white dark:bg-[#152821] rounded-xl shadow-lg border border-slate-200 dark:border-[#1D3A2F] py-2 z-50">
          <div className="px-4 py-4 border-b border-slate-200 dark:border-[#1D3A2F]">
            <div className="flex items-center gap-3">
              <UserAvatar
                name={displayName}
                avatarUrl={profile?.avatar_url}
                size="lg"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#1A1A1C] dark:text-white truncate">
                  {displayName}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {profile?.email}
                </p>
              </div>
            </div>
          </div>

          <div className="px-4 py-2">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">{t.common.theme}</p>
            <div className="space-y-1">
              {(['light', 'dark', 'system'] as const).map((themeOption) => {
                const Icon = themeIcons[themeOption];
                return (
                  <button
                    key={themeOption}
                    onClick={() => setTheme(themeOption)}
                    className="w-full flex items-center justify-between px-3 py-2 text-sm text-[#1A1A1C] dark:text-white hover:bg-[#F4F7FA] dark:hover:bg-[#0D1F1A] rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                      <span className="font-medium">{themeLabels[themeOption]}</span>
                    </div>
                    {theme === themeOption && (
                      <Check className="w-4 h-4 text-[#009639] dark:text-[#009639]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-[#1D3A2F] my-2"></div>

          <div className="px-4 py-2">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">{t.common.language}</p>
            <div className="space-y-1">
              {(['fr', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className="w-full flex items-center justify-between px-3 py-2 text-sm text-[#1A1A1C] dark:text-white hover:bg-[#F4F7FA] dark:hover:bg-[#0D1F1A] rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Languages className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                    <span className="font-medium">{languageLabels[lang]}</span>
                  </div>
                  {language === lang && (
                    <Check className="w-4 h-4 text-[#009639] dark:text-[#009639]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-[#1D3A2F] my-2"></div>

          <button
            onClick={() => {
              navigate('/settings');
              setIsOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#1A1A1C] dark:text-white hover:bg-[#F4F7FA] dark:hover:bg-[#0D1F1A] transition-colors"
          >
            <Settings className="w-4 h-4 text-[#009639] dark:text-[#009639]" />
            <span className="font-medium">{t.common.settings}</span>
          </button>

          <div className="border-t border-slate-200 dark:border-[#1D3A2F] my-2"></div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="font-medium">{t.common.logout}</span>
          </button>
        </div>
      )}
    </div>
  );
}
