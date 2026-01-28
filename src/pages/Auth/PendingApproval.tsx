import { useEffect } from 'react';
import { Clock, LogOut, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { OCPIndustrieLogo } from '../../components/Logo/OCPIndustrieLogo';

export default function PendingApproval() {
  const { signOut, profile, refreshProfile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Vérifier le statut toutes les 3 secondes
    const interval = setInterval(async () => {
      await refreshProfile();
      if (profile?.access_status === 'approved') {
        navigate('/', { replace: true });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [profile?.access_status, navigate, refreshProfile]);

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <OCPIndustrieLogo size="sm" showText={false} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">OCP Smart Industrie</h1>
        </div>

        <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 p-6 sm:p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A] rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-[#F59E0B]" />
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-[#1A1F2C] mb-3">
              En attente d'approbation
            </h2>

            <p className="text-sm text-[#6B7280] mb-4">
              Votre compte a été créé avec succès !
            </p>

            <div className="bg-[#F3F4F6] rounded-lg p-4 mb-6">
              <p className="text-sm text-[#1A1F2C] font-medium mb-2">
                {profile?.email}
              </p>
              <p className="text-xs text-[#6B7280]">
                Un administrateur doit approuver votre demande d'accès avant que vous puissiez utiliser la plateforme.
              </p>
            </div>

            <div className="space-y-3 text-left mb-6">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-[#E8F8F5] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#009639] text-xs font-bold">1</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#1A1F2C]">Demande reçue</p>
                  <p className="text-xs text-[#6B7280]">Votre demande a été enregistrée</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-[#FEF3C7] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#F59E0B] text-xs font-bold">2</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#1A1F2C]">En attente</p>
                  <p className="text-xs text-[#6B7280]">Un admin examine votre profil</p>
                </div>
              </div>
              <div className="flex gap-3 opacity-40">
                <div className="w-6 h-6 rounded-full bg-[#E5E7EB] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#6B7280] text-xs font-bold">3</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#1A1F2C]">Accès approuvé</p>
                  <p className="text-xs text-[#6B7280]">Vous pourrez accéder à la plateforme</p>
                </div>
              </div>
            </div>

            <div className="bg-[#E8F8F5] border border-[#C8E6C9] rounded-lg p-4 mb-6">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#009639] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-[#009639]">
                  Dès que votre accès sera approuvé, vous serez automatiquement redirigé vers la plateforme.
                </p>
              </div>
            </div>

            <button
              onClick={handleSignOut}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#1A1F2C] text-gray-900 rounded-xl font-semibold hover:bg-[#374151] transition-all shadow-md"
            >
              <LogOut className="w-4 h-4" />
              Se déconnecter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
