import { useState } from 'react';
import { CheckCircle, AlertCircle, Upload, Cloud, Zap, Search, Shield, FileText } from 'lucide-react';
import Header from '../components/Header/Header';
import FileDropzone from '../components/Upload/FileDropzone';
import UploadedFileItem from '../components/Upload/UploadedFileItem';
import Loader from '../components/Loader';
import { useUploader } from '../hooks/useUploader';
import { useLanguage } from '../hooks/useLanguage';

export default function DocUploader() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const { uploadFiles, uploading, error, progress } = useUploader();
  const { t } = useLanguage();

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
        title={t.docUploader.title}
        subtitle={t.docUploader.subtitle}
      />

      <div className="pl-4 pr-4 pt-4 pb-4 sm:pl-4 sm:pr-4 sm:pt-4 sm:pb-4 lg:pl-6 lg:pr-6 lg:pt-6 lg:pb-6 max-w-7xl mx-auto min-h-screen bg-white dark:bg-[#0D1F1A] transition-colors">
        {/* Alerts */}
        {uploadSuccess && (
          <div className="bg-[#E9F8EE] dark:bg-green-900/20 border border-[#5FCC83] dark:border-green-800 text-[#3A3A3C] dark:text-green-400 px-6 py-4 rounded-[14px] flex items-center gap-3 mb-6 shadow-sm">
            <CheckCircle className="w-5 h-5 text-[#5FCC83] dark:text-green-400" />
            <div>
              <p className="font-semibold text-base">{t.docUploader.uploadSuccess}</p>
              <p className="text-sm mt-1 text-[#3A3A3C]/80 dark:text-green-400/80">
                Vos documents ont été téléversés et sont maintenant disponibles pour l'analyse IA.
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-6 py-4 rounded-xl flex items-center gap-3 mb-6 shadow-sm">
            <AlertCircle className="w-5 h-5" />
            <span className="font-medium">{error}</span>
          </div>
        )}

        {/* Main Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* LEFT CARD - Simple & Secure Upload */}
          <div className="bg-white dark:bg-slate-800/50 rounded-[14px] border border-[#EAECEF] dark:border-slate-700 p-4 sm:p-6 lg:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#E8F8F5] rounded-xl flex items-center justify-center">
                <Upload className="w-6 h-6 text-[#009639]" />
              </div>
              <h2 className="text-xl font-semibold text-[#3A3A3C] dark:text-slate-200">{t.docUploader.secureUpload}</h2>
            </div>

            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed text-sm">
              {t.docUploader.secureUploadDesc}
            </p>

            <div className="space-y-5 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#E8F8F5] rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-[#009639] font-bold text-lg">1</span>
                </div>
                <div>
                  <h3 className="font-semibold text-[#3A3A3C] dark:text-slate-200 mb-1">{t.docUploader.step1Title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{t.docUploader.step1Desc}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#E9F8EE] rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-[#5FCC83] font-bold text-lg">2</span>
                </div>
                <div>
                  <h3 className="font-semibold text-[#3A3A3C] dark:text-slate-200 mb-1">{t.docUploader.step2Title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{t.docUploader.step2Desc}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#E8F8F5] rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-[#009639] font-bold text-lg">3</span>
                </div>
                <div>
                  <h3 className="font-semibold text-[#3A3A3C] dark:text-slate-200 mb-1">{t.docUploader.step3Title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{t.docUploader.step3Desc}</p>
                </div>
              </div>
            </div>

            {/* Features List */}
            <div className="bg-[#E8F8F5] dark:bg-slate-800/50 rounded-[14px] p-5 border border-[#EAECEF] dark:border-slate-700 mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Cloud className="w-5 h-5 text-[#009639]" />
                  <span className="text-sm font-medium text-[#3A3A3C] dark:text-slate-200">{t.docUploader.secureStorage}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-[#5FCC83]" />
                  <span className="text-sm font-medium text-[#3A3A3C] dark:text-slate-200">{t.docUploader.fastProcessing}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Search className="w-5 h-5 text-[#009639]" />
                  <span className="text-sm font-medium text-[#3A3A3C] dark:text-slate-200">{t.docUploader.aiSearch}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-[#5FCC83]" />
                  <span className="text-sm font-medium text-[#3A3A3C] dark:text-slate-200">{t.docUploader.security}</span>
                </div>
              </div>
            </div>

            {/* Supported Formats */}
            <div className="bg-white dark:bg-slate-800/50 rounded-[14px] p-5 border border-[#EAECEF] dark:border-slate-700">
              <h4 className="font-semibold text-[#3A3A3C] dark:text-slate-200 mb-3 text-sm">{t.docUploader.supportedFormat}</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#E8F8F5] dark:bg-slate-700 text-[#009639] dark:text-green-400 rounded-lg text-xs font-medium">PDF (.pdf)</span>
              </div>
            </div>
          </div>

          {/* RIGHT CARD - Upload Documents */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800/50 rounded-[14px] border border-[#EAECEF] dark:border-slate-700 p-4 sm:p-6 lg:p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-[#3A3A3C] dark:text-slate-200 mb-6">{t.docUploader.uploadYourDocs}</h2>

              <FileDropzone
                onFilesSelected={handleFilesSelected}
                accept=".pdf"
                multiple={true}
              />

              <div className="mt-4 text-center">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{t.docUploader.dragDropOrClick}</p>
                <button
                  onClick={() => document.querySelector('input[type="file"]')?.click()}
                  className="px-6 py-3 bg-[#009639] text-white rounded-xl font-medium hover:bg-[#007A2E] transition-colors shadow-sm inline-flex items-center gap-2"
                >
                  <Upload className="w-5 h-5" />
                  {t.docUploader.selectFiles}
                </button>
              </div>
            </div>

            {/* Cloud Integration */}
            <div className="bg-white dark:bg-slate-800/50 rounded-[14px] border border-[#EAECEF] dark:border-slate-700 p-4 sm:p-6 lg:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#E9F8EE] dark:bg-slate-700 rounded-xl flex items-center justify-center">
                  <Cloud className="w-5 h-5 text-[#5FCC83]" />
                </div>
                <h3 className="text-lg font-semibold text-[#3A3A3C] dark:text-slate-200">{t.docUploader.cloudIntegration}</h3>
              </div>

              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">
                {t.docUploader.cloudIntegrationDesc}
              </p>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle className="w-4 h-4 text-[#5FCC83]" />
                  <span>{t.docUploader.batchUpload}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle className="w-4 h-4 text-[#5FCC83]" />
                  <span>{t.docUploader.noOAuth}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle className="w-4 h-4 text-[#5FCC83]" />
                  <span>{t.docUploader.automatedProcessing}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle className="w-4 h-4 text-[#5FCC83]" />
                  <span>{t.docUploader.immediateIndexing}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Files Section */}
        {selectedFiles.length > 0 && (
          <div className="bg-white dark:bg-slate-800/50 rounded-[14px] border border-[#EAECEF] dark:border-slate-700 p-4 sm:p-6 lg:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8F8F5] dark:bg-slate-700 rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#009639]" />
                </div>
                <h3 className="text-xl font-semibold text-[#3A3A3C] dark:text-slate-200">
                  {t.docUploader.selectedFiles} ({selectedFiles.length})
                </h3>
              </div>
              <button
                onClick={() => setSelectedFiles([])}
                className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium hover:underline"
              >
                {t.docUploader.clearAll}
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
                <Loader size="md" text={t.docUploader.uploadingInProgress} />
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                  <div
                    className="bg-[#009639] h-3 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 text-center font-medium">{Math.round(progress)}%</p>
              </div>
            )}

            {!uploading && (
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="w-full bg-[#009639] text-white py-4 rounded-xl font-semibold hover:bg-[#007A2E] transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Upload className="w-5 h-5" />
                {t.docUploader.uploadButton} {selectedFiles.length} {selectedFiles.length === 1 ? t.docUploader.document : t.docUploader.documents}
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
