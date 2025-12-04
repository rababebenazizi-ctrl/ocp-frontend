import { useState } from 'react';
import { supabase, ChatMessage } from '../lib/supabase';
import { useAuth } from './useAuth';
import { askAssistantIA, generateSolution } from '../lib/n8nApi';

export const useChat = (serviceType: 'assistant' | 'smart_solution') => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const sendMessage = async (
    conversationId: string,
    content: string,
    attachments: Array<{ type: string; url: string; name: string }> = []
  ): Promise<{ userMessage: ChatMessage | null; assistantMessage: ChatMessage | null }> => {
    if (!user) {
      setError('User not authenticated');
      return { userMessage: null, assistantMessage: null };
    }

    setLoading(true);
    setError(null);

    try {
      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        conversation_id: conversationId,
        user_id: user.id,
        role: 'user',
        content,
        attachments,
        created_at: new Date().toISOString(),
      };

      const { error: insertError } = await supabase
        .from('chat_messages')
        .insert(userMessage);

      if (insertError) throw insertError;

      const startTime = performance.now();

      let aiResponse: string;

      if (serviceType === 'assistant') {
        const result = await askAssistantIA(content, attachments);
        if (result.error) {
          throw new Error(result.error);
        }
        aiResponse = result.response || result.message || 'No response received';
      } else {
        const result = await generateSolution(content, attachments);
        if (result.error) {
          throw new Error(result.error);
        }
        aiResponse = result.solution || result.result || 'No response received';
      }

      const endTime = performance.now();
      const responseTimeMs = Math.round(endTime - startTime);

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        conversation_id: conversationId,
        user_id: user.id,
        role: 'assistant',
        content: aiResponse,
        attachments: [],
        created_at: new Date().toISOString(),
        response_time_ms: responseTimeMs,
      };

      const { error: assistantInsertError } = await supabase
        .from('chat_messages')
        .insert(assistantMessage);

      if (assistantInsertError) throw assistantInsertError;

      setLoading(false);
      return { userMessage, assistantMessage };
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setLoading(false);
      return { userMessage: null, assistantMessage: null };
    }
  };

  return { sendMessage, loading, error };
};
