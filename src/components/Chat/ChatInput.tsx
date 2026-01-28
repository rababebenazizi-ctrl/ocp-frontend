import { useState, useRef } from 'react';
import { Send, Image } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string, attachments?: File[]) => void;
  disabled?: boolean;
  allowAttachments?: boolean;
  placeholder?: string;
  sendButtonText?: string;
  attachImageText?: string;
}

export default function ChatInput({
  onSend,
  disabled,
  allowAttachments = true,
  placeholder = 'Posez votre question ici…',
  sendButtonText = 'Envoyer',
  attachImageText = 'Joindre une image'
}: ChatInputProps) {
  const [message, setMessage] = useState('');
  const [attachments, setAttachments] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (message.trim() || attachments.length > 0) {
      console.log('🚀 ChatInput sending:', { message, attachments: attachments.length, files: attachments });
      onSend(message, attachments);
      setMessage('');
      setAttachments([]);
    } else {
      console.log('⚠️ Nothing to send');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    console.log('📎 Files selected:', files.length, files);
    setAttachments(prev => [...prev, ...files]);
  };

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="border-t border-[#E5E7EB] dark:border-[#1D3A2F] p-4 bg-white dark:bg-[#0D1F1A]">
      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {attachments.map((file, index) => (
            <div key={index} className="flex items-center gap-2 px-3 py-1 bg-[#E8F8F5] dark:bg-[#152821] border border-[#009639] dark:border-[#40B76A] rounded-lg text-sm">
              <Image className="w-4 h-4 text-[#009639] dark:text-[#40B76A]" />
              <span className="text-[#1A1F2C] dark:text-white">{file.name}</span>
              <button
                onClick={() => removeAttachment(index)}
                className="text-[#6B7280] dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        {allowAttachments && (
          <>
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileSelect}
              accept="image/*"
              multiple
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled}
              className="p-3 hover:bg-[#F9FAFB] dark:hover:bg-[#152821] rounded-lg transition-colors disabled:opacity-50"
              title={attachImageText}
            >
              <Image className="w-5 h-5 text-[#6B7280] dark:text-slate-400" />
            </button>
          </>
        )}

        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={disabled}
          placeholder={placeholder}
          className="flex-1 px-4 py-3 border border-[#E5E7EB] dark:border-[#1D3A2F] bg-white dark:bg-[#0D1F1A] text-[#1A1F2C] dark:text-white placeholder-[#6B7280] dark:placeholder-slate-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#009639] dark:focus:ring-[#40B76A] disabled:opacity-50 disabled:cursor-not-allowed"
        />

        <button
          onClick={handleSend}
          disabled={disabled || (!message.trim() && attachments.length === 0)}
          className="px-6 py-3 bg-[#009639] dark:bg-[#40B76A] text-white rounded-lg font-semibold hover:bg-[#007A2E] dark:hover:bg-[#009639] transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Send className="w-5 h-5" />
          {sendButtonText}
        </button>
      </div>
    </div>
  );
}
