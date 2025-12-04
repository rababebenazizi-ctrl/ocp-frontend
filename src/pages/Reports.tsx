import { useState } from 'react';
import { Download, FileText, Calendar, Filter, TrendingUp, Users, MessageSquare, Activity } from 'lucide-react';
import Header from '../components/Header/Header';

interface Report {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  bgColor: string;
  metrics: string[];
}

export default function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedFormat, setSelectedFormat] = useState('pdf');

  const reports: Report[] = [
    {
      id: 'usage',
      title: 'Rapport d\'Utilisation',
      description: 'Statistiques détaillées d\'utilisation de la plateforme',
      icon: Activity,
      color: 'text-[#3BA3F2]',
      bgColor: 'bg-gradient-to-br from-[#E3F2FD] to-[#BBDEFB]',
      metrics: ['Utilisateurs actifs', 'Sessions', 'Temps moyen', 'Taux d\'engagement']
    },
    {
      id: 'documents',
      title: 'Rapport Documents',
      description: 'Analyse des documents téléversés et traités',
      icon: FileText,
      color: 'text-[#36C98E]',
      bgColor: 'bg-gradient-to-br from-[#E8F8F5] to-[#C8E6C9]',
      metrics: ['Documents traités', 'Taille totale', 'Formats', 'Taux de réussite']
    },
    {
      id: 'ai-performance',
      title: 'Performance IA',
      description: 'Métriques de performance de l\'assistant IA',
      icon: MessageSquare,
      color: 'text-[#FF9800]',
      bgColor: 'bg-gradient-to-br from-[#FFF3E0] to-[#FFE0B2]',
      metrics: ['Requêtes traitées', 'Temps de réponse', 'Score de précision', 'Satisfaction']
    },
    {
      id: 'team',
      title: 'Rapport d\'Équipe',
      description: 'Activité et contributions des membres',
      icon: Users,
      color: 'text-[#9C27B0]',
      bgColor: 'bg-gradient-to-br from-[#F3E5F5] to-[#E1BEE7]',
      metrics: ['Membres actifs', 'Contributions', 'Temps de connexion', 'Productivité']
    }
  ];

  const handleGenerateReport = (reportId: string) => {
    console.log(`Generating ${reportId} report for ${selectedPeriod} in ${selectedFormat} format`);
  };

  const handleExportAll = () => {
    console.log(`Exporting all reports for ${selectedPeriod} in ${selectedFormat} format`);
  };

  return (
    <>
      <Header
        title="Rapports et Exports"
        subtitle="Générez et téléchargez des rapports détaillés sur votre plateforme"
      />

      <div className="pl-20 pr-4 sm:pl-6 sm:pr-6 lg:pl-8 lg:pr-8 py-6 lg:py-8 space-y-6 bg-[#F9FAFB] min-h-screen max-w-[1920px] mx-auto">
        <div className="bg-white rounded-xl shadow-lg border border-[#E5E7EB] p-6">
          <h2 className="text-xl font-bold text-[#1A1F2C] mb-6 flex items-center gap-2">
            <Filter className="w-6 h-6 text-[#3BA3F2]" />
            Options d'Export
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-[#6B7280] mb-2">
                Période
              </label>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3BA3F2] bg-white"
              >
                <option value="week">Cette semaine</option>
                <option value="month">Ce mois</option>
                <option value="quarter">Ce trimestre</option>
                <option value="year">Cette année</option>
                <option value="custom">Personnalisé</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#6B7280] mb-2">
                Format
              </label>
              <select
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value)}
                className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3BA3F2] bg-white"
              >
                <option value="pdf">PDF</option>
                <option value="excel">Excel (XLSX)</option>
                <option value="csv">CSV</option>
                <option value="json">JSON</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={handleExportAll}
                className="w-full px-4 py-3 bg-gradient-to-r from-[#3BA3F2] to-[#2B8FD9] text-white rounded-lg hover:from-[#2B8FD9] hover:to-[#1E7BC8] transition-all font-medium flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Exporter Tout
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {reports.map((report) => (
            <div
              key={report.id}
              className="bg-white rounded-xl shadow-lg border border-[#E5E7EB] overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className={`${report.bgColor} p-6`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/90 rounded-xl flex items-center justify-center shadow-sm">
                      <report.icon className={`w-6 h-6 ${report.color}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1A1F2C] text-lg">{report.title}</h3>
                      <p className="text-sm text-[#6B7280] mt-1">{report.description}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h4 className="text-sm font-semibold text-[#1A1F2C] mb-3">Métriques Incluses:</h4>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {report.metrics.map((metric, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-sm text-[#6B7280]"
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${report.color.replace('text-', 'bg-')}`} />
                      {metric}
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handleGenerateReport(report.id)}
                  className="w-full px-4 py-3 bg-[#F9FAFB] hover:bg-[#E5E7EB] text-[#1A1F2C] rounded-lg transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Générer ce Rapport
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-[#3BA3F2] to-[#2B8FD9] rounded-xl shadow-lg p-8 text-white">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold flex items-center gap-2">
                <TrendingUp className="w-7 h-7" />
                Rapports Automatiques
              </h3>
              <p className="text-white/90 max-w-2xl">
                Configurez des rapports automatiques envoyés par email selon votre calendrier préféré. Restez informé de vos métriques importantes sans effort.
              </p>
            </div>
            <button className="px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-lg transition-colors font-medium whitespace-nowrap">
              Configurer
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-[#E5E7EB] p-6">
          <h2 className="text-xl font-bold text-[#1A1F2C] mb-4 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-[#3BA3F2]" />
            Historique des Exports
          </h2>
          <div className="space-y-3">
            {[
              { name: 'Rapport_Utilisation_Novembre.pdf', date: '03 Déc 2025', size: '2.4 MB' },
              { name: 'Performance_IA_Q4.xlsx', date: '01 Déc 2025', size: '856 KB' },
              { name: 'Documents_Analyse.csv', date: '28 Nov 2025', size: '124 KB' },
            ].map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border border-[#E5E7EB] rounded-lg hover:bg-[#F9FAFB] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#E3F2FD] to-[#BBDEFB] rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-[#3BA3F2]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#1A1F2C]">{file.name}</p>
                    <p className="text-xs text-[#6B7280]">{file.date} • {file.size}</p>
                  </div>
                </div>
                <button className="p-2 text-[#3BA3F2] hover:bg-[#E3F2FD] rounded-lg transition-colors">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
