import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { OCPIndustrieLogo } from '../../components/Logo/OCPIndustrieLogo';

export default function LoginWithCode() {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const { signInWithOTP, verifyOTP } = useAuth();
  const navigate = useNavigate();

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await signInWithOTP(email);

    if (error) {
      setError('Erreur lors de l\'envoi du code. Vérifiez votre email.');
      setLoading(false);
    } else {
      setCodeSent(true);
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await verifyOTP(email, code);

    if (error) {
      setError('Code invalide ou expiré. Veuillez réessayer.');
      setLoading(false);
    } else {
      navigate('/');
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
          <p className="text-white/70">Connexion avec code de vérification</p>
        </div>

        <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-6 sm:p-8">
          {!codeSent ? (
            <>
              <div className="mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-[#1A1F2C] mb-2">Recevoir un code</h2>
                <p className="text-sm text-[#6B7280] mb-3">
                  Entrez votre email et nous vous enverrons un code de vérification à 6 chiffres.
                </p>
                <div className="bg-[#E3F2FD] border border-[#90CAF9] text-[#1565C0] px-4 py-3 rounded-xl text-xs">
                  Cette option est réservée aux comptes existants. Pour créer un nouveau compte, utilisez le lien ci-dessous.
                </div>
              </div>

              <form onSubmit={handleSendCode} className="space-y-6">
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
                    'Envoyer le code'
                  )}
                </button>
              </form>

              <div className="mt-6 space-y-3">
                <Link
                  to="/login"
                  className="flex items-center justify-center gap-2 text-sm text-[#6B7280] hover:text-[#36C98E] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Connexion avec mot de passe
                </Link>
                <p className="text-center text-sm text-[#6B7280]">
                  Vous n'avez pas de compte ?{' '}
                  <Link
                    to="/register"
                    className="text-[#36C98E] hover:text-[#2EAF7B] font-semibold"
                  >
                    Créer un compte
                  </Link>
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9] rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-[#36C98E]" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#1A1F2C] mb-2 text-center">Code envoyé !</h2>
                <p className="text-sm text-[#6B7280] text-center mb-2">
                  Un code à 6 chiffres a été envoyé à <strong className="text-[#1A1F2C]">{email}</strong>
                </p>
                <p className="text-xs text-[#6B7280] text-center">
                  Le code expire dans 60 secondes.
                </p>
              </div>

              <form onSubmit={handleVerifyCode} className="space-y-6">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-[#1A1F2C] mb-2 text-center">
                    Code de vérification
                  </label>
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    className="w-full px-4 py-3 border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#36C98E] text-center text-2xl font-bold tracking-widest"
                    placeholder="000000"
                    maxLength={6}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || code.length !== 6}
                  className="w-full bg-gradient-to-r from-[#36C98E] to-[#3BA3F2] text-white py-3 rounded-xl font-semibold hover:from-[#2EAF7B] hover:to-[#2389D9] transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Vérification...
                    </>
                  ) : (
                    'Vérifier le code'
                  )}
                </button>
              </form>

              <div className="mt-6 space-y-3 text-center">
                <button
                  onClick={handleSendCode}
                  disabled={loading}
                  className="text-sm text-[#36C98E] hover:text-[#2EAF7B] font-medium disabled:opacity-50"
                >
                  Renvoyer le code
                </button>
                <div>
                  <Link
                    to="/login"
                    className="flex items-center justify-center gap-2 text-sm text-[#6B7280] hover:text-[#36C98E] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Retour à la connexion
                  </Link>
                </div>
                <p className="text-sm text-[#6B7280]">
                  Vous n'avez pas de compte ?{' '}
                  <Link
                    to="/register"
                    className="text-[#36C98E] hover:text-[#2EAF7B] font-semibold"
                  >
                    Créer un compte
                  </Link>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
