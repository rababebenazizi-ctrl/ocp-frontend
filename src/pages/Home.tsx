import { useEffect, useState } from 'react';
import { FileText, MessageSquare, Upload, Lightbulb, Info, Users, Clock, CheckCircle2, TrendingUp, Zap, BarChart3 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Header from '../components/Header/Header';
import StatCard from '../components/Cards/StatCard';
import ServiceCard from '../components/Cards/ServiceCard';
import Loader from '../components/Loader';
import OptimizedImage from '../components/Image/OptimizedImage';
import { useLanguage } from '../hooks/useLanguage';

export default function Home() {
  const { t } = useLanguage();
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
      <div className="flex items-center justify-center min-h-screen bg-white dark:bg-[#0D1F1A]">
        <Loader size="lg" text={`${t.common.loading}...`} />
      </div>
    );
  }

  return (
    <>
      <Header
        title={t.home.title}
        subtitle={t.home.subtitle}
      />

      <div className="pl-4 pr-4 sm:pl-4 sm:pr-4 lg:pl-6 lg:pr-6 py-4 lg:py-6 space-y-4 lg:space-y-6 bg-white dark:bg-[#0D1F1A] min-h-screen max-w-[1920px] mx-auto transition-colors">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title={t.home.activeServices}
            value={analytics.total_services}
            icon={CheckCircle2}
            bgColor="bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9]"
            iconColor="text-[#009639]"
            change={`3 ${t.home.active}`}
            trend="up"
          />
          <StatCard
            title={t.home.users}
            value={analytics.active_users}
            icon={Users}
            bgColor="bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9]"
            iconColor="text-[#009639]"
            change={newUsersToday > 0 ? `+${newUsersToday} ${t.home.today}` : undefined}
            trend={newUsersToday > 0 ? "up" : undefined}
          />
          <StatCard
            title={t.home.documents}
            value={analytics.documents_processed}
            icon={FileText}
            bgColor="bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9]"
            iconColor="text-[#009639]"
            change={`+12% ${t.home.thisWeek}`}
            trend="up"
          />
          <StatCard
            title={t.home.aiQueries}
            value={analytics.ai_queries}
            icon={MessageSquare}
            bgColor="bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9]"
            iconColor="text-[#009639]"
            change={`+28% ${t.home.thisWeek}`}
            trend="up"
          />
        </div>

        <div className="relative overflow-hidden rounded-xl sm:rounded-2xl shadow-2xl border border-[#E5E7EB] dark:border-[#1D3A2F] group bg-slate-50 dark:bg-[#0D1F1A]">
          <div className="relative h-[400px] sm:h-[450px] md:h-[500px]">
            <OptimizedImage
              src="/ocp-un-pionnier-dans-la-preservation copy copy copy copy copy copy.png"
              alt="Site industriel OCP - Bassins de traitement et excellence industrielle"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1F2C]/90 via-[#1A1F2C]/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
              <div className="max-w-3xl">
                <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-white mb-2 sm:mb-3 leading-tight">
                  {t.home.industrialSiteTitle}
                </h2>
                <p className="text-white/90 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6">
                  {t.home.industrialSiteDesc}
                </p>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4">
                  <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                    <p className="text-white text-xs sm:text-sm font-semibold whitespace-nowrap">{t.home.industry40}</p>
                  </div>
                  <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                    <p className="text-white text-xs sm:text-sm font-semibold whitespace-nowrap">{t.home.techInnovation}</p>
                  </div>
                  <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 hidden sm:block md:block">
                    <p className="text-white text-xs sm:text-sm font-semibold whitespace-nowrap">{t.home.operationalExcellence}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white dark:bg-[#152821] rounded-2xl shadow-sm border border-[#E5E7EB] dark:border-[#1D3A2F] overflow-hidden">
              <div className="bg-gradient-to-r from-[#009639]/5 to-[#009639]/10 dark:from-[#009639]/10 dark:to-[#009639]/20 px-6 py-5 border-b border-[#E5E7EB] dark:border-[#1D3A2F]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#009639] dark:bg-[#40B76A] rounded-lg flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <h2 className="text-xl font-bold text-[#1A1F2C] dark:text-white">{t.home.intelligentServices}</h2>
                  </div>
                  <span className="text-sm font-medium text-[#009639] dark:text-[#40B76A] bg-[#009639]/10 dark:bg-[#009639]/20 px-4 py-1.5 rounded-full">
                    4 {t.home.availableServices}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ServiceCard
                    title={t.services.documentImport}
                    description={t.services.documentImportDesc}
                    icon={Upload}
                    bgColor="bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9]"
                    iconColor="text-[#009639]"
                    to="/docs-uploader"
                  />
                  <ServiceCard
                    title={t.services.aiAssistant}
                    description={t.services.aiAssistantDesc}
                    icon={MessageSquare}
                    bgColor="bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9]"
                    iconColor="text-[#009639]"
                    to="/assistant"
                  />
                  <ServiceCard
                    title={t.services.smartSolutions}
                    description={t.services.smartSolutionsDesc}
                    icon={Lightbulb}
                    bgColor="bg-gradient-to-br from-[#FFF3E0] to-[#FFE0B2]"
                    iconColor="text-[#FF9800]"
                    to="/smart-solution"
                  />
                  <ServiceCard
                    title={t.services.about}
                    description={t.services.aboutDesc}
                    icon={Info}
                    bgColor="bg-gradient-to-br from-[#F3E5F5] to-[#E1BEE7]"
                    iconColor="text-[#9C27B0]"
                    to="/about"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#009639] via-[#008031] to-[#007029] rounded-2xl shadow-xl p-6 sm:p-7 md:p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24"></div>
              <div className="relative">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-6 h-6" />
                  <h3 className="text-2xl font-bold">{t.home.systemPerformance}</h3>
                </div>
                <p className="text-white/90 text-sm mb-6 max-w-2xl">
                  {t.home.performanceDesc}
                </p>
                <div className="grid grid-cols-3 gap-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="flex items-baseline gap-1 mb-1">
                      <p className="text-3xl font-bold">99.9</p>
                      <p className="text-xl font-bold">%</p>
                    </div>
                    <p className="text-white/80 text-sm">{t.home.availability}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="flex items-baseline gap-1 mb-1">
                      <p className="text-3xl font-bold">1.2</p>
                      <p className="text-xl font-bold">s</p>
                    </div>
                    <p className="text-white/80 text-sm">{t.home.avgTime}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <p className="text-3xl font-bold mb-1">24/7</p>
                    <p className="text-white/80 text-sm">{t.home.continuousService}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white dark:bg-[#152821] rounded-2xl shadow-sm border border-[#E5E7EB] dark:border-[#1D3A2F] overflow-hidden">
              <div className="bg-gradient-to-r from-[#009639]/5 to-[#009639]/10 dark:from-[#009639]/10 dark:to-[#009639]/20 px-6 py-5 border-b border-[#E5E7EB] dark:border-[#1D3A2F]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#009639] dark:bg-[#40B76A] rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-[#1A1F2C] dark:text-white">{t.home.recentActivity}</h2>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  {[
                    {
                      icon: Upload,
                      text: t.home.documentUploaded,
                      subtext: t.home.financialReport,
                      time: `2 ${t.home.min}`,
                      bgColor: 'bg-[#009639]/10',
                      iconColor: 'text-[#009639]'
                    },
                    {
                      icon: MessageSquare,
                      text: t.home.aiAnalysisComplete,
                      subtext: t.home.financialQuery,
                      time: `15 ${t.home.min}`,
                      bgColor: 'bg-[#009639]/10',
                      iconColor: 'text-[#009639]'
                    },
                    {
                      icon: Lightbulb,
                      text: t.home.solutionGenerated,
                      subtext: t.home.processOptimization,
                      time: `1${t.home.hour}`,
                      bgColor: 'bg-[#FF9800]/10',
                      iconColor: 'text-[#FF9800]'
                    },
                    {
                      icon: Clock,
                      text: t.home.batchProcessing,
                      subtext: `23 ${t.home.documentsIndexed}`,
                      time: `3${t.home.hour}`,
                      bgColor: 'bg-[#9C27B0]/10',
                      iconColor: 'text-[#9C27B0]'
                    },
                    {
                      icon: CheckCircle2,
                      text: t.home.autoBackup,
                      subtext: t.home.dataSynced,
                      time: `5${t.home.hour}`,
                      bgColor: 'bg-[#009639]/10',
                      iconColor: 'text-[#009639]'
                    },
                  ].map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-[#0D1F1A] transition-colors cursor-pointer group"
                    >
                      <div className={`w-10 h-10 ${activity.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <activity.icon className={`w-4 h-4 ${activity.iconColor}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#1A1F2C] dark:text-white">{activity.text}</p>
                        <p className="text-xs text-[#6B7280] dark:text-slate-400 mt-0.5">{activity.subtext}</p>
                        <p className="text-xs text-[#6B7280]/60 dark:text-slate-500 mt-1">{t.home.ago} {activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
