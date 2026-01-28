import { useState, useEffect } from 'react';
import { User, Lock, Trash2, Camera, Loader2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabase';
import Header from '../components/Header/Header';
import Loader from '../components/Loader';
import { useLanguage } from '../hooks/useLanguage';

export default function Settings() {
  const { profile, updateProfile, updatePassword, refreshProfile } = useAuth();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [avatarKey, setAvatarKey] = useState(Date.now());

  const [fullName, setFullName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setPageLoading(false);
    }, 2000);

    if (profile) {
      setFullName(profile.full_name || '');
      setPageLoading(false);
      clearTimeout(timer);
    }

    return () => clearTimeout(timer);
  }, [profile]);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    const { error } = await updateProfile({ full_name: fullName });

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: t.settings.profileUpdated });
    }
    setLoading(false);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setMessage({ type: 'error', text: t.settings.pleaseUploadImage });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage({ type: 'error', text: t.settings.imageTooLarge });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    const fileExt = file.name.split('.').pop();
    const fileName = `${profile?.id}-${Date.now()}.${fileExt}`;
    const filePath = `avatars/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      setMessage({ type: 'error', text: uploadError.message });
      setLoading(false);
      return;
    }

    const { data: { publicUrl } } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath);

    const { error: updateError } = await updateProfile({ avatar_url: publicUrl });

    if (updateError) {
      setMessage({ type: 'error', text: updateError.message });
    } else {
      await refreshProfile();
      setAvatarKey(Date.now());
      setMessage({ type: 'success', text: t.settings.profilePictureUpdated });
    }
    setLoading(false);
  };

  const handleAvatarDelete = async () => {
    if (!profile?.avatar_url) return;

    setLoading(true);
    setMessage({ type: '', text: '' });

    const { error: updateError } = await updateProfile({ avatar_url: null });

    if (updateError) {
      setMessage({ type: 'error', text: updateError.message });
    } else {
      await refreshProfile();
      setAvatarKey(Date.now());
      setMessage({ type: 'success', text: t.settings.profilePictureRemoved });
    }
    setLoading(false);
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (!newPassword.trim() || !confirmPassword.trim()) {
      setMessage({ type: 'error', text: t.settings.pleaseFillAllFields });
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: t.settings.passwordsNotMatch });
      return;
    }

    if (newPassword.length < 8) {
      setMessage({ type: 'error', text: t.settings.passwordMinLength });
      return;
    }

    if (!/[A-Z]/.test(newPassword)) {
      setMessage({ type: 'error', text: t.settings.passwordNeedUppercase });
      return;
    }

    if (!/[a-z]/.test(newPassword)) {
      setMessage({ type: 'error', text: t.settings.passwordNeedLowercase });
      return;
    }

    if (!/[0-9]/.test(newPassword)) {
      setMessage({ type: 'error', text: t.settings.passwordNeedNumber });
      return;
    }

    setLoading(true);

    try {
      const { error } = await updatePassword(newPassword);

      if (error) {
        setMessage({ type: 'error', text: error.message });
      } else {
        setMessage({ type: 'success', text: t.settings.passwordChanged });
        setNewPassword('');
        setConfirmPassword('');
        setTimeout(() => {
          setMessage({ type: '', text: '' });
        }, 5000);
      }
    } catch (error) {
      setMessage({ type: 'error', text: t.settings.unexpectedError });
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white dark:bg-[#0D1F1A]">
        <Loader size="lg" text={t.settings.loadingProfile} />
      </div>
    );
  }

  return (
    <>
      <Header title={t.settings.title} subtitle={t.settings.subtitle} />

      <div className="pl-20 pr-4 pt-4 pb-4 sm:pl-6 sm:pr-6 sm:pt-6 sm:pb-6 lg:pl-8 lg:pr-8 lg:pt-8 lg:pb-8 max-w-4xl mx-auto space-y-6 min-h-screen bg-white dark:bg-[#0D1F1A]">
        {message.text && (
          <div
            className={`px-4 py-3 rounded-xl ${
              message.type === 'error'
                ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400'
                : 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400'
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="bg-white dark:bg-[#152821] rounded-2xl shadow-md p-4 sm:p-6 lg:p-8">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mr-4">
              <User className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{t.settings.profileSettings}</h2>
              <p className="text-slate-600 dark:text-slate-400">{t.settings.manageAccount}</p>
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">{t.settings.profilePicture}</label>
            <div className="flex items-center gap-6">
              <div className="relative">
                {profile?.avatar_url ? (
                  <img
                    src={`${profile.avatar_url}?t=${avatarKey}`}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover"
                    key={avatarKey}
                  />
                ) : (
                  <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                    {profile?.full_name?.[0]?.toUpperCase() || profile?.email?.[0]?.toUpperCase()}
                  </div>
                )}
                <label className="absolute bottom-0 right-0 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-green-700 transition-colors">
                  <Camera className="w-4 h-4 text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                    disabled={loading}
                  />
                </label>
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{t.settings.uploadNewPicture}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">{t.settings.imageSpecs}</p>
                {profile?.avatar_url && (
                  <button
                    onClick={handleAvatarDelete}
                    disabled={loading}
                    className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Trash2 className="w-4 h-4" />
                    {t.settings.removePhoto}
                  </button>
                )}
              </div>
            </div>
          </div>

          <form onSubmit={handleProfileUpdate} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{t.settings.fullName}</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 dark:border-[#234D3E] rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 dark:focus:ring-green-500 text-slate-900 dark:text-white bg-white dark:bg-[#0D1F1A] font-medium"
                placeholder={t.settings.enterFullName}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{t.settings.emailAddress}</label>
              <input
                type="email"
                value={profile?.email || ''}
                disabled
                className="w-full px-4 py-3 border border-slate-300 dark:border-[#234D3E] rounded-xl bg-slate-50 dark:bg-[#0D1F1A] text-slate-500 dark:text-slate-400 cursor-not-allowed"
              />
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.settings.emailCannotChange}</p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-500 hover:to-green-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {t.settings.updating}
                </>
              ) : (
                t.settings.updateProfile
              )}
            </button>
          </form>
        </div>

        <div className="bg-white dark:bg-[#152821] rounded-2xl shadow-md p-4 sm:p-6 lg:p-8">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center mr-4">
              <Lock className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{t.settings.changePassword}</h2>
              <p className="text-slate-600 dark:text-slate-400">{t.settings.updatePassword}</p>
            </div>
          </div>

          <form onSubmit={handlePasswordChange} className="space-y-6">
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 mb-4">
              <p className="text-sm text-green-800 dark:text-green-400 font-medium mb-1">
                {t.settings.passwordMustContain}
              </p>
              <p className="text-sm text-green-700 dark:text-green-400">
                {t.settings.passwordExample} <span className="font-mono font-bold">Motdepasse1</span>
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{t.settings.newPassword}</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  if (message.text) setMessage({ type: '', text: '' });
                }}
                className="w-full px-4 py-3 border border-slate-300 dark:border-[#234D3E] rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 dark:focus:ring-orange-400 text-slate-900 dark:text-white bg-white dark:bg-[#0D1F1A]"
                placeholder="Exemple: Motdepasse1"
              />
              <div className="mt-3 space-y-2 bg-slate-50 dark:bg-[#0D1F1A] rounded-xl p-4">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">{t.settings.passwordRequirements}</p>
                <p className={`text-sm font-medium flex items-center gap-2 ${newPassword.length >= 8 ? 'text-green-600' : 'text-slate-500'}`}>
                  <span className="text-lg">{newPassword.length >= 8 ? '✓' : '○'}</span>
                  {t.settings.atLeast8Chars}
                </p>
                <p className={`text-sm font-medium flex items-center gap-2 ${/[A-Z]/.test(newPassword) ? 'text-green-600' : 'text-slate-500'}`}>
                  <span className="text-lg">{/[A-Z]/.test(newPassword) ? '✓' : '○'}</span>
                  {t.settings.oneUppercase}
                </p>
                <p className={`text-sm font-medium flex items-center gap-2 ${/[a-z]/.test(newPassword) ? 'text-green-600' : 'text-slate-500'}`}>
                  <span className="text-lg">{/[a-z]/.test(newPassword) ? '✓' : '○'}</span>
                  {t.settings.oneLowercase}
                </p>
                <p className={`text-sm font-medium flex items-center gap-2 ${/[0-9]/.test(newPassword) ? 'text-green-600' : 'text-slate-500'}`}>
                  <span className="text-lg">{/[0-9]/.test(newPassword) ? '✓' : '○'}</span>
                  {t.settings.oneNumber}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{t.settings.confirmPassword}</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (message.text) setMessage({ type: '', text: '' });
                }}
                className="w-full px-4 py-3 border border-slate-300 dark:border-[#234D3E] rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 dark:focus:ring-orange-400 text-slate-900 dark:text-white bg-white dark:bg-[#0D1F1A]"
                placeholder="••••••••"
              />
              {confirmPassword && confirmPassword !== newPassword && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{t.settings.passwordsDontMatch}</p>
              )}
              {confirmPassword && confirmPassword === newPassword && newPassword && (
                <p className="mt-1 text-xs text-green-600 dark:text-green-400">✓ {t.settings.passwordsMatch}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-orange-400 to-orange-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-orange-500 hover:to-orange-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {t.settings.updating}
                </>
              ) : (
                t.settings.changePassword
              )}
            </button>
          </form>
        </div>

        <div className="bg-white dark:bg-[#152821] rounded-2xl shadow-md p-8 border-2 border-red-200 dark:border-red-800">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center mr-4">
              <Trash2 className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{t.settings.deleteAccount}</h2>
              <p className="text-slate-600 dark:text-slate-400">{t.settings.deleteAccountDesc}</p>
            </div>
          </div>

          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
            <p className="text-sm text-red-800 dark:text-red-400 font-medium">{t.settings.deleteWarning}</p>
            <p className="text-sm text-red-700 dark:text-red-400 mt-1">
              {t.settings.deleteWarningDesc}
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                {t.settings.typeDeleteToConfirm} <span className="font-bold">{t.settings.delete}</span> {t.settings.toConfirm}
              </label>
              <input
                type="text"
                value={deleteConfirm}
                onChange={(e) => setDeleteConfirm(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 dark:border-[#234D3E] rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400 text-slate-900 dark:text-white bg-white dark:bg-[#0D1F1A] font-medium"
                placeholder={t.settings.delete}
              />
            </div>

            <button
              disabled={deleteConfirm !== t.settings.delete}
              className="bg-gradient-to-r from-red-500 to-red-700 text-white px-6 py-3 rounded-xl font-semibold hover:from-red-600 hover:to-red-800 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Trash2 className="w-5 h-5" />
              {t.settings.deleteAccount}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
