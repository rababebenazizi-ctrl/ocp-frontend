import { FileText, X } from 'lucide-react';

interface UploadedFileItemProps {
  filename: string;
  size: number;
  onRemove?: () => void;
}

export default function UploadedFileItem({ filename, size, onRemove }: UploadedFileItemProps) {
  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
          <FileText className="w-5 h-5 text-green-600" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800 truncate max-w-md">{filename}</p>
          <p className="text-xs text-slate-500">{formatSize(size)}</p>
        </div>
      </div>
      {onRemove && (
        <button
          onClick={onRemove}
          className="p-1 hover:bg-red-100 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-red-600" />
        </button>
      )}
    </div>
  );
}
