import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { OCPIndustrieLogo } from '../../components/Logo/OCPIndustrieLogo';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const { resetPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await resetPassword(email);

    if (error) {
      setError('Une erreur est survenue. Veuillez réessayer.');
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E2E4A] via-[#274569] to-[#1E2E4A] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <OCPIndustrieLogo size="lg" showText={false} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">OCP Smart Industrie</h1>
          <p className="text-white/70">Réinitialisez votre mot de passe</p>
        </div>

        <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-6 sm:p-8">
          {!success ? (
            <>
              <div className="mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-[#1A1F2C] mb-2">Mot de passe oublié ?</h2>
                <p className="text-sm text-[#6B7280]">
                  Entrez votre adresse email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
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
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#36C98E]"
                      placeholder="votre@email.com"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-[#36C98E] to-[#3BA3F2] text-white py-3 rounded-xl font-semibold hover:from-[#2EAF7B] hover:to-[#2389D9] transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    'Envoyer le lien'
                  )}
                </button>
              </form>

              <div className="mt-6">
                <Link
                  to="/login"
                  className="flex items-center justify-center gap-2 text-sm text-[#6B7280] hover:text-[#36C98E] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Retour à la connexion
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9] rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-[#36C98E]" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A1F2C] mb-3">Email envoyé !</h2>
              <p className="text-sm text-[#6B7280] mb-6">
                Un lien de réinitialisation a été envoyé à <strong className="text-[#1A1F2C]">{email}</strong>.
                Vérifiez votre boîte de réception et suivez les instructions.
              </p>
              <p className="text-xs text-[#6B7280] mb-8">
                Le lien expirera dans 1 heure.
              </p>
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#36C98E] to-[#3BA3F2] text-white rounded-xl font-semibold hover:from-[#2EAF7B] hover:to-[#2389D9] transition-all shadow-md"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour à la connexion
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
