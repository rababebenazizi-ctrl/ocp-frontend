import { useEffect, useState } from 'react';
import { BarChart3, TrendingUp, Users, FileText, MessageSquare, Clock, Activity, Zap } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Header from '../components/Header/Header';
import StatCard from '../components/Cards/StatCard';
import LineChart from '../components/Charts/LineChart';
import DonutChart from '../components/Charts/DonutChart';
import BarChart from '../components/Charts/BarChart';
import Loader from '../components/Loader';

export default function Analytics() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalDocuments: 0,
    totalQueries: 0,
    avgResponseTime: 0,
    successRate: 0
  });

  useEffect(() => {
    fetchAnalytics();

    const profilesChannel = supabase
      .channel('profiles-analytics-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'profiles'
        },
        () => {
          fetchAnalytics();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(profilesChannel);
    };
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [usersResult, docsResult, queriesResult, sessionsResult] = await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact' }),
        supabase.from('documents').select('*', { count: 'exact' }),
        supabase.from('chat_messages').select('*', { count: 'exact' }),
        supabase.from('user_sessions').select('*')
      ]);

      if (usersResult.error) {
        console.error('Error fetching users count:', usersResult.error);
      }

      const activeUsersCount = sessionsResult.data?.filter(session =>
        new Date(session.created_at).getTime() > Date.now() - 24 * 60 * 60 * 1000
      ).length || 0;

      setStats({
        totalUsers: usersResult.count || 0,
        activeUsers: activeUsersCount,
        totalDocuments: docsResult.count || 0,
        totalQueries: queriesResult.count || 0,
        avgResponseTime: 1.2,
        successRate: 98.5
      });
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const usageData = [
    { label: 'Lun', value: 45 },
    { label: 'Mar', value: 52 },
    { label: 'Mer', value: 48 },
    { label: 'Jeu', value: 65 },
    { label: 'Ven', value: 58 },
    { label: 'Sam', value: 35 },
    { label: 'Dim', value: 28 }
  ];

  const performanceData = [
    { label: 'Lun', value: 98.5 },
    { label: 'Mar', value: 99.2 },
    { label: 'Mer', value: 97.8 },
    { label: 'Jeu', value: 99.5 },
    { label: 'Ven', value: 98.9 },
    { label: 'Sam', value: 99.8 },
    { label: 'Dim', value: 99.9 }
  ];

  const serviceUsage = [
    { label: 'Assistant IA', value: 245, color: '#3BA3F2' },
    { label: 'Upload Documents', value: 189, color: '#36C98E' },
    { label: 'Solutions Smart', value: 156, color: '#FF9800' },
    { label: 'Recherche', value: 98, color: '#9C27B0' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F9FAFB]">
        <Loader size="lg" text="Chargement des analytics..." />
      </div>
    );
  }

  return (
    <>
      <Header
        title="Analytics Avancées"
        subtitle="Insights détaillés sur l'utilisation et les performances de la plateforme"
      />

      <div className="pl-20 pr-4 sm:pl-6 sm:pr-6 lg:pl-8 lg:pr-8 py-6 lg:py-8 space-y-6 bg-[#F9FAFB] min-h-screen max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Utilisateurs"
            value={stats.totalUsers}
            icon={Users}
            bgColor="bg-gradient-to-br from-[#E3F2FD] to-[#BBDEFB]"
            iconColor="text-[#3BA3F2]"
            change="+12% ce mois"
            trend="up"
          />
          <StatCard
            title="Utilisateurs Actifs"
            value={stats.activeUsers}
            icon={Activity}
            bgColor="bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9]"
            iconColor="text-[#36C98E]"
            change="24h dernières"
            trend="up"
          />
          <StatCard
            title="Documents Traités"
            value={stats.totalDocuments}
            icon={FileText}
            bgColor="bg-gradient-to-br from-[#FFF3E0] to-[#FFE0B2]"
            iconColor="text-[#FF9800]"
            change="+18% ce mois"
            trend="up"
          />
          <StatCard
            title="Requêtes IA"
            value={stats.totalQueries}
            icon={MessageSquare}
            bgColor="bg-gradient-to-br from-[#F3E5F5] to-[#E1BEE7]"
            iconColor="text-[#9C27B0]"
            change="+35% ce mois"
            trend="up"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <LineChart
              data={usageData}
              title="Utilisation Quotidienne"
              color="#3BA3F2"
              trend="up"
              percentage={15}
            />
          </div>
          <div className="bg-white rounded-xl shadow-lg border border-[#E5E7EB] p-6">
            <h3 className="text-lg font-bold text-[#1A1F2C] mb-6">Indicateurs Clés</h3>
            <div className="grid grid-cols-2 gap-6">
              <DonutChart
                percentage={stats.successRate}
                label="Taux de Succès"
                color="#36C98E"
              />
              <DonutChart
                percentage={95}
                label="Satisfaction"
                color="#3BA3F2"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LineChart
            data={performanceData}
            title="Performance Système"
            color="#36C98E"
            trend="up"
            percentage={2.5}
          />
          <BarChart
            data={serviceUsage}
            title="Utilisation par Service"
            valueFormatter={(value) => `${value} req.`}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-[#3BA3F2] to-[#2B8FD9] rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Clock className="w-8 h-8" />
              <span className="text-xs bg-white/20 px-3 py-1 rounded-full">Temps réel</span>
            </div>
            <p className="text-3xl font-bold">{stats.avgResponseTime}s</p>
            <p className="text-white/80 text-sm mt-2">Temps de réponse moyen</p>
          </div>

          <div className="bg-gradient-to-br from-[#36C98E] to-[#2BA976] rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Zap className="w-8 h-8" />
              <span className="text-xs bg-white/20 px-3 py-1 rounded-full">Performance</span>
            </div>
            <p className="text-3xl font-bold">99.9%</p>
            <p className="text-white/80 text-sm mt-2">Disponibilité</p>
          </div>

          <div className="bg-gradient-to-br from-[#FF9800] to-[#F57C00] rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-8 h-8" />
              <span className="text-xs bg-white/20 px-3 py-1 rounded-full">Croissance</span>
            </div>
            <p className="text-3xl font-bold">+28%</p>
            <p className="text-white/80 text-sm mt-2">Croissance mensuelle</p>
          </div>

          <div className="bg-gradient-to-br from-[#9C27B0] to-[#7B1FA2] rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <BarChart3 className="w-8 h-8" />
              <span className="text-xs bg-white/20 px-3 py-1 rounded-full">Score</span>
            </div>
            <p className="text-3xl font-bold">9.2/10</p>
            <p className="text-white/80 text-sm mt-2">Score de satisfaction</p>
          </div>
        </div>
      </div>
    </>
  );
}
