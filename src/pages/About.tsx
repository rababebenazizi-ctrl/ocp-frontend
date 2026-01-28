import {
  FileText, Brain, Sparkles, Database, ArrowRight, Code, Award,
  Target, Lightbulb, Rocket, Zap, Users, Shield, TrendingUp,
  Lock, CheckCircle, BarChart3, Clock, Globe, Layers, Star
} from 'lucide-react';
import Header from '../components/Header/Header';
import { useLanguage } from '../hooks/useLanguage';

export default function About() {
  const { t } = useLanguage();

  return (
    <>
      <Header
        title={t.about.title}
        subtitle={t.about.subtitle}
      />

      <div className="pl-20 pr-4 sm:pl-6 sm:pr-6 lg:pl-8 lg:pr-8 py-8 space-y-16 max-w-7xl mx-auto bg-white dark:bg-[#0D1F1A] min-h-screen transition-colors">

        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-[#009639] via-[#007A2E] to-[#005A1F] rounded-3xl shadow-2xl p-8 lg:p-12 text-white overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full -ml-36 -mb-36"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center shadow-xl">
                <Rocket className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-4xl font-bold">{t.about.heroTitle}</h2>
                <p className="text-lg text-white/90 mt-1">{t.about.heroSubtitle}</p>
              </div>
            </div>

            <p className="text-lg text-white/95 leading-relaxed max-w-4xl mb-8">
              {t.about.heroDescription}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <Database className="w-8 h-8 text-[#009639] mb-3" />
                <p className="text-3xl font-bold mb-1">10,000+</p>
                <p className="text-white/80">{t.about.documentsIndexed}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <Zap className="w-8 h-8 text-[#FF9800] mb-3" />
                <p className="text-3xl font-bold mb-1">95%</p>
                <p className="text-white/80">{t.about.aiPrecision}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <Clock className="w-8 h-8 text-white mb-3" />
                <p className="text-3xl font-bold mb-1">&lt;2s</p>
                <p className="text-white/80">{t.about.responseTime}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="group bg-white dark:bg-[#132318] rounded-3xl border-2 border-[#009639]/20 dark:border-[#009639]/30 p-8 hover:border-[#009639] hover:shadow-2xl transition-all">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#009639] to-[#007A2E] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-[#1A1F2C] dark:text-white">{t.about.missionTitle}</h3>
            </div>
            <p className="text-[#6B7280] dark:text-slate-400 leading-relaxed text-lg">
              {t.about.missionDesc}
            </p>
          </div>

          <div className="group bg-white dark:bg-[#132318] rounded-3xl border-2 border-[#009639]/20 dark:border-[#009639]/30 p-8 hover:border-[#009639] hover:shadow-2xl transition-all">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#009639] to-[#007A2E] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-[#1A1F2C] dark:text-white">{t.about.visionTitle}</h3>
            </div>
            <p className="text-[#6B7280] dark:text-slate-400 leading-relaxed text-lg">
              {t.about.visionDesc}
            </p>
          </div>
        </div>

        {/* Fonctionnalités Clés */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1A1F2C] dark:text-white mb-3">{t.about.keyFeaturesTitle}</h2>
            <p className="text-lg text-[#6B7280] dark:text-slate-400 max-w-2xl mx-auto">
              {t.about.keyFeaturesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="group bg-gradient-to-br from-white dark:from-[#132318] to-[#009639]/5 dark:to-[#009639]/10 rounded-3xl border border-[#009639]/30 p-8 hover:shadow-2xl hover:-translate-y-2 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-[#009639] to-[#007A2E] rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#1A1F2C] dark:text-white mb-4">{t.about.feature1Title}</h3>
              <p className="text-[#6B7280] dark:text-slate-400 leading-relaxed mb-4">
                {t.about.feature1Desc}
              </p>
              <div className="flex items-center gap-2 text-[#009639] font-semibold">
                <ArrowRight className="w-5 h-5" />
                <span>{t.about.learnMore}</span>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-white dark:from-[#132318] to-[#009639]/5 dark:to-[#009639]/10 rounded-3xl border border-[#009639]/30 p-8 hover:shadow-2xl hover:-translate-y-2 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-[#009639] to-[#007A2E] rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#1A1F2C] dark:text-white mb-4">{t.about.feature2Title}</h3>
              <p className="text-[#6B7280] dark:text-slate-400 leading-relaxed mb-4">
                {t.about.feature2Desc}
              </p>
              <div className="flex items-center gap-2 text-[#009639] font-semibold">
                <ArrowRight className="w-5 h-5" />
                <span>{t.about.learnMore}</span>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-white dark:from-[#161B22] to-[#FF9800]/5 dark:to-[#FF9800]/10 rounded-3xl border border-[#FF9800]/30 p-8 hover:shadow-2xl hover:-translate-y-2 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FF9800] to-[#F57C00] rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#1A1F2C] dark:text-white mb-4">{t.about.feature3Title}</h3>
              <p className="text-[#6B7280] dark:text-slate-400 leading-relaxed mb-4">
                {t.about.feature3Desc}
              </p>
              <div className="flex items-center gap-2 text-[#FF9800] font-semibold">
                <ArrowRight className="w-5 h-5" />
                <span>{t.about.learnMore}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Impacts Mesurables */}
        <div className="bg-gradient-to-br from-[#F8FAFC] to-white dark:from-[#132318] dark:to-[#0A1612] rounded-3xl border border-[#E5E7EB] dark:border-[#1D3A2F] p-8 lg:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1A1F2C] dark:text-white mb-3">{t.about.impactsTitle}</h2>
            <p className="text-lg text-[#6B7280] dark:text-slate-400">{t.about.impactsSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white dark:bg-[#132318] rounded-2xl border border-[#009639]/20 dark:border-[#009639]/30 hover:border-[#009639] hover:shadow-lg transition-all">
              <TrendingUp className="w-12 h-12 text-[#009639] mx-auto mb-4" />
              <p className="text-5xl font-bold text-[#009639] mb-2">50%</p>
              <p className="text-[#1A1F2C] dark:text-white font-semibold">{t.about.impact1Title}</p>
              <p className="text-sm text-[#6B7280] dark:text-slate-400 mt-1">{t.about.impact1Subtitle}</p>
            </div>

            <div className="text-center p-6 bg-white dark:bg-[#132318] rounded-2xl border border-[#009639]/20 dark:border-[#009639]/30 hover:border-[#009639] hover:shadow-lg transition-all">
              <Zap className="w-12 h-12 text-[#009639] mx-auto mb-4" />
              <p className="text-5xl font-bold text-[#009639] mb-2">70%</p>
              <p className="text-[#1A1F2C] dark:text-white font-semibold">{t.about.impact2Title}</p>
              <p className="text-sm text-[#6B7280] dark:text-slate-400 mt-1">{t.about.impact2Subtitle}</p>
            </div>

            <div className="text-center p-6 bg-white dark:bg-[#161B22] rounded-2xl border border-[#FF9800]/20 dark:border-[#FF9800]/30 hover:border-[#FF9800] hover:shadow-lg transition-all">
              <Star className="w-12 h-12 text-[#FF9800] mx-auto mb-4" />
              <p className="text-5xl font-bold text-[#FF9800] mb-2">90%</p>
              <p className="text-[#1A1F2C] dark:text-white font-semibold">{t.about.impact3Title}</p>
              <p className="text-sm text-[#6B7280] dark:text-slate-400 mt-1">{t.about.impact3Subtitle}</p>
            </div>

            <div className="text-center p-6 bg-white dark:bg-[#161B22] rounded-2xl border border-[#8B5CF6]/20 dark:border-[#8B5CF6]/30 hover:border-[#8B5CF6] hover:shadow-lg transition-all">
              <Database className="w-12 h-12 text-[#8B5CF6] mx-auto mb-4" />
              <p className="text-5xl font-bold text-[#8B5CF6] mb-2">100%</p>
              <p className="text-[#1A1F2C] dark:text-white font-semibold">{t.about.impact4Title}</p>
              <p className="text-sm text-[#6B7280] dark:text-slate-400 mt-1">{t.about.impact4Subtitle}</p>
            </div>
          </div>
        </div>

        {/* Sécurité */}
        <div className="bg-gradient-to-br from-[#1A1F2C] via-[#2D3748] to-[#1A1F2C] rounded-3xl p-8 lg:p-12 shadow-2xl text-white">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[#009639] to-[#009639] rounded-2xl flex items-center justify-center shadow-xl">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">{t.about.securityTitle}</h2>
              <p className="text-white/80 mt-1">{t.about.securitySubtitle}</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#009639]/20 to-[#009639]/20 rounded-2xl border border-[#009639]/30 p-6 mb-8">
            <p className="text-white/95 text-lg leading-relaxed">
              {t.about.securityDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <Shield className="w-10 h-10 text-[#009639] mb-4" />
              <h4 className="font-bold text-white text-lg mb-2">{t.about.security1Title}</h4>
              <p className="text-white/70 text-sm">{t.about.security1Desc}</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <Users className="w-10 h-10 text-[#009639] mb-4" />
              <h4 className="font-bold text-white text-lg mb-2">{t.about.security2Title}</h4>
              <p className="text-white/70 text-sm">{t.about.security2Desc}</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <CheckCircle className="w-10 h-10 text-[#FF9800] mb-4" />
              <h4 className="font-bold text-white text-lg mb-2">{t.about.security3Title}</h4>
              <p className="text-white/70 text-sm">{t.about.security3Desc}</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <Database className="w-10 h-10 text-[#009639] mb-4" />
              <h4 className="font-bold text-white text-lg mb-2">{t.about.security4Title}</h4>
              <p className="text-white/70 text-sm">{t.about.security4Desc}</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <Lock className="w-10 h-10 text-[#009639] mb-4" />
              <h4 className="font-bold text-white text-lg mb-2">{t.about.security5Title}</h4>
              <p className="text-white/70 text-sm">{t.about.security5Desc}</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <Shield className="w-10 h-10 text-[#FF9800] mb-4" />
              <h4 className="font-bold text-white text-lg mb-2">{t.about.security6Title}</h4>
              <p className="text-white/70 text-sm">{t.about.security6Desc}</p>
            </div>
          </div>

          <div className="mt-8 bg-[#009639]/10 border border-[#009639]/30 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-8 h-8 text-[#009639] flex-shrink-0" />
              <div>
                <h4 className="font-bold text-white text-xl mb-2">{t.about.securityCommitmentTitle}</h4>
                <p className="text-white/90 leading-relaxed">
                  {t.about.securityCommitmentDesc}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Architecture & Technologies */}
        <div className="bg-white dark:bg-[#132318] rounded-3xl border border-[#E5E7EB] dark:border-[#1D3A2F] p-8 lg:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1A1F2C] dark:text-white mb-3">{t.about.techStackTitle}</h2>
            <p className="text-lg text-[#6B7280] dark:text-slate-400">{t.about.techStackSubtitle}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-[#009639]/5 to-[#009639]/10 dark:from-[#009639]/10 dark:to-[#009639]/20 rounded-xl border border-[#009639]/20 dark:border-[#009639]/30 p-4 hover:shadow-lg transition-all text-center">
              <Code className="w-8 h-8 text-[#009639] mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">{t.about.frontend}</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">React + TypeScript</p>
            </div>

            <div className="bg-gradient-to-br from-[#009639]/5 to-[#009639]/10 dark:from-[#009639]/10 dark:to-[#009639]/20 rounded-xl border border-[#009639]/20 dark:border-[#009639]/30 p-4 hover:shadow-lg transition-all text-center">
              <Database className="w-8 h-8 text-[#009639] mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">{t.about.database}</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">Supabase</p>
            </div>

            <div className="bg-gradient-to-br from-[#8B5CF6]/5 to-[#8B5CF6]/10 dark:from-[#8B5CF6]/10 dark:to-[#8B5CF6]/20 rounded-xl border border-[#8B5CF6]/20 dark:border-[#8B5CF6]/30 p-4 hover:shadow-lg transition-all text-center">
              <Brain className="w-8 h-8 text-[#8B5CF6] mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">{t.about.aiMl}</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">OpenAI GPT-4</p>
            </div>

            <div className="bg-gradient-to-br from-[#FF9800]/5 to-[#FF9800]/10 dark:from-[#FF9800]/10 dark:to-[#FF9800]/20 rounded-xl border border-[#FF9800]/20 dark:border-[#FF9800]/30 p-4 hover:shadow-lg transition-all text-center">
              <Zap className="w-8 h-8 text-[#FF9800] mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">{t.about.automation}</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">n8n Workflows</p>
            </div>

            <div className="bg-gradient-to-br from-[#009639]/5 to-[#009639]/10 dark:from-[#009639]/10 dark:to-[#009639]/20 rounded-xl border border-[#009639]/20 dark:border-[#009639]/30 p-4 hover:shadow-lg transition-all text-center">
              <Database className="w-8 h-8 text-[#009639] mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">{t.about.vectorDb}</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">Pinecone</p>
            </div>

            <div className="bg-gradient-to-br from-[#009639]/5 to-[#009639]/10 dark:from-[#009639]/10 dark:to-[#009639]/20 rounded-xl border border-[#009639]/20 dark:border-[#009639]/30 p-4 hover:shadow-lg transition-all text-center">
              <Globe className="w-8 h-8 text-[#009639] mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">{t.about.storage}</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">Google Drive</p>
            </div>

            <div className="bg-gradient-to-br from-[#009639]/5 to-[#009639]/10 dark:from-[#009639]/10 dark:to-[#009639]/20 rounded-xl border border-[#009639]/20 dark:border-[#009639]/30 p-4 hover:shadow-lg transition-all text-center">
              <Rocket className="w-8 h-8 text-[#009639] mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">{t.about.deployment}</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">Railway + Vercel</p>
            </div>

            <div className="bg-gradient-to-br from-[#1A1F2C]/5 to-[#1A1F2C]/10 dark:from-slate-700 dark:to-slate-600 rounded-xl border border-[#1A1F2C]/20 dark:border-slate-600 p-4 hover:shadow-lg transition-all text-center">
              <Code className="w-8 h-8 text-[#1A1F2C] dark:text-white mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">{t.about.api}</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">FastAPI</p>
            </div>
          </div>
        </div>

        {/* CTA Final */}
        <div className="bg-gradient-to-br from-[#009639]/10 via-white dark:via-[#132318] to-[#009639]/10 rounded-3xl border-2 border-[#009639]/30 dark:border-[#009639]/40 p-8 lg:p-12 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-[#009639] to-[#009639] rounded-2xl flex items-center justify-center shadow-xl mx-auto mb-6">
            <Award className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-[#1A1F2C] dark:text-white mb-4">{t.about.ctaTitle}</h2>
          <p className="text-lg text-[#6B7280] dark:text-slate-400 max-w-3xl mx-auto mb-8">
            {t.about.ctaDesc}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:contact@ocpgroup.ma"
              className="px-8 py-4 bg-gradient-to-r from-[#009639] to-[#007A2E] text-white rounded-xl font-semibold hover:shadow-xl transition-all inline-flex items-center gap-2"
            >
              <span>{t.about.contactUs}</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="https://www.ocpgroup.ma"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-[#E5E7EB] dark:border-[#234D3E] text-[#1A1F2C] dark:text-white rounded-xl font-semibold hover:border-[#009639] hover:text-[#009639] transition-all inline-flex items-center gap-2"
            >
              <span>{t.about.learnMoreBtn}</span>
              <Globe className="w-5 h-5" />
            </a>
          </div>
        </div>

      </div>
    </>
  );
}
