import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { OCPIndustrieLogo } from '../../components/Logo/OCPIndustrieLogo';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isValidToken, setIsValidToken] = useState<boolean | null>(null);
  const { updatePassword, session } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (session) {
      setIsValidToken(true);
    } else {
      const checkHash = () => {
        const hashParams = new URLSearchParams(window.location.hash.substring(1));
        const accessToken = hashParams.get('access_token');
        const type = hashParams.get('type');

        if (type === 'recovery' && accessToken) {
          setIsValidToken(true);
        } else {
          setIsValidToken(false);
        }
      };

      checkHash();
    }
  }, [session]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!password.trim() || !confirmPassword.trim()) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    if (password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères');
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setError('Le mot de passe doit contenir au moins une majuscule');
      return;
    }

    if (!/[a-z]/.test(password)) {
      setError('Le mot de passe doit contenir au moins une minuscule');
      return;
    }

    if (!/[0-9]/.test(password)) {
      setError('Le mot de passe doit contenir au moins un chiffre');
      return;
    }

    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    setLoading(true);

    try {
      const { error } = await updatePassword(password);

      if (error) {
        setError(error.message || 'Une erreur est survenue. Veuillez réessayer.');
        setLoading(false);
      } else {
        setSuccess(true);
        setLoading(false);
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      }
    } catch (err) {
      setError('Une erreur inattendue est survenue');
      setLoading(false);
    }
  };

  if (isValidToken === null) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-gray-900 animate-spin mx-auto mb-4" />
          <p className="text-gray-900/70">Vérification en cours...</p>
        </div>
      </div>
    );
  }

  if (isValidToken === false) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="w-full max-w-lg">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <OCPIndustrieLogo size="lg" showText={false} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">OCP Smart Industrie</h1>
          </div>

          <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 p-6 sm:p-8 text-center">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1A1F2C] mb-3">Lien invalide ou expiré</h2>
            <p className="text-sm text-[#6B7280] mb-6">
              Ce lien de réinitialisation n'est plus valide. Veuillez demander un nouveau lien.
            </p>
            <button
              onClick={() => navigate('/forgot-password')}
              className="w-full bg-[#009639] text-gray-900 py-3 rounded-xl font-semibold hover:bg-[#007A2E] transition-all shadow-md"
            >
              Demander un nouveau lien
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <OCPIndustrieLogo size="lg" showText={false} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">OCP Smart Industrie</h1>
          <p className="text-gray-900/70">Créez un nouveau mot de passe</p>
        </div>

        <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 p-6 sm:p-8">
          {!success ? (
            <>
              <div className="mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-[#1A1F2C] mb-2">Nouveau mot de passe</h2>
                <p className="text-sm text-[#6B7280]">
                  Choisissez un mot de passe sécurisé avec au moins 8 caractères.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-[#1A1F2C] mb-2">
                    Nouveau mot de passe
                  </label>
                  <div className="relative">
                    <Lock className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError('');
                      }}
                      className="w-full pl-10 pr-4 py-3 border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#009639]"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                  {password && (
                    <div className="mt-2 space-y-1 bg-slate-50 p-3 rounded-lg">
                      <p className={`text-xs ${password.length >= 8 ? 'text-green-600' : 'text-slate-500'}`}>
                        {password.length >= 8 ? '✓' : '○'} Au moins 8 caractères
                      </p>
                      <p className={`text-xs ${/[A-Z]/.test(password) ? 'text-green-600' : 'text-slate-500'}`}>
                        {/[A-Z]/.test(password) ? '✓' : '○'} Une lettre majuscule
                      </p>
                      <p className={`text-xs ${/[a-z]/.test(password) ? 'text-green-600' : 'text-slate-500'}`}>
                        {/[a-z]/.test(password) ? '✓' : '○'} Une lettre minuscule
                      </p>
                      <p className={`text-xs ${/[0-9]/.test(password) ? 'text-green-600' : 'text-slate-500'}`}>
                        {/[0-9]/.test(password) ? '✓' : '○'} Un chiffre
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1A1F2C] mb-2">
                    Confirmer le mot de passe
                  </label>
                  <div className="relative">
                    <Lock className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setError('');
                      }}
                      className="w-full pl-10 pr-4 py-3 border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#009639]"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                  {confirmPassword && confirmPassword !== password && (
                    <p className="mt-1 text-xs text-red-600">Les mots de passe ne correspondent pas</p>
                  )}
                  {confirmPassword && confirmPassword === password && password && (
                    <p className="mt-1 text-xs text-green-600">✓ Les mots de passe correspondent</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#009639] text-gray-900 py-3 rounded-xl font-semibold hover:bg-[#007A2E] transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Réinitialisation...
                    </>
                  ) : (
                    'Réinitialiser le mot de passe'
                  )}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9] rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-[#009639]" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A1F2C] mb-3">Mot de passe réinitialisé !</h2>
              <p className="text-sm text-[#6B7280] mb-6">
                Votre mot de passe a été mis à jour avec succès. Vous allez être redirigé vers la page de connexion.
              </p>
              <div className="flex items-center justify-center gap-2 text-[#009639]">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm">Redirection en cours...</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
