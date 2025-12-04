import { useState } from 'react';
import { uploadDocuments } from '../lib/n8nApi';
import { supabase } from '../lib/supabase';

export const useUploader = () => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [responseMessage, setResponseMessage] = useState<string | null>(null);

  const uploadFiles = async (files: File[]) => {
    setUploading(true);
    setError(null);
    setProgress(0);
    setResponseMessage(null);

    try {
      setProgress(50);

      const result = await uploadDocuments(files);

      if (result.error) {
        throw new Error(result.error);
      }

      setProgress(75);

      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        for (const file of files) {
          await supabase.from('documents').insert({
            user_id: user.id,
            filename: file.name,
            file_path: `n8n/${file.name}`,
            file_size: file.size,
            mime_type: file.type,
            status: 'processed'
          });
        }

        const { data: currentCount } = await supabase
          .from('platform_analytics')
          .select('metric_value')
          .eq('metric_name', 'documents_processed')
          .single();

        await supabase
          .from('platform_analytics')
          .upsert({
            metric_name: 'documents_processed',
            metric_value: (currentCount?.metric_value || 0) + files.length,
            updated_at: new Date().toISOString()
          });
      }

      setProgress(100);
      setResponseMessage(result.message || 'Documents uploaded successfully');
      setUploading(false);
      return { success: true, uploaded: result.files || files.map(f => f.name) };
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
      setUploading(false);
      return { success: false, uploaded: [] };
    }
  };

  return { uploadFiles, uploading, error, progress, responseMessage };
};
