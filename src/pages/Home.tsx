import { useEffect, useState } from 'react';
import { FileText, MessageSquare, Upload, Lightbulb, Info, Users, Clock, CheckCircle2, TrendingUp, Zap, BarChart3 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Header from '../components/Header/Header';
import StatCard from '../components/Cards/StatCard';
import ServiceCard from '../components/Cards/ServiceCard';
import Loader from '../components/Loader';
import OptimizedImage from '../components/Image/OptimizedImage';

export default function Home() {
  const [analytics, setAnalytics] = useState({
    total_services: 3,
    active_users: 0,
    documents_processed: 0,
    ai_queries: 0,
    ai_avg_response_time: 0,
    ai_performance_score: 100,
  });
  const [newUsersToday, setNewUsersToday] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();

    const profilesChannel = supabase
      .channel('profiles-changes')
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
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayISO = today.toISOString();

      const [analyticsResult, profilesResult, newProfilesResult] = await Promise.all([
        supabase.from('platform_analytics').select('*'),
        supabase.from('profiles').select('*', { count: 'exact' }),
        supabase
          .from('profiles')
          .select('*', { count: 'exact' })
          .gte('created_at', todayISO)
      ]);

      if (profilesResult.error) {
        console.error('Error fetching profiles count:', profilesResult.error);
      }

      if (newProfilesResult.error) {
        console.error('Error fetching new profiles count:', newProfilesResult.error);
      }

      const analyticsMap: Record<string, number> = {};

      if (!analyticsResult.error && analyticsResult.data) {
        analyticsResult.data.forEach((item: any) => {
          analyticsMap[item.metric_name] = item.metric_value;
        });
      }

      analyticsMap.active_users = profilesResult.count || 0;
      setNewUsersToday(newProfilesResult.count || 0);

      setAnalytics(prev => ({ ...prev, ...analyticsMap }));
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F9FAFB] dark:bg-[#0F172A]">
        <Loader size="lg" text="Chargement du tableau de bord..." />
      </div>
    );
  }

  return (
    <>
      <Header
        title="Tableau de bord"
        subtitle="Vue d'ensemble de votre plateforme intelligente OCP Smart Industrie"
      />

      <div className="pl-20 pr-4 sm:pl-6 sm:pr-6 lg:pl-8 lg:pr-8 py-6 lg:py-8 space-y-6 lg:space-y-8 bg-[#F9FAFB] dark:bg-[#0F172A] min-h-screen max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Services Actifs"
            value={analytics.total_services}
            icon={CheckCircle2}
            bgColor="bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9]"
            iconColor="text-[#36C98E]"
            change="3 actifs"
            trend="up"
          />
          <StatCard
            title="Utilisateurs"
            value={analytics.active_users}
            icon={Users}
            bgColor="bg-gradient-to-br from-[#E3F2FD] to-[#BBDEFB]"
            iconColor="text-[#3BA3F2]"
            change={newUsersToday > 0 ? `+${newUsersToday} aujourd'hui` : undefined}
            trend={newUsersToday > 0 ? "up" : undefined}
          />
          <StatCard
            title="Documents"
            value={analytics.documents_processed}
            icon={FileText}
            bgColor="bg-gradient-to-br from-[#FFF3E0] to-[#FFE0B2]"
            iconColor="text-[#FF9800]"
            change="+12% cette semaine"
            trend="up"
          />
          <StatCard
            title="Requêtes IA"
            value={analytics.ai_queries}
            icon={MessageSquare}
            bgColor="bg-gradient-to-br from-[#F3E5F5] to-[#E1BEE7]"
            iconColor="text-[#9C27B0]"
            change="+28% cette semaine"
            trend="up"
          />
        </div>

        <div className="relative overflow-hidden rounded-xl sm:rounded-2xl shadow-2xl border border-[#E5E7EB] group">
          <div className="relative h-[450px] sm:h-[500px] md:h-[400px]">
            <OptimizedImage
              src="/Station-de-tete-du-slurry-pipeline-Khouribga_6.jpg"
              alt="Site industriel OCP Benguerir - Excellence industrielle et innovation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1F2C]/95 via-[#1A1F2C]/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
              <div className="max-w-3xl">
                <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-white mb-2 sm:mb-3 leading-tight">
                  Site Industriel OCP Benguerir
                </h2>
                <p className="text-white/90 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6">
                  Une infrastructure de pointe au service de l'excellence industrielle et de l'innovation technologique - OCP Smart Industrie
                </p>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4">
                  <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                    <p className="text-white text-xs sm:text-sm font-semibold whitespace-nowrap">Industrie 4.0</p>
                  </div>
                  <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                    <p className="text-white text-xs sm:text-sm font-semibold whitespace-nowrap">Innovation Technologique</p>
                  </div>
                  <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 hidden sm:block md:block">
                    <p className="text-white text-xs sm:text-sm font-semibold whitespace-nowrap">Excellence Opérationnelle</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-[#E5E7EB] p-4 sm:p-6 md:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-[#1A1F2C] flex items-center gap-2 sm:gap-3">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 bg-gradient-to-br from-[#36C98E] to-[#3BA3F2] rounded-xl flex items-center justify-center shadow-md">
                    <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  Services IA Disponibles
                </h2>
                <span className="text-xs sm:text-sm font-semibold text-[#6B7280] bg-[#F9FAFB] px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg border border-[#E5E7EB] self-start sm:self-auto">
                  4 services actifs
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <ServiceCard
                  title="Importation Documents"
                  description="Téléversez vos documents pour analyse et indexation intelligente avec OCR avancé"
                  icon={Upload}
                  bgColor="bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9]"
                  iconColor="text-[#36C98E]"
                  to="/docs-uploader"
                />
                <ServiceCard
                  title="Assistant IA"
                  description="Posez vos questions et obtenez des réponses précises depuis votre documentation"
                  icon={MessageSquare}
                  bgColor="bg-gradient-to-br from-[#E3F2FD] to-[#BBDEFB]"
                  iconColor="text-[#3BA3F2]"
                  to="/assistant"
                />
                <ServiceCard
                  title="Solutions Intelligentes"
                  description="Générez des solutions automatiques basées sur vos besoins industriels"
                  icon={Lightbulb}
                  bgColor="bg-gradient-to-br from-[#FFF3E0] to-[#FFE0B2]"
                  iconColor="text-[#FF9800]"
                  to="/smart-solution"
                />
                <ServiceCard
                  title="À propos"
                  description="Découvrez OCP Smart Industrie et notre mission d'excellence industrielle"
                  icon={Info}
                  bgColor="bg-gradient-to-br from-[#F3E5F5] to-[#E1BEE7]"
                  iconColor="text-[#9C27B0]"
                  to="/about"
                />
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#36C98E] to-[#3BA3F2] rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-5 md:p-7 text-white">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="space-y-3">
                  <h3 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />
                    Performance Globale
                  </h3>
                  <p className="text-white/90 text-xs sm:text-sm max-w-md leading-relaxed">
                    Votre plateforme fonctionne à pleine capacité avec une disponibilité de 99.9%
                  </p>
                  <div className="grid grid-cols-3 gap-4 sm:flex sm:items-center sm:gap-6 mt-4">
                    <div>
                      <p className="text-2xl sm:text-3xl font-bold">99.9%</p>
                      <p className="text-white/80 text-xs whitespace-nowrap">Disponibilité</p>
                    </div>
                    <div className="hidden sm:block h-12 w-px bg-white/30"></div>
                    <div>
                      <p className="text-2xl sm:text-3xl font-bold">1.2s</p>
                      <p className="text-white/80 text-xs whitespace-nowrap">Temps de réponse</p>
                    </div>
                    <div className="hidden sm:block h-12 w-px bg-white/30"></div>
                    <div>
                      <p className="text-2xl sm:text-3xl font-bold">24/7</p>
                      <p className="text-white/80 text-xs whitespace-nowrap">Support actif</p>
                    </div>
                  </div>
                </div>
                <div className="hidden lg:block">
                  <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <BarChart3 className="w-16 h-16 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-[#E5E7EB] p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 bg-gradient-to-br from-[#36C98E] to-[#3BA3F2] rounded-xl flex items-center justify-center shadow-md">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-xl font-bold text-[#1A1F2C]">Activité Récente</h2>
              </div>
              <div className="space-y-4">
                {[
                  {
                    icon: Upload,
                    text: 'Document téléversé',
                    subtext: 'Rapport_Financier_Q4.pdf',
                    time: '2 min',
                    bgColor: 'bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9]',
                    iconColor: 'text-[#36C98E]'
                  },
                  {
                    icon: MessageSquare,
                    text: 'Analyse IA terminée',
                    subtext: 'Requête financière',
                    time: '15 min',
                    bgColor: 'bg-gradient-to-br from-[#E3F2FD] to-[#BBDEFB]',
                    iconColor: 'text-[#3BA3F2]'
                  },
                  {
                    icon: Lightbulb,
                    text: 'Solution générée',
                    subtext: 'Optimisation processus',
                    time: '1h',
                    bgColor: 'bg-gradient-to-br from-[#FFF3E0] to-[#FFE0B2]',
                    iconColor: 'text-[#FF9800]'
                  },
                  {
                    icon: Clock,
                    text: 'Traitement par lots',
                    subtext: '23 documents indexés',
                    time: '3h',
                    bgColor: 'bg-gradient-to-br from-[#F3E5F5] to-[#E1BEE7]',
                    iconColor: 'text-[#9C27B0]'
                  },
                  {
                    icon: CheckCircle2,
                    text: 'Sauvegarde auto',
                    subtext: 'Données synchronisées',
                    time: '5h',
                    bgColor: 'bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9]',
                    iconColor: 'text-[#36C98E]'
                  },
                ].map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 pb-4 border-b border-[#E5E7EB] last:border-0 last:pb-0 hover:bg-[#F9FAFB] -mx-2 px-2 py-2 rounded-lg transition-colors"
                  >
                    <div className={`w-11 h-11 ${activity.bgColor} rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
                      <activity.icon className={`w-5 h-5 ${activity.iconColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#1A1F2C] leading-tight">{activity.text}</p>
                      <p className="text-xs text-[#6B7280] mt-1 leading-tight">{activity.subtext}</p>
                      <p className="text-xs text-[#6B7280]/60 mt-1 font-medium">Il y a {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
