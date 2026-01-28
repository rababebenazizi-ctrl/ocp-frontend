import { useState, useEffect } from 'react';
import { Users, CheckCircle, XCircle, Clock, Shield, Mail } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { supabase, Profile } from '../lib/supabase';
import Header from '../components/Header/Header';
import Loader from '../components/Loader';

export default function AccessManagement() {
  const { profile } = useAuth();
  const [accessRequests, setAccessRequests] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);

  useEffect(() => {
    loadAccessRequests();

    const channel = supabase
      .channel('profiles_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'profiles',
        },
        () => {
          loadAccessRequests();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const loadAccessRequests = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('access_requested_at', { ascending: false });

    if (!error && data) {
      setAccessRequests(data);
    }
    setLoading(false);
  };

  const handleApprove = async (userId: string) => {
    setProcessingId(userId);
    const { error } = await supabase
      .from('profiles')
      .update({
        access_status: 'approved',
        access_approved_at: new Date().toISOString(),
        access_approved_by: profile?.id,
      })
      .eq('id', userId);

    if (!error) {
      await loadAccessRequests();
    }
    setProcessingId(null);
  };

  const handleDeny = async (userId: string) => {
    setProcessingId(userId);
    const { error } = await supabase
      .from('profiles')
      .update({
        access_status: 'denied',
        access_approved_by: profile?.id,
      })
      .eq('id', userId);

    if (!error) {
      await loadAccessRequests();
    }
    setProcessingId(null);
  };

  const handleMakeAdmin = async (userId: string, currentStatus: boolean) => {
    setProcessingId(userId);
    const { error } = await supabase
      .from('profiles')
      .update({
        is_admin: !currentStatus,
      })
      .eq('id', userId);

    if (!error) {
      await loadAccessRequests();
    }
    setProcessingId(null);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#E8F8F5] text-[#009639] rounded-full text-xs font-medium">
            <CheckCircle className="w-3 h-3" />
            Approuvé
          </span>
        );
      case 'denied':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-medium">
            <XCircle className="w-3 h-3" />
            Refusé
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#FEF3C7] text-[#F59E0B] rounded-full text-xs font-medium">
            <Clock className="w-3 h-3" />
            En attente
          </span>
        );
    }
  };

  const pendingCount = accessRequests.filter(r => r.access_status === 'pending').length;
  const approvedCount = accessRequests.filter(r => r.access_status === 'approved').length;
  const deniedCount = accessRequests.filter(r => r.access_status === 'denied').length;

  if (!profile?.is_admin) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-[#1A1F2C] mb-2">Accès refusé</h1>
          <p className="text-[#6B7280]">Vous n'avez pas les permissions d'administrateur.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F9FB' }}>
      <Header />

      <div className="p-4 sm:p-6 lg:p-8 pt-20 sm:pt-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1A1F2C] mb-2">
              Gestion des accès
            </h1>
            <p className="text-[#6B7280]">
              Gérez les demandes d'accès à la plateforme
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-[#FEF3C7] flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#F59E0B]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#1A1F2C]">{pendingCount}</p>
                  <p className="text-sm text-[#6B7280]">En attente</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-[#E8F8F5] flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-[#009639]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#1A1F2C]">{approvedCount}</p>
                  <p className="text-sm text-[#6B7280]">Approuvés</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E5E7EB]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#1A1F2C]">{deniedCount}</p>
                  <p className="text-sm text-[#6B7280]">Refusés</p>
                </div>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <Loader size="lg" text="Chargement..." />
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-[#E5E7EB] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#F8F9FB] border-b border-[#E5E7EB]">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                        Utilisateur
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                        Statut
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                        Date demande
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                        Rôle
                      </th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB]">
                    {accessRequests.map((request) => (
                      <tr key={request.id} className="hover:bg-[#F8F9FB] transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#009639] to-[#009639] flex items-center justify-center text-white font-semibold">
                              {request.full_name?.charAt(0).toUpperCase() || <Users className="w-5 h-5" />}
                            </div>
                            <div>
                              <p className="font-medium text-[#1A1F2C]">{request.full_name || 'Sans nom'}</p>
                              {request.is_admin && (
                                <span className="inline-flex items-center gap-1 text-xs text-[#009639]">
                                  <Shield className="w-3 h-3" />
                                  Admin
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                            <Mail className="w-4 h-4" />
                            {request.email}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {getStatusBadge(request.access_status || 'pending')}
                        </td>
                        <td className="px-6 py-4 text-sm text-[#6B7280]">
                          {new Date(request.access_requested_at || request.created_at).toLocaleDateString('fr-FR', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleMakeAdmin(request.id, request.is_admin || false)}
                            disabled={processingId === request.id || request.id === profile?.id}
                            className={`text-xs px-3 py-1 rounded-lg font-medium transition-colors ${
                              request.is_admin
                                ? 'bg-[#009639] text-white hover:bg-[#007A2E]'
                                : 'bg-[#E5E7EB] text-[#6B7280] hover:bg-[#D1D5DB]'
                            } disabled:opacity-50 disabled:cursor-not-allowed`}
                          >
                            {request.is_admin ? 'Admin' : 'Utilisateur'}
                          </button>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            {request.access_status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleApprove(request.id)}
                                  disabled={processingId === request.id}
                                  className="px-4 py-2 bg-[#009639] text-white rounded-lg text-sm font-medium hover:bg-[#007A2E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  Approuver
                                </button>
                                <button
                                  onClick={() => handleDeny(request.id)}
                                  disabled={processingId === request.id}
                                  className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  Refuser
                                </button>
                              </>
                            )}
                            {request.access_status === 'denied' && (
                              <button
                                onClick={() => handleApprove(request.id)}
                                disabled={processingId === request.id}
                                className="px-4 py-2 bg-[#009639] text-white rounded-lg text-sm font-medium hover:bg-[#007A2E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                Approuver
                              </button>
                            )}
                            {request.access_status === 'approved' && request.id !== profile?.id && (
                              <button
                                onClick={() => handleDeny(request.id)}
                                disabled={processingId === request.id}
                                className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                Révoquer
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
