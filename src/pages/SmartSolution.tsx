import { useEffect, useState } from 'react';
import { Bot, Menu, X } from 'lucide-react';
import { supabase, ChatConversation, ChatMessage } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { useChat } from '../hooks/useChat';
import Header from '../components/Header/Header';
import ConversationList from '../components/Chat/ConversationList';
import ChatBubble from '../components/Chat/ChatBubble';
import ChatInput from '../components/Chat/ChatInput';
import Loader from '../components/Loader';

export default function SmartSolution() {
  const [conversations, setConversations] = useState<ChatConversation[]>([]);
  const [currentConversation, setCurrentConversation] = useState<ChatConversation | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [showMobileConversations, setShowMobileConversations] = useState(false);
  const { user } = useAuth();
  const { sendMessage, loading, error } = useChat('smart_solution');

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
      .eq('service_type', 'smart_solution')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching conversations:', error);
      return;
    }

    if (data) {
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

    if (data) {
      console.log('Loaded messages:', data.length);
      setMessages(data);
    }
    setLoadingMessages(false);
  };

  const handleNewConversation = async () => {
    if (!user) return;

    const newConversation: Partial<ChatConversation> = {
      user_id: user.id,
      title: 'Nouvelle solution',
      service_type: 'smart_solution',
    };

    const { data, error } = await supabase
      .from('chat_conversations')
      .insert(newConversation)
      .select()
      .single();

    if (data && !error) {
      setConversations(prev => [data, ...prev]);
      setCurrentConversation(data);
      setMessages([]);
    }
  };

  const handleDeleteConversation = async (conversationId: string) => {
    const { error: conversationError } = await supabase
      .from('chat_conversations')
      .delete()
      .eq('id', conversationId);

    if (conversationError) {
      console.error('Error deleting conversation:', conversationError);
      return;
    }

    if (currentConversation?.id === conversationId) {
      setCurrentConversation(null);
      setMessages([]);
    }

    await fetchConversations();
  };

  const handleSendMessage = async (content: string) => {
    if (!user) return;

    let conversation = currentConversation;

    if (!conversation) {
      const newConversation: Partial<ChatConversation> = {
        user_id: user.id,
        title: content.substring(0, 50) + (content.length > 50 ? '...' : ''),
        service_type: 'smart_solution',
      };

      const { data, error } = await supabase
        .from('chat_conversations')
        .insert(newConversation)
        .select()
        .single();

      if (data && !error) {
        conversation = data;
        setConversations(prev => [data, ...prev]);
        setCurrentConversation(data);
      } else {
        return;
      }
    }

    const { userMessage, assistantMessage } = await sendMessage(
      conversation.id,
      content,
      []
    );

    if (userMessage && assistantMessage) {
      setMessages(prev => [...prev, userMessage, assistantMessage]);
    }
  };

  return (
    <>
      <Header title="Générateur de Solutions" subtitle="Générez des solutions intelligentes adaptées à vos besoins industriels" />

      <div className="flex h-[calc(100vh-80px)] lg:h-[calc(100vh-120px)]">
        {/* Mobile Overlay for Conversations */}
        {showMobileConversations && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileConversations(false)} />
            <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw]">
              <div className="h-full bg-white shadow-xl flex flex-col">
                <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB]">
                  <h2 className="text-lg font-bold text-[#1A1F2C]">Conversations</h2>
                  <button
                    onClick={() => setShowMobileConversations(false)}
                    className="p-2 hover:bg-[#F3F4F6] rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-[#6B7280]" />
                  </button>
                </div>
                <div className="flex-1 overflow-hidden">
                  <ConversationList
                    conversations={conversations}
                    currentConversationId={currentConversation?.id || null}
                    onSelectConversation={(conv) => {
                      setCurrentConversation(conv);
                      setShowMobileConversations(false);
                    }}
                    onNewConversation={() => {
                      handleNewConversation();
                      setShowMobileConversations(false);
                    }}
                    onDeleteConversation={handleDeleteConversation}
                    serviceTitle="OCP Smart Solution"
                    serviceDescription="Générez des solutions industrielles sur-mesure avec l'IA."
                    isMobileDrawer={true}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <ConversationList
          conversations={conversations}
          currentConversationId={currentConversation?.id || null}
          onSelectConversation={setCurrentConversation}
          onNewConversation={handleNewConversation}
          onDeleteConversation={handleDeleteConversation}
          serviceTitle="OCP Smart Solution"
          serviceDescription="Générez des solutions industrielles sur-mesure avec l'IA."
        />

        <div className="flex-1 flex flex-col bg-white w-full">
          {currentConversation ? (
            <>
              {/* Mobile Menu Button */}
              <button
                onClick={() => setShowMobileConversations(true)}
                className="lg:hidden fixed bottom-20 left-4 z-40 p-3 bg-[#36C98E] text-white rounded-full shadow-lg hover:bg-[#2FA876] transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {loadingMessages ? (
                  <div className="flex items-center justify-center h-full">
                    <Loader size="lg" text="Loading messages..." />
                  </div>
                ) : messages.length === 0 ? (
                  <div className="flex flex-col items-start pt-8 px-6 space-y-4">
                    <div className="flex gap-3 items-start">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#F3F4F6] to-[#E5E7EB] flex items-center justify-center flex-shrink-0 shadow-md">
                        <Bot className="w-5 h-5 text-[#6B7280]" />
                      </div>
                      <div className="bg-white border border-[#E5E7EB] rounded-2xl px-4 py-3 shadow-lg hover:shadow-xl transition-shadow duration-300 max-w-2xl">
                        <p className="text-sm text-[#1A1F2C] leading-relaxed mb-3">
                          Bonjour ! Décrivez vos besoins opérationnels et obtenez des solutions intelligentes.
                        </p>
                        <div className="relative bg-gradient-to-br from-[#F9FAFB] to-white rounded-lg p-3 border border-[#E5E7EB] shadow-sm">
                          <p className="text-xs font-semibold text-[#1A1F2C] mb-2">Exemples :</p>
                          <ul className="text-xs text-[#6B7280] space-y-1">
                            <li>• Optimiser le planning de maintenance</li>
                            <li>• Améliorer le contrôle qualité</li>
                            <li>• Réduire les coûts opérationnels</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  messages.map((message) => (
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
                    <div className="w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center shadow-sm">
                      <Loader size="sm" />
                    </div>
                    <div className="px-4 py-3 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm">
                      <p className="text-sm text-[#6B7280]">Génération de la solution...</p>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                    {error}
                  </div>
                )}
              </div>

              <ChatInput
                onSend={(content) => handleSendMessage(content)}
                disabled={loading}
                allowAttachments={false}
              />
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <p className="text-[#6B7280] text-lg mb-4">Aucune conversation sélectionnée</p>
                <button
                  onClick={handleNewConversation}
                  className="px-6 py-3 bg-[#36C98E] text-white rounded-lg font-semibold hover:bg-[#2FA876] transition-all shadow-sm"
                >
                  Démarrer une nouvelle solution
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
