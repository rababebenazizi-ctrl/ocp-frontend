import { useState } from 'react';
import { CheckCircle, AlertCircle, Upload, Cloud, Zap, Search, Shield, FileText } from 'lucide-react';
import Header from '../components/Header/Header';
import FileDropzone from '../components/Upload/FileDropzone';
import UploadedFileItem from '../components/Upload/UploadedFileItem';
import Loader from '../components/Loader';
import { useUploader } from '../hooks/useUploader';

export default function DocUploader() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const { uploadFiles, uploading, error, progress, responseMessage } = useUploader();

  const handleFilesSelected = (files: File[]) => {
    setSelectedFiles(prev => [...prev, ...files]);
    setUploadSuccess(false);
  };

  const handleRemoveFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;

    const result = await uploadFiles(selectedFiles);

    if (result.success) {
      setUploadSuccess(true);
      setSelectedFiles([]);
      setTimeout(() => setUploadSuccess(false), 5000);
    }
  };

  return (
    <>
      <Header
        title="Importation de Documents"
        subtitle="Téléversez vos documents pour alimenter la base de connaissances intelligente"
      />

      <div className="pl-20 pr-4 pt-4 pb-4 sm:pl-6 sm:pr-6 sm:pt-6 sm:pb-6 lg:pl-8 lg:pr-8 lg:pt-8 lg:pb-8 max-w-7xl mx-auto min-h-screen">
        {/* Alerts */}
        {uploadSuccess && (
          <div className="bg-[#E9F8EE] border border-[#5FCC83] text-[#3A3A3C] px-6 py-4 rounded-[14px] flex items-center gap-3 mb-6 shadow-sm">
            <CheckCircle className="w-5 h-5 text-[#5FCC83]" />
            <div>
              <span className="font-medium">Documents téléversés avec succès !</span>
              {responseMessage && <p className="text-sm mt-1">{responseMessage}</p>}
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl flex items-center gap-3 mb-6 shadow-sm">
            <AlertCircle className="w-5 h-5" />
            <span className="font-medium">{error}</span>
          </div>
        )}

        {/* Main Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* LEFT CARD - Simple & Secure Upload */}
          <div className="bg-white rounded-[14px] border border-[#EAECEF] p-4 sm:p-6 lg:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#ECF4FF] rounded-xl flex items-center justify-center">
                <Upload className="w-6 h-6 text-[#4EA8DE]" />
              </div>
              <h2 className="text-xl font-semibold text-[#3A3A3C]">Téléversement Sécurisé</h2>
            </div>

            <p className="text-slate-600 mb-6 leading-relaxed text-sm">
              Votre contenu est stocké en toute sécurité et devient consultable via nos pipelines IA.
            </p>

            <div className="space-y-5 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#ECF4FF] rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-[#4EA8DE] font-bold text-lg">1</span>
                </div>
                <div>
                  <h3 className="font-semibold text-[#3A3A3C] mb-1">Importation</h3>
                  <p className="text-sm text-slate-600">Glissez-déposez vos fichiers ou sélectionnez-les depuis votre appareil.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#E9F8EE] rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-[#5FCC83] font-bold text-lg">2</span>
                </div>
                <div>
                  <h3 className="font-semibold text-[#3A3A3C] mb-1">Traitement</h3>
                  <p className="text-sm text-slate-600">Les documents sont analysés, normalisés et indexés automatiquement.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#ECF4FF] rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-[#4EA8DE] font-bold text-lg">3</span>
                </div>
                <div>
                  <h3 className="font-semibold text-[#3A3A3C] mb-1">Recherche</h3>
                  <p className="text-sm text-slate-600">L'information devient instantanément accessible via les services OCP Assistant, Smart Solution et la recherche IA.</p>
                </div>
              </div>
            </div>

            {/* Features List */}
            <div className="bg-[#ECF4FF] rounded-[14px] p-5 border border-[#EAECEF] mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Cloud className="w-5 h-5 text-[#4EA8DE]" />
                  <span className="text-sm font-medium text-[#3A3A3C]">Stockage Sécurisé</span>
                </div>
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-[#5FCC83]" />
                  <span className="text-sm font-medium text-[#3A3A3C]">Traitement Rapide</span>
                </div>
                <div className="flex items-center gap-3">
                  <Search className="w-5 h-5 text-[#4EA8DE]" />
                  <span className="text-sm font-medium text-[#3A3A3C]">Recherche IA</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-[#5FCC83]" />
                  <span className="text-sm font-medium text-[#3A3A3C]">Sécurité</span>
                </div>
              </div>
            </div>

            {/* Supported Formats */}
            <div className="bg-white rounded-[14px] p-5 border border-[#EAECEF]">
              <h4 className="font-semibold text-[#3A3A3C] mb-3 text-sm">Format supporté</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#ECF4FF] text-[#4EA8DE] rounded-lg text-xs font-medium">PDF (.pdf)</span>
              </div>
            </div>
          </div>

          {/* RIGHT CARD - Upload Documents */}
          <div className="space-y-6">
            <div className="bg-white rounded-[14px] border border-[#EAECEF] p-4 sm:p-6 lg:p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-[#3A3A3C] mb-6">Téléversez vos documents</h2>

              <FileDropzone
                onFilesSelected={handleFilesSelected}
                accept=".pdf"
                multiple={true}
              />

              <div className="mt-4 text-center">
                <p className="text-sm text-slate-600 mb-4">Drag & drop ou cliquez pour sélectionner</p>
                <button
                  onClick={() => document.querySelector('input[type="file"]')?.click()}
                  className="px-6 py-3 bg-[#2979FF] text-white rounded-xl font-medium hover:bg-[#2565d6] transition-colors shadow-sm inline-flex items-center gap-2"
                >
                  <Upload className="w-5 h-5" />
                  Sélectionner des fichiers
                </button>
              </div>
            </div>

            {/* Cloud Integration */}
            <div className="bg-white rounded-[14px] border border-[#EAECEF] p-4 sm:p-6 lg:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#E9F8EE] rounded-xl flex items-center justify-center">
                  <Cloud className="w-5 h-5 text-[#5FCC83]" />
                </div>
                <h3 className="text-lg font-semibold text-[#3A3A3C]">Intégration Cloud OCP</h3>
              </div>

              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                Les fichiers sont transférés en toute sécurité vers l'espace de stockage interne OCP grâce à un compte de service n8n.
              </p>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle className="w-4 h-4 text-[#5FCC83]" />
                  <span>Téléversement par lots</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle className="w-4 h-4 text-[#5FCC83]" />
                  <span>Aucun OAuth requis</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle className="w-4 h-4 text-[#5FCC83]" />
                  <span>Traitement automatisé</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle className="w-4 h-4 text-[#5FCC83]" />
                  <span>Indexation immédiate après upload</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Files Section */}
        {selectedFiles.length > 0 && (
          <div className="bg-white rounded-[14px] border border-[#EAECEF] p-4 sm:p-6 lg:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#ECF4FF] rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#4EA8DE]" />
                </div>
                <h3 className="text-xl font-semibold text-[#3A3A3C]">
                  Fichiers sélectionnés ({selectedFiles.length})
                </h3>
              </div>
              <button
                onClick={() => setSelectedFiles([])}
                className="text-sm text-red-600 hover:text-red-700 font-medium hover:underline"
              >
                Effacer tout
              </button>
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto mb-6">
              {selectedFiles.map((file, index) => (
                <UploadedFileItem
                  key={index}
                  filename={file.name}
                  size={file.size}
                  onRemove={() => handleRemoveFile(index)}
                />
              ))}
            </div>

            {uploading && (
              <div className="space-y-3 mb-6">
                <Loader size="md" text="Téléversement en cours..." />
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div
                    className="bg-[#2979FF] h-3 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-slate-600 text-center font-medium">{Math.round(progress)}%</p>
              </div>
            )}

            {!uploading && (
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="w-full bg-[#2979FF] text-white py-4 rounded-xl font-semibold hover:bg-[#2565d6] transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Upload className="w-5 h-5" />
                Téléverser {selectedFiles.length} {selectedFiles.length === 1 ? 'document' : 'documents'}
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
