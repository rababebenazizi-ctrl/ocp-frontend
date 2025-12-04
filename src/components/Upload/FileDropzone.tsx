import { useCallback, useState } from 'react';
import { Upload, File } from 'lucide-react';

interface FileDropzoneProps {
  onFilesSelected: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
}

export default function FileDropzone({ onFilesSelected, accept = '*', multiple = true }: FileDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);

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
          ? 'border-blue-600 bg-blue-50'
          : 'border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        {isDragging ? (
          <File className="w-16 h-16 text-blue-600" />
        ) : (
          <Upload className="w-16 h-16 text-slate-400" />
        )}
        <div>
          <p className="text-lg font-semibold text-slate-800 mb-1">
            {isDragging ? 'Drop files here' : 'Drag & drop files here'}
          </p>
          <p className="text-sm text-slate-600">or</p>
        </div>
        <label className="cursor-pointer">
          <input
            type="file"
            onChange={handleFileSelect}
            accept={accept}
            multiple={multiple}
            className="hidden"
          />
          <span className="inline-block px-6 py-3 bg-gradient-to-r from-blue-400 to-blue-600 text-white rounded-xl font-semibold hover:from-blue-500 hover:to-blue-700 transition-all shadow-md hover:shadow-lg">
            Select Files
          </span>
        </label>
        <p className="text-xs text-slate-500">Supports PDF files</p>
      </div>
    </div>
  );
}
