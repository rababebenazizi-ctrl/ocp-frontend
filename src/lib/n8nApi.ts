const WEBHOOKS = {
  SOLUTIONS: 'https://n8n-production-56fbf.up.railway.app/webhook/save-solution',
  ASSISTANT: 'https://n8n-production-56fbf.up.railway.app/webhook/ab8dd537-7c64-47d7-adf0-42152d1f8f68',
  DOCUMENTS: 'https://n8n-production-56fbf.up.railway.app/webhook/Google_Drive',
};

export interface AssistantResponse {
  response?: string;
  message?: string;
  error?: string;
}

export interface SolutionResponse {
  solution?: string;
  result?: string;
  error?: string;
}

export interface DocumentUploadResponse {
  success?: boolean;
  message?: string;
  files?: string[];
  error?: string;
}

export async function uploadDocuments(files: File[]): Promise<DocumentUploadResponse> {
  try {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });

    const response = await fetch(WEBHOOKS.DOCUMENTS, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error uploading documents:', error);
    return {
      error: error instanceof Error ? error.message : 'Failed to upload documents',
    };
  }
}

async function downloadImageAsBlob(url: string): Promise<Blob | null> {
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    return await response.blob();
  } catch (error) {
    console.error('Error downloading image:', error);
    return null;
  }
}

export async function askAssistantIA(
  query: string,
  attachments: Array<{ type: string; url: string; name: string }> = []
): Promise<AssistantResponse> {
  try {
    const imageAttachments = attachments.filter(att => att.type.startsWith('image/'));

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 180000);

    try {
      let response: Response;

      if (imageAttachments.length > 0) {
        const photoBlob = await downloadImageAsBlob(imageAttachments[0].url);

        const formData = new FormData();
        formData.append('text', query);
        formData.append('hasText', query.length > 0 ? 'true' : 'false');

        if (photoBlob) {
          formData.append('photo', photoBlob, imageAttachments[0].name);
          formData.append('hasPhoto', 'true');
        } else {
          formData.append('hasPhoto', 'false');
        }

        console.log('🔍 Sending to n8n (with image):', { text: query, hasPhoto: !!photoBlob });

        response = await fetch(WEBHOOKS.ASSISTANT, {
          method: 'POST',
          body: formData,
          signal: controller.signal,
        });
      } else {
        const payload = {
          text: query,
          hasText: query.length > 0,
          hasPhoto: false
        };

        console.log('🔍 Sending to n8n (text only):', payload);

        response = await fetch(WEBHOOKS.ASSISTANT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
      }

      clearTimeout(timeoutId);

      console.log('📥 Response status:', response.status);
      console.log('📥 Response headers:', response.headers.get('content-type'));

      if (!response.ok) {
        throw new Error(`Assistant request failed: ${response.statusText}`);
      }

      const responseText = await response.text();
      console.log('📝 Raw response:', responseText);

      if (!responseText || responseText.trim() === '') {
        throw new Error('Received empty response from n8n');
      }

      const contentType = response.headers.get('content-type');

      if (contentType && contentType.includes('application/json')) {
        try {
          const data = JSON.parse(responseText);
          return data;
        } catch (jsonError) {
          console.error('❌ JSON parse error:', jsonError);
          const cleanedText = responseText.replace(/\\n/g, '\n').replace(/^"|"$/g, '');
          return { response: cleanedText };
        }
      } else {
        const cleanedText = responseText.replace(/\\n/g, '\n').replace(/^"|"$/g, '');
        return { response: cleanedText };
      }
    } catch (fetchError) {
      clearTimeout(timeoutId);
      if (fetchError instanceof Error && fetchError.name === 'AbortError') {
        throw new Error('Request timeout: n8n took too long to respond (3min)');
      }
      throw fetchError;
    }
  } catch (error) {
    console.error('❌ Error asking assistant:', error);
    return {
      error: error instanceof Error ? error.message : 'Failed to get response from assistant',
    };
  }
}

export async function generateSolution(
  input: string,
  attachments: Array<{ type: string; url: string; name: string }> = []
): Promise<SolutionResponse> {
  try {
    const imageAttachments = attachments.filter(att => att.type.startsWith('image/'));

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 180000);

    try {
      let response: Response;

      if (imageAttachments.length > 0) {
        const photoBlob = await downloadImageAsBlob(imageAttachments[0].url);

        const formData = new FormData();
        formData.append('text', input);
        formData.append('hasText', input.length > 0 ? 'true' : 'false');

        if (photoBlob) {
          formData.append('photo', photoBlob, imageAttachments[0].name);
          formData.append('hasPhoto', 'true');
        } else {
          formData.append('hasPhoto', 'false');
        }

        console.log('🔍 Sending to n8n (solutions with image):', { text: input, hasPhoto: !!photoBlob });

        response = await fetch(WEBHOOKS.SOLUTIONS, {
          method: 'POST',
          body: formData,
          signal: controller.signal,
        });
      } else {
        const payload = {
          text: input,
          hasText: input.length > 0,
          hasPhoto: false
        };

        console.log('🔍 Sending to n8n (solutions text only):', payload);

        response = await fetch(WEBHOOKS.SOLUTIONS, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
      }

      clearTimeout(timeoutId);

      console.log('📥 Response status:', response.status);

      if (!response.ok) {
        throw new Error(`Solution generation failed: ${response.statusText}`);
      }

      const responseText = await response.text();
      console.log('📝 Raw response from n8n:', responseText);

      // Si la réponse est vide, erreur
      if (!responseText || responseText.trim() === '') {
        throw new Error('Received empty response from n8n');
      }

      // Essayer de parser en JSON
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        try {
          const data = JSON.parse(responseText);
          // Extraire le message du JSON
          const message = data.solution || data.result || data.message || data.text || responseText;
          return { solution: message };
        } catch (jsonError) {
          console.log('JSON parse failed, using raw text');
          return { solution: responseText.trim() };
        }
      } else {
        // Si ce n'est pas du JSON, utiliser le texte brut
        return { solution: responseText.trim() };
      }
    } catch (fetchError) {
      clearTimeout(timeoutId);
      if (fetchError instanceof Error && fetchError.name === 'AbortError') {
        throw new Error('Request timeout: n8n took too long to respond (3min)');
      }
      throw fetchError;
    }
  } catch (error) {
    console.error('❌ Error generating solution:', error);
    return {
      error: error instanceof Error ? error.message : 'Failed to generate solution',
    };
  }
}
