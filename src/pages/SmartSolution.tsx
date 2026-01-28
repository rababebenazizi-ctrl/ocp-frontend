import { useEffect, useState } from 'react';
import { Bot, Menu, X } from 'lucide-react';
import { supabase, ChatConversation, ChatMessage } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { useChat } from '../hooks/useChat';
import { useLanguage } from '../hooks/useLanguage';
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
  const { t } = useLanguage();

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
    try {
      const { data, error } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error fetching messages:', error);
        setLoadingMessages(false);
        return;
      }

      if (data && Array.isArray(data)) {
        console.log('Loaded messages:', data.length);
        const normalizedMessages = data.map(msg => ({
          ...msg,
          content: msg.content || '',
          attachments: Array.isArray(msg.attachments) ? msg.attachments : []
        }));
        setMessages(normalizedMessages);
      } else {
        setMessages([]);
      }
    } catch (err) {
      console.error('Error in fetchMessages:', err);
      setMessages([]);
    }
    setLoadingMessages(false);
  };

  const handleNewConversation = async () => {
    if (!user) return;

    const newConversation: Partial<ChatConversation> = {
      user_id: user.id,
      title: t.smartSolution.newSolution,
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

    const tempUserMessage: ChatMessage = {
      id: 'temp-' + Date.now(),
      conversation_id: conversation.id,
      user_id: user.id,
      role: 'user',
      content,
      attachments: [],
      created_at: new Date().toISOString(),
    };

    setMessages(prev => [...prev, tempUserMessage]);

    const { userMessage, assistantMessage } = await sendMessage(
      conversation.id,
      content,
      []
    );

    setMessages(prev => {
      const withoutTemp = prev.filter(m => m.id !== tempUserMessage.id);
      if (userMessage && assistantMessage) {
        return [...withoutTemp, userMessage, assistantMessage];
      }
      return withoutTemp;
    });
  };

  return (
    <>
      <Header title={t.smartSolution.title} subtitle={t.smartSolution.subtitle} />

      <div className="flex h-[calc(100vh-80px)] lg:h-[calc(100vh-120px)]">
        {/* Mobile Overlay for Conversations */}
        {showMobileConversations && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileConversations(false)} />
            <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw]">
              <div className="h-full bg-white shadow-xl flex flex-col">
                <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB]">
                  <h2 className="text-lg font-bold text-[#1A1F2C]">{t.smartSolution.conversations}</h2>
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
                    serviceTitle={t.smartSolution.panelTitle}
                    serviceDescription={t.smartSolution.panelSubtitle}
                    defaultTitle={t.smartSolution.newSolution}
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
          serviceTitle={t.smartSolution.panelTitle}
          serviceDescription={t.smartSolution.panelSubtitle}
          defaultTitle={t.smartSolution.newSolution}
        />

        <div className="flex-1 flex flex-col bg-white dark:bg-[#0D1F1A] w-full">
          {currentConversation ? (
            <>
              {/* Mobile Menu Button */}
              <button
                onClick={() => setShowMobileConversations(true)}
                className="lg:hidden fixed bottom-20 left-4 z-40 p-3 bg-[#009639] text-white rounded-full shadow-lg hover:bg-[#007A2E] transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {loadingMessages ? (
                  <div className="flex items-center justify-center h-full">
                    <Loader size="lg" text={t.smartSolution.loadingMessages} />
                  </div>
                ) : messages.length === 0 ? (
                  <div className="flex flex-col items-start pt-8 px-6 space-y-4">
                    <div className="flex gap-3 items-start">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#F3F4F6] to-[#E5E7EB] flex items-center justify-center flex-shrink-0 shadow-md">
                        <Bot className="w-5 h-5 text-[#6B7280]" />
                      </div>
                      <div className="bg-white border border-[#E5E7EB] rounded-2xl px-4 py-3 shadow-lg hover:shadow-xl transition-shadow duration-300 max-w-2xl">
                        <p className="text-sm text-[#1A1F2C] leading-relaxed mb-3">
                          {t.smartSolution.welcomeMessage}
                        </p>
                        <div className="relative bg-gradient-to-br from-[#F9FAFB] to-white rounded-lg p-3 border border-[#E5E7EB] shadow-sm">
                          <p className="text-xs font-semibold text-[#1A1F2C] mb-2">{t.smartSolution.examples}</p>
                          <ul className="text-xs text-[#6B7280] space-y-1">
                            <li>{t.smartSolution.example1}</li>
                            <li>{t.smartSolution.example2}</li>
                            <li>{t.smartSolution.example3}</li>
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
                      attachments={Array.isArray(message.attachments) ? message.attachments : []}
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
                placeholder={t.assistant.inputPlaceholder}
                sendButtonText={t.assistant.sendButton}
              />
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <p className="text-[#6B7280] dark:text-slate-400 text-lg mb-4">{t.smartSolution.noConversationSelected}</p>
                <button
                  onClick={handleNewConversation}
                  className="px-6 py-3 bg-[#009639] text-white rounded-lg font-semibold hover:bg-[#007A2E] transition-all shadow-sm"
                >
                  {t.smartSolution.startNewSolution}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
