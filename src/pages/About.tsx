import {
  FileText, Brain, Sparkles, Database, ArrowRight, Code, Award,
  Target, Lightbulb, Rocket, Zap, Users, Shield, TrendingUp,
  Lock, CheckCircle, BarChart3, Clock, Globe, Layers, Star
} from 'lucide-react';
import Header from '../components/Header/Header';

export default function About() {
  return (
    <>
      <Header
        title="À propos d'OCP Smart Industrie"
        subtitle="Plateforme d'intelligence opérationnelle pour l'industrie 4.0"
      />

      <div className="pl-20 pr-4 sm:pl-6 sm:pr-6 lg:pl-8 lg:pr-8 py-8 space-y-16 max-w-7xl mx-auto bg-[#F9FAFB] dark:bg-[#0F172A] min-h-screen">

        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-[#3BA3F2] via-[#2B8FD9] to-[#2080C9] rounded-3xl shadow-2xl p-8 lg:p-12 text-white overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full -ml-36 -mb-36"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center shadow-xl">
                <Rocket className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-4xl font-bold">OCP Smart Industrie</h2>
                <p className="text-lg text-white/90 mt-1">Intelligence Opérationnelle Nouvelle Génération</p>
              </div>
            </div>

            <p className="text-lg text-white/95 leading-relaxed max-w-4xl mb-8">
              Une plateforme d'intelligence opérationnelle conçue pour transformer la gestion de l'information industrielle
              chez OCP Group. Combinant IA avancée, traitement du langage naturel et automatisation intelligente pour
              centraliser et exploiter les connaissances organisationnelles.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <Database className="w-8 h-8 text-[#36C98E] mb-3" />
                <p className="text-3xl font-bold mb-1">10,000+</p>
                <p className="text-white/80">Documents indexés</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <Zap className="w-8 h-8 text-[#FF9800] mb-3" />
                <p className="text-3xl font-bold mb-1">95%</p>
                <p className="text-white/80">Précision IA</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <Clock className="w-8 h-8 text-white mb-3" />
                <p className="text-3xl font-bold mb-1">&lt;2s</p>
                <p className="text-white/80">Temps de réponse</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="group bg-white dark:bg-[#1E293B] rounded-3xl border-2 border-[#3BA3F2]/20 dark:border-[#3BA3F2]/30 p-8 hover:border-[#3BA3F2] hover:shadow-2xl transition-all">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#3BA3F2] to-[#2B8FD9] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-[#1A1F2C] dark:text-white">Mission</h3>
            </div>
            <p className="text-[#6B7280] dark:text-slate-400 leading-relaxed text-lg">
              Transformer l'industrie marocaine avec une solution d'IA qui démocratise l'accès à l'information,
              automatise les processus critiques et permet des décisions éclairées en temps réel.
            </p>
          </div>

          <div className="group bg-white dark:bg-[#1E293B] rounded-3xl border-2 border-[#36C98E]/20 dark:border-[#36C98E]/30 p-8 hover:border-[#36C98E] hover:shadow-2xl transition-all">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#36C98E] to-[#2FA876] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-[#1A1F2C] dark:text-white">Vision</h3>
            </div>
            <p className="text-[#6B7280] dark:text-slate-400 leading-relaxed text-lg">
              Devenir la référence en intelligence opérationnelle industrielle, créant un écosystème où l'IA
              augmente les capacités humaines et propulse l'innovation continue.
            </p>
          </div>
        </div>

        {/* Fonctionnalités Clés */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1A1F2C] dark:text-white mb-3">Fonctionnalités Principales</h2>
            <p className="text-lg text-[#6B7280] dark:text-slate-400 max-w-2xl mx-auto">
              Des solutions intelligentes pour chaque défi industriel
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="group bg-gradient-to-br from-white dark:from-[#1E293B] to-[#36C98E]/5 dark:to-[#36C98E]/10 rounded-3xl border border-[#36C98E]/30 p-8 hover:shadow-2xl hover:-translate-y-2 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-[#36C98E] to-[#2FA876] rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#1A1F2C] dark:text-white mb-4">Gestion Documentaire Intelligente</h3>
              <p className="text-[#6B7280] dark:text-slate-400 leading-relaxed mb-4">
                Indexation multi-format avec OCR avancé et recherche vectorielle sémantique. Support multi-langues
                avec versioning automatique.
              </p>
              <div className="flex items-center gap-2 text-[#36C98E] font-semibold">
                <ArrowRight className="w-5 h-5" />
                <span>En savoir plus</span>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-white dark:from-[#1E293B] to-[#3BA3F2]/5 dark:to-[#3BA3F2]/10 rounded-3xl border border-[#3BA3F2]/30 p-8 hover:shadow-2xl hover:-translate-y-2 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-[#3BA3F2] to-[#2B8FD9] rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#1A1F2C] dark:text-white mb-4">Assistant IA Conversationnel</h3>
              <p className="text-[#6B7280] dark:text-slate-400 leading-relaxed mb-4">
                Agent intelligent basé sur GPT-4 avec RAG, capable de répondre aux questions complexes avec
                contextualisation automatique.
              </p>
              <div className="flex items-center gap-2 text-[#3BA3F2] font-semibold">
                <ArrowRight className="w-5 h-5" />
                <span>En savoir plus</span>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-white dark:from-[#1E293B] to-[#FF9800]/5 dark:to-[#FF9800]/10 rounded-3xl border border-[#FF9800]/30 p-8 hover:shadow-2xl hover:-translate-y-2 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FF9800] to-[#F57C00] rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#1A1F2C] dark:text-white mb-4">Génération Automatisée</h3>
              <p className="text-[#6B7280] dark:text-slate-400 leading-relaxed mb-4">
                Workflows intelligents pour génération automatique de rapports, synthèses techniques et analyses
                avec templates personnalisables.
              </p>
              <div className="flex items-center gap-2 text-[#FF9800] font-semibold">
                <ArrowRight className="w-5 h-5" />
                <span>En savoir plus</span>
              </div>
            </div>
          </div>
        </div>

        {/* Impacts Mesurables */}
        <div className="bg-gradient-to-br from-[#F8FAFC] to-white dark:from-[#1E293B] dark:to-[#0F172A] rounded-3xl border border-[#E5E7EB] dark:border-slate-700 p-8 lg:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1A1F2C] dark:text-white mb-3">Impacts Mesurables</h2>
            <p className="text-lg text-[#6B7280] dark:text-slate-400">Des résultats concrets et quantifiables</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white dark:bg-[#1E293B] rounded-2xl border border-[#3BA3F2]/20 dark:border-[#3BA3F2]/30 hover:border-[#3BA3F2] hover:shadow-lg transition-all">
              <TrendingUp className="w-12 h-12 text-[#3BA3F2] mx-auto mb-4" />
              <p className="text-5xl font-bold text-[#3BA3F2] mb-2">50%</p>
              <p className="text-[#1A1F2C] dark:text-white font-semibold">Accès plus rapide</p>
              <p className="text-sm text-[#6B7280] dark:text-slate-400 mt-1">à l'information</p>
            </div>

            <div className="text-center p-6 bg-white dark:bg-[#1E293B] rounded-2xl border border-[#36C98E]/20 dark:border-[#36C98E]/30 hover:border-[#36C98E] hover:shadow-lg transition-all">
              <Zap className="w-12 h-12 text-[#36C98E] mx-auto mb-4" />
              <p className="text-5xl font-bold text-[#36C98E] mb-2">70%</p>
              <p className="text-[#1A1F2C] dark:text-white font-semibold">Réduction du travail</p>
              <p className="text-sm text-[#6B7280] dark:text-slate-400 mt-1">manuel répétitif</p>
            </div>

            <div className="text-center p-6 bg-white dark:bg-[#1E293B] rounded-2xl border border-[#FF9800]/20 dark:border-[#FF9800]/30 hover:border-[#FF9800] hover:shadow-lg transition-all">
              <Star className="w-12 h-12 text-[#FF9800] mx-auto mb-4" />
              <p className="text-5xl font-bold text-[#FF9800] mb-2">90%</p>
              <p className="text-[#1A1F2C] dark:text-white font-semibold">Satisfaction</p>
              <p className="text-sm text-[#6B7280] dark:text-slate-400 mt-1">des utilisateurs</p>
            </div>

            <div className="text-center p-6 bg-white dark:bg-[#1E293B] rounded-2xl border border-[#8B5CF6]/20 dark:border-[#8B5CF6]/30 hover:border-[#8B5CF6] hover:shadow-lg transition-all">
              <Database className="w-12 h-12 text-[#8B5CF6] mx-auto mb-4" />
              <p className="text-5xl font-bold text-[#8B5CF6] mb-2">100%</p>
              <p className="text-[#1A1F2C] dark:text-white font-semibold">Connaissance</p>
              <p className="text-sm text-[#6B7280] dark:text-slate-400 mt-1">consolidée</p>
            </div>
          </div>
        </div>

        {/* Sécurité */}
        <div className="bg-gradient-to-br from-[#1A1F2C] via-[#2D3748] to-[#1A1F2C] rounded-3xl p-8 lg:p-12 shadow-2xl text-white">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[#36C98E] to-[#3BA3F2] rounded-2xl flex items-center justify-center shadow-xl">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Sécurité & Protection des Données OCP</h2>
              <p className="text-white/80 mt-1">Sécurité de niveau industriel pour vos données critiques</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#36C98E]/20 to-[#3BA3F2]/20 rounded-2xl border border-[#36C98E]/30 p-6 mb-8">
            <p className="text-white/95 text-lg leading-relaxed">
              La sécurité des informations confidentielles d'OCP est notre priorité absolue. Chaque document,
              chaque interaction et chaque donnée est protégé par des mécanismes de sécurité multicouches
              conformes aux plus hauts standards internationaux et aux exigences d'OCP Group.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <Shield className="w-10 h-10 text-[#36C98E] mb-4" />
              <h4 className="font-bold text-white text-lg mb-2">Chiffrement AES-256</h4>
              <p className="text-white/70 text-sm">Protection maximale des données au repos et en transit avec TLS 1.3</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <Users className="w-10 h-10 text-[#3BA3F2] mb-4" />
              <h4 className="font-bold text-white text-lg mb-2">Contrôle d'Accès RBAC</h4>
              <p className="text-white/70 text-sm">Permissions granulaires par document et niveau de sensibilité</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <CheckCircle className="w-10 h-10 text-[#FF9800] mb-4" />
              <h4 className="font-bold text-white text-lg mb-2">Conformité ISO 27001</h4>
              <p className="text-white/70 text-sm">Respect RGPD et standards de sécurité industrielle OCP</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <Database className="w-10 h-10 text-[#36C98E] mb-4" />
              <h4 className="font-bold text-white text-lg mb-2">Backups Automatiques</h4>
              <p className="text-white/70 text-sm">Sauvegardes chiffrées quotidiennes avec réplication géographique</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <Lock className="w-10 h-10 text-[#3BA3F2] mb-4" />
              <h4 className="font-bold text-white text-lg mb-2">MFA & SSO</h4>
              <p className="text-white/70 text-sm">Authentification multi-facteurs obligatoire et intégration SSO</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <Shield className="w-10 h-10 text-[#FF9800] mb-4" />
              <h4 className="font-bold text-white text-lg mb-2">Audit Trail Complet</h4>
              <p className="text-white/70 text-sm">Traçabilité totale avec horodatage et géolocalisation</p>
            </div>
          </div>

          <div className="mt-8 bg-[#36C98E]/10 border border-[#36C98E]/30 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-8 h-8 text-[#36C98E] flex-shrink-0" />
              <div>
                <h4 className="font-bold text-white text-xl mb-2">Engagement Sécurité OCP</h4>
                <p className="text-white/90 leading-relaxed">
                  Audits de sécurité réguliers, tests de pénétration et mises à jour continues pour garantir
                  la protection maximale du patrimoine informationnel d'OCP Group contre toute menace.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Architecture & Technologies */}
        <div className="bg-white dark:bg-[#1E293B] rounded-3xl border border-[#E5E7EB] dark:border-slate-700 p-8 lg:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1A1F2C] dark:text-white mb-3">Architecture Technologique</h2>
            <p className="text-lg text-[#6B7280] dark:text-slate-400">Stack moderne et performant</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-[#3BA3F2]/5 to-[#3BA3F2]/10 dark:from-[#3BA3F2]/10 dark:to-[#3BA3F2]/20 rounded-xl border border-[#3BA3F2]/20 dark:border-[#3BA3F2]/30 p-4 hover:shadow-lg transition-all text-center">
              <Code className="w-8 h-8 text-[#3BA3F2] mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">Frontend</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">React + TypeScript</p>
            </div>

            <div className="bg-gradient-to-br from-[#36C98E]/5 to-[#36C98E]/10 dark:from-[#36C98E]/10 dark:to-[#36C98E]/20 rounded-xl border border-[#36C98E]/20 dark:border-[#36C98E]/30 p-4 hover:shadow-lg transition-all text-center">
              <Database className="w-8 h-8 text-[#36C98E] mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">Database</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">Supabase</p>
            </div>

            <div className="bg-gradient-to-br from-[#8B5CF6]/5 to-[#8B5CF6]/10 dark:from-[#8B5CF6]/10 dark:to-[#8B5CF6]/20 rounded-xl border border-[#8B5CF6]/20 dark:border-[#8B5CF6]/30 p-4 hover:shadow-lg transition-all text-center">
              <Brain className="w-8 h-8 text-[#8B5CF6] mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">AI/ML</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">OpenAI GPT-4</p>
            </div>

            <div className="bg-gradient-to-br from-[#FF9800]/5 to-[#FF9800]/10 dark:from-[#FF9800]/10 dark:to-[#FF9800]/20 rounded-xl border border-[#FF9800]/20 dark:border-[#FF9800]/30 p-4 hover:shadow-lg transition-all text-center">
              <Zap className="w-8 h-8 text-[#FF9800] mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">Automation</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">n8n Workflows</p>
            </div>

            <div className="bg-gradient-to-br from-[#3BA3F2]/5 to-[#3BA3F2]/10 dark:from-[#3BA3F2]/10 dark:to-[#3BA3F2]/20 rounded-xl border border-[#3BA3F2]/20 dark:border-[#3BA3F2]/30 p-4 hover:shadow-lg transition-all text-center">
              <Database className="w-8 h-8 text-[#3BA3F2] mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">Vector DB</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">Pinecone</p>
            </div>

            <div className="bg-gradient-to-br from-[#36C98E]/5 to-[#36C98E]/10 dark:from-[#36C98E]/10 dark:to-[#36C98E]/20 rounded-xl border border-[#36C98E]/20 dark:border-[#36C98E]/30 p-4 hover:shadow-lg transition-all text-center">
              <Globe className="w-8 h-8 text-[#36C98E] mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">Storage</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">Google Drive</p>
            </div>

            <div className="bg-gradient-to-br from-[#3BA3F2]/5 to-[#3BA3F2]/10 dark:from-[#3BA3F2]/10 dark:to-[#3BA3F2]/20 rounded-xl border border-[#3BA3F2]/20 dark:border-[#3BA3F2]/30 p-4 hover:shadow-lg transition-all text-center">
              <Rocket className="w-8 h-8 text-[#3BA3F2] mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">Deployment</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">Railway + Vercel</p>
            </div>

            <div className="bg-gradient-to-br from-[#1A1F2C]/5 to-[#1A1F2C]/10 dark:from-slate-700 dark:to-slate-600 rounded-xl border border-[#1A1F2C]/20 dark:border-slate-600 p-4 hover:shadow-lg transition-all text-center">
              <Code className="w-8 h-8 text-[#1A1F2C] dark:text-white mx-auto mb-2" />
              <h4 className="text-sm font-semibold text-[#1A1F2C] dark:text-white mb-1">API</h4>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">FastAPI</p>
            </div>
          </div>
        </div>

        {/* CTA Final */}
        <div className="bg-gradient-to-br from-[#36C98E]/10 via-white dark:via-[#1E293B] to-[#3BA3F2]/10 rounded-3xl border-2 border-[#36C98E]/30 dark:border-[#36C98E]/40 p-8 lg:p-12 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-[#36C98E] to-[#3BA3F2] rounded-2xl flex items-center justify-center shadow-xl mx-auto mb-6">
            <Award className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-[#1A1F2C] dark:text-white mb-4">Rejoignez l'Avenir de l'Industrie 4.0</h2>
          <p className="text-lg text-[#6B7280] dark:text-slate-400 max-w-3xl mx-auto mb-8">
            OCP Smart Industrie est le fruit d'une collaboration entre expertise industrielle, excellence
            technologique et vision stratégique. Merci aux équipes OCP et aux partenaires qui rendent cette
            innovation possible.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:contact@ocpgroup.ma"
              className="px-8 py-4 bg-gradient-to-r from-[#3BA3F2] to-[#2B8FD9] text-white rounded-xl font-semibold hover:shadow-xl transition-all inline-flex items-center gap-2"
            >
              <span>Nous Contacter</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="https://www.ocpgroup.ma"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-[#E5E7EB] dark:border-slate-600 text-[#1A1F2C] dark:text-white rounded-xl font-semibold hover:border-[#3BA3F2] hover:text-[#3BA3F2] transition-all inline-flex items-center gap-2"
            >
              <span>En Savoir Plus</span>
              <Globe className="w-5 h-5" />
            </a>
          </div>
        </div>

      </div>
    </>
  );
}
