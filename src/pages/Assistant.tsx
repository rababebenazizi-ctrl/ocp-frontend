import { useEffect, useState, useMemo } from 'react';
import { Bot, MessageCircle, AlertCircle, Menu, X } from 'lucide-react';
import { supabase, ChatConversation, ChatMessage } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { useChat } from '../hooks/useChat';
import Header from '../components/Header/Header';
import ConversationList from '../components/Chat/ConversationList';
import ChatBubble from '../components/Chat/ChatBubble';
import ChatInput from '../components/Chat/ChatInput';
import Loader from '../components/Loader';

const MAX_QUESTIONS = 10;

export default function Assistant() {
  const [conversations, setConversations] = useState<ChatConversation[]>([]);
  const [currentConversation, setCurrentConversation] = useState<ChatConversation | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [showMobileConversations, setShowMobileConversations] = useState(false);
  const { user } = useAuth();
  const { sendMessage, loading, error } = useChat('assistant');

  const questionCount = useMemo(() => {
    return Array.isArray(messages)
      ? messages.filter(m => m?.role === 'user').length
      : 0;
  }, [messages]);

  const questionsRemaining = MAX_QUESTIONS - questionCount;
  const limitReached = questionCount >= MAX_QUESTIONS;

  useEffect(() => {
    if (user) {
      fetchConversations();
    }
  }, [user]);

  useEffect(() => {
    if (currentConversation) {
      fetchMessages(currentConversation.id);
    }
  }, [currentConversation]);

  const fetchConversations = async () => {
    const { data, error } = await supabase
      .from('chat_conversations')
      .select('*')
      .eq('service_type', 'assistant')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching conversations:', error);
      return;
    }

    if (Array.isArray(data)) {
      console.log('Loaded conversations:', data.length);
      setConversations(data);

      if (currentConversation) {
        const stillExists = data.find(c => c.id === currentConversation.id);
        if (!stillExists) {
          setCurrentConversation(null);
          setMessages([]);
        }
      } else if (data.length > 0) {
        setCurrentConversation(data[0]);
      }
    } else {
      console.warn("Invalid conversations returned:", data);
      setConversations([]);
    }
  };

  const fetchMessages = async (conversationId: string) => {
    setLoadingMessages(true);

    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching messages:', error);
    }

    if (data && Array.isArray(data)) {
      console.log("Loaded messages:", data.length);
      setMessages(data);
    } else {
      console.warn("Invalid messages returned:", data);
      setMessages([]); // 🔥 empêche React de planter
    }

    setLoadingMessages(false);
  };

  const handleNewConversation = async () => {
    if (!user) return;

    const newConversation: Partial<ChatConversation> = {
      user_id: user.id,
      title: 'Nouvelle conversation',
      service_type: 'assistant',
    };

    const { data, error } = await supabase
      .from('chat_conversations')
      .insert(newConversation)
      .select()
      .single();

    if (data && !error) {
      setConversations(prev => [data, ...prev]);
      setCurrentConversation(data);

      const welcomeMessage: Partial<ChatMessage> = {
        conversation_id: data.id,
        role: 'assistant',
        content:
          "Bonjour ! Je suis l'Assistant OCP. Je peux vous aider à trouver des informations dans vos documents importés. Que souhaitez-vous savoir ?",
      };

      const { data: messageData } = await supabase
        .from('chat_messages')
        .insert(welcomeMessage)
        .select()
        .single();

      setMessages(messageData ? [messageData] : []);
    }
  };

  const handleDeleteConversation = async (conversationId: string) => {
    await supabase.from('chat_conversations').delete().eq('id', conversationId);

    if (currentConversation?.id === conversationId) {
      setCurrentConversation(null);
      setMessages([]);
    }

    fetchConversations();
  };

  const handleSendMessage = async (content: string, attachmentFiles?: File[]) => {
    if (!user || limitReached) return;

    let conversation = currentConversation;

    if (!conversation) {
      const newConv: Partial<ChatConversation> = {
        user_id: user.id,
        title: content.substring(0, 50),
        service_type: 'assistant',
      };

      const { data } = await supabase.from('chat_conversations').insert(newConv).select().single();

      if (!data) return;
      conversation = data;
      setConversations(prev => [data, ...prev]);
      setCurrentConversation(data);
    }

    const attachments: Array<{ type: string; url: string; name: string }> = [];

    if (attachmentFiles?.length) {
      for (const file of attachmentFiles) {
        try {
          const fileExt = file.name.split('.').pop();
          const fileName = `${user.id}/${Date.now()}.${fileExt}`;

          const { data: uploadData, error: uploadError } = await supabase.storage
            .from('attachments')
            .upload(fileName, file);

          if (uploadError) throw uploadError;

          const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
          const proxyUrl = `${supabaseUrl}/functions/v1/image-proxy?path=${uploadData.path}`;

          attachments.push({
            type: file.type,
            url: proxyUrl,
            name: file.name,
          });
        } catch (err) {
          console.error("Attachment upload error:", err);
          alert("Erreur lors de l'upload du fichier.");
        }
      }
    }

    const { userMessage, assistantMessage } = await sendMessage(
      conversation.id,
      content,
      attachments
    );

    if (userMessage && assistantMessage) {
      setMessages(prev => [...prev, userMessage, assistantMessage]);
    }
  };

  return (
    <>
      <Header
        title="OCP Assistant – Assistant IA Documentaire"
        subtitle="Posez vos questions sur les documents importés et obtenez des réponses précises et contextualisées."
      />

      <div className="flex h-[calc(100vh-80px)] lg:h-[calc(100vh-120px)]">
        <ConversationList
          conversations={conversations}
          currentConversationId={currentConversation?.id || null}
          onSelectConversation={setCurrentConversation}
          onNewConversation={handleNewConversation}
          onDeleteConversation={handleDeleteConversation}
          serviceTitle="OCP Assistant"
          serviceDescription="Interrogez vos documents et obtenez des réponses précises par IA."
        />

        <div className="flex-1 flex flex-col bg-white">
          {currentConversation ? (
            <>
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {loadingMessages ? (
                  <div className="flex items-center justify-center h-full">
                    <Loader size="lg" text="Loading messages..." />
                  </div>
                ) : (messages ?? []).length === 0 ? (
                  <div className="text-gray-600">Aucun message pour l’instant.</div>
                ) : (
                  (messages ?? []).map((message) => (
                    <ChatBubble
                      key={message.id}
                      role={message.role}
                      content={message.content}
                      timestamp={message.created_at}
                      attachments={message.attachments}
                    />
                  ))
                )}

                {loading && (
                  <div className="flex items-center gap-3">
                    <Loader size="sm" />
                    <p>Traitement en cours...</p>
                  </div>
                )}

                {error && (
                  <div className="bg-red-100 border border-red-300 text-red-700 p-3 rounded-lg">
                    {error}
                  </div>
                )}
              </div>

              <ChatInput
                onSend={handleSendMessage}
                disabled={loading || limitReached}
                allowAttachments={true}
              />
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-600">
              Aucune conversation sélectionnée
            </div>
          )}
        </div>
      </div>
    </>
  );
}
