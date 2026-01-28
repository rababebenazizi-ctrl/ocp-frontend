import { useCallback, useState } from 'react';
import { Upload, File } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

interface FileDropzoneProps {
  onFilesSelected: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
}

export default function FileDropzone({ onFilesSelected, accept = '*', multiple = true }: FileDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const { t } = useLanguage();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  }, []);

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    if (files && files.length > 0) {
      onFilesSelected(files);
    }
  }, [onFilesSelected]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFilesSelected(files);
    }
  };

  return (
    <div
      onDragEnter={handleDragIn}
      onDragLeave={handleDragOut}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
        isDragging
          ? 'border-green-600 bg-green-50'
          : 'border-slate-300 bg-slate-50 hover:border-green-400 hover:bg-green-50'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        {isDragging ? (
          <File className="w-16 h-16 text-green-600" />
        ) : (
          <Upload className="w-16 h-16 text-slate-400" />
        )}
        <div>
          <p className="text-lg font-semibold text-slate-800 mb-1">
            {isDragging ? t.docUploader.dropFilesHere : t.docUploader.dragDropHere}
          </p>
          <p className="text-sm text-slate-600">{t.docUploader.or}</p>
        </div>
        <label className="cursor-pointer">
          <input
            type="file"
            onChange={handleFileSelect}
            accept={accept}
            multiple={multiple}
            className="hidden"
          />
          <span className="inline-block px-6 py-3 bg-gradient-to-r from-green-400 to-green-600 text-white rounded-xl font-semibold hover:from-green-500 hover:to-green-700 transition-all shadow-md hover:shadow-lg">
            {t.docUploader.selectFiles}
          </span>
        </label>
        <p className="text-xs text-slate-500">{t.docUploader.supportsPdf}</p>
      </div>
    </div>
  );
}
