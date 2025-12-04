import { Clock, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { OCPIndustrieLogo } from '../../components/Logo/OCPIndustrieLogo';

export default function PendingApproval() {
  const { signOut, profile } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E2E4A] via-[#274569] to-[#1E2E4A] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <OCPIndustrieLogo size="lg" showText={false} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">OCP Smart Industrie</h1>
        </div>

        <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-6 sm:p-8">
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
                  <span className="text-[#36C98E] text-xs font-bold">1</span>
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

            <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-lg p-4 mb-6">
              <p className="text-xs text-[#1E40AF]">
                Vous recevrez un email dès que votre accès sera approuvé. Vous pourrez ensuite vous reconnecter.
              </p>
            </div>

            <button
              onClick={() => signOut()}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#1A1F2C] text-white rounded-xl font-semibold hover:bg-[#374151] transition-all shadow-md"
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
