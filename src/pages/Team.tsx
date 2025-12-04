import { useState, useEffect } from 'react';
import { Users, UserPlus, Mail, Shield, Trash2, Search, Filter } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Header from '../components/Header/Header';
import Loader from '../components/Loader';
import ConfirmDialog from '../components/Modal/ConfirmDialog';

interface TeamMember {
  id: string;
  email: string;
  full_name: string;
  role: string;
  avatar_url?: string;
  created_at: string;
  last_sign_in_at?: string;
}

export default function Team() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState<string | null>(null);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('user');

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  useEffect(() => {
    filterMembers();
  }, [members, searchQuery, roleFilter]);

  const fetchTeamMembers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setMembers(data || []);
    } catch (error) {
      console.error('Error fetching team members:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterMembers = () => {
    let filtered = [...members];

    if (searchQuery) {
      filtered = filtered.filter(member =>
        member.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (roleFilter !== 'all') {
      filtered = filtered.filter(member => member.role === roleFilter);
    }

    setFilteredMembers(filtered);
  };

  const handleInvite = async () => {
    console.log('Inviting:', inviteEmail, inviteRole);
    setInviteDialogOpen(false);
    setInviteEmail('');
    setInviteRole('user');
  };

  const handleDelete = async (id: string) => {
    console.log('Deleting member:', id);
    setDeleteDialogOpen(false);
    setMemberToDelete(null);
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-purple-100 text-purple-700';
      case 'manager':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F9FAFB]">
        <Loader size="lg" text="Chargement de l'équipe..." />
      </div>
    );
  }

  return (
    <>
      <Header
        title="Gestion d'Équipe"
        subtitle="Gérez les membres de votre équipe et leurs permissions"
      />

      <div className="pl-20 pr-4 sm:pl-6 sm:pr-6 lg:pl-8 lg:pr-8 py-6 lg:py-8 space-y-6 bg-[#F9FAFB] min-h-screen max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-[#3BA3F2] to-[#2B8FD9] rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-3">
              <Users className="w-8 h-8" />
              <span className="text-xs bg-white/20 px-3 py-1 rounded-full">Total</span>
            </div>
            <p className="text-3xl font-bold">{members.length}</p>
            <p className="text-white/80 text-sm mt-2">Membres de l'équipe</p>
          </div>

          <div className="bg-gradient-to-br from-[#36C98E] to-[#2BA976] rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-3">
              <Shield className="w-8 h-8" />
              <span className="text-xs bg-white/20 px-3 py-1 rounded-full">Admins</span>
            </div>
            <p className="text-3xl font-bold">
              {members.filter(m => m.role === 'admin').length}
            </p>
            <p className="text-white/80 text-sm mt-2">Administrateurs</p>
          </div>

          <div className="bg-gradient-to-br from-[#FF9800] to-[#F57C00] rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-3">
              <UserPlus className="w-8 h-8" />
              <span className="text-xs bg-white/20 px-3 py-1 rounded-full">Action</span>
            </div>
            <button
              onClick={() => setInviteDialogOpen(true)}
              className="mt-2 w-full bg-white/20 hover:bg-white/30 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Inviter un membre
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-[#E5E7EB] p-6">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
              <input
                type="text"
                placeholder="Rechercher un membre..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3BA3F2] focus:border-transparent"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3BA3F2] bg-white"
            >
              <option value="all">Tous les rôles</option>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="user">Utilisateur</option>
            </select>
          </div>

          <div className="text-sm text-[#6B7280] mb-4">
            {filteredMembers.length} membre{filteredMembers.length !== 1 ? 's' : ''}
          </div>

          <div className="space-y-3">
            {filteredMembers.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-4 border border-[#E5E7EB] rounded-lg hover:bg-[#F9FAFB] transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#3BA3F2] to-[#2B8FD9] rounded-full flex items-center justify-center text-white font-bold">
                    {member.full_name?.charAt(0) || member.email.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-[#1A1F2C]">
                        {member.full_name || 'Sans nom'}
                      </h3>
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${getRoleBadge(member.role)}`}>
                        {member.role}
                      </span>
                    </div>
                    <p className="text-sm text-[#6B7280] flex items-center gap-2">
                      <Mail className="w-3 h-3" />
                      {member.email}
                    </p>
                    <p className="text-xs text-[#9CA3AF] mt-1">
                      Membre depuis {formatDate(member.created_at)}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setMemberToDelete(member.id);
                    setDeleteDialogOpen(true);
                  }}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  title="Retirer"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}

            {filteredMembers.length === 0 && (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-[#E5E7EB] mx-auto mb-4" />
                <p className="text-[#6B7280]">Aucun membre trouvé</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {inviteDialogOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-[#1A1F2C] mb-4">Inviter un membre</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#6B7280] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="email@exemple.com"
                  className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3BA3F2]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#6B7280] mb-2">
                  Rôle
                </label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3BA3F2] bg-white"
                >
                  <option value="user">Utilisateur</option>
                  <option value="manager">Manager</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setInviteDialogOpen(false)}
                className="flex-1 px-4 py-3 border border-[#E5E7EB] rounded-lg hover:bg-[#F9FAFB] transition-colors font-medium"
              >
                Annuler
              </button>
              <button
                onClick={handleInvite}
                className="flex-1 px-4 py-3 bg-[#3BA3F2] text-white rounded-lg hover:bg-[#2B8FD9] transition-colors font-medium"
              >
                Envoyer l'invitation
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={deleteDialogOpen}
        onClose={() => {
          setDeleteDialogOpen(false);
          setMemberToDelete(null);
        }}
        onConfirm={() => memberToDelete && handleDelete(memberToDelete)}
        title="Retirer le membre"
        message="Êtes-vous sûr de vouloir retirer ce membre de l'équipe ?"
        confirmText="Retirer"
        cancelText="Annuler"
      />
    </>
  );
}
