import { useEffect, useState, useMemo } from 'react';
import { Bot, MessageCircle, AlertCircle, Menu, X } from 'lucide-react';
import { supabase, ChatConversation, ChatMessage } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { useChat } from '../hooks/useChat';
import { useLanguage } from '../hooks/useLanguage';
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
  const { t } = useLanguage();

  const questionCount = useMemo(() => {
    return messages.filter(m => m.role === 'user').length;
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
      title: t.assistant.newConversation,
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
        content: t.assistant.welcomeMessage,
      };

      const { data: messageData } = await supabase
        .from('chat_messages')
        .insert(welcomeMessage)
        .select()
        .single();

      if (messageData) {
        setMessages([messageData]);
      } else {
        setMessages([]);
      }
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

  const handleSendMessage = async (content: string, attachmentFiles?: File[]) => {
    if (!user) return;

    if (limitReached) {
      return;
    }

    let conversation = currentConversation;

    if (!conversation) {
      const newConversation: Partial<ChatConversation> = {
        user_id: user.id,
        title: content.substring(0, 50) + (content.length > 50 ? '...' : ''),
        service_type: 'assistant',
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

    const tempAttachments: Array<{ type: string; url: string; name: string }> = [];

    if (attachmentFiles && attachmentFiles.length > 0) {
      console.log('📎 Creating temporary blob URLs for immediate display:', attachmentFiles.length);

      for (const file of attachmentFiles) {
        const blobUrl = URL.createObjectURL(file);
        tempAttachments.push({
          type: file.type,
          url: blobUrl,
          name: file.name,
        });
      }
    }

    const tempUserMessage: ChatMessage = {
      id: 'temp-' + Date.now(),
      conversation_id: conversation.id,
      user_id: user.id,
      role: 'user',
      content,
      attachments: tempAttachments,
      created_at: new Date().toISOString(),
    };

    setMessages(prev => [...prev, tempUserMessage]);

    const attachments: Array<{ type: string; url: string; name: string }> = [];

    if (attachmentFiles && attachmentFiles.length > 0) {
      console.log('📎 Processing attachments with Supabase Storage:', attachmentFiles.length);

      for (const file of attachmentFiles) {
        console.log('📁 File:', file.name, file.type, 'Size:', file.size);

        try {
          console.log('📤 Uploading to Supabase Storage...');

          const fileExt = file.name.split('.').pop();
          const fileName = `${user.id}/${Date.now()}.${fileExt}`;

          const { data: uploadData, error: uploadError } = await supabase.storage
            .from('attachments')
            .upload(fileName, file, {
              cacheControl: '3600',
              upsert: false
            });

          if (uploadError) {
            throw new Error(`Upload failed: ${uploadError.message}`);
          }

          const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
          const proxyUrl = `${supabaseUrl}/functions/v1/image-proxy?path=${uploadData.path}`;

          console.log('✅ Uploaded successfully! Proxy URL:', proxyUrl);

          attachments.push({
            type: file.type,
            url: proxyUrl,
            name: file.name,
          });
        } catch (err) {
          console.error('❌ Upload error:', err);
          alert(`Erreur d'upload: ${err instanceof Error ? err.message : 'Unknown error'}`);
        }
      }

      console.log('📦 Final attachments array:', attachments);
    } else {
      console.log('⚠️ No attachment files provided');
    }

    const { userMessage, assistantMessage } = await sendMessage(
      conversation.id,
      content,
      attachments
    );

    tempAttachments.forEach(att => {
      if (att.url.startsWith('blob:')) {
        URL.revokeObjectURL(att.url);
      }
    });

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
      <Header title={t.assistant.title} subtitle={t.assistant.subtitle} />

      <div className="flex h-[calc(100vh-80px)] lg:h-[calc(100vh-120px)]">
        {/* Mobile Overlay for Conversations */}
        {showMobileConversations && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileConversations(false)} />
            <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw]">
              <div className="h-full bg-white dark:bg-[#0D1F1A] shadow-xl flex flex-col">
                <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB] dark:border-[#1D3A2F]">
                  <h2 className="text-lg font-bold text-[#1A1F2C] dark:text-white">Conversations</h2>
                  <button
                    onClick={() => setShowMobileConversations(false)}
                    className="p-2 hover:bg-[#F3F4F6] dark:hover:bg-[#152821] rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-[#6B7280] dark:text-slate-400" />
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
                    serviceTitle={t.assistant.serviceTitle}
                    serviceDescription={t.assistant.serviceDescription}
                    newChatLabel={t.assistant.newChat}
                    noConversationLabel={t.assistant.noConversation}
                    deleteTitle={t.assistant.deleteConversation}
                    deleteMessage={t.assistant.deleteConfirmMessage}
                    deleteButtonLabel={t.assistant.deleteButton}
                    cancelButtonLabel={t.assistant.cancelButton}
                    defaultTitle={t.assistant.newConversation}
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
          serviceTitle={t.assistant.serviceTitle}
          serviceDescription={t.assistant.serviceDescription}
          newChatLabel={t.assistant.newChat}
          noConversationLabel={t.assistant.noConversation}
          deleteTitle={t.assistant.deleteConversation}
          deleteMessage={t.assistant.deleteConfirmMessage}
          deleteButtonLabel={t.assistant.deleteButton}
          cancelButtonLabel={t.assistant.cancelButton}
          defaultTitle={t.assistant.newConversation}
        />

        <div className="flex-1 flex flex-col bg-white dark:bg-[#0D1F1A] w-full">
          {currentConversation ? (
            <>
              {/* Mobile Menu Button */}
              <button
                onClick={() => setShowMobileConversations(true)}
                className="lg:hidden fixed bottom-20 left-4 z-40 p-3 bg-[#009639] dark:bg-[#40B76A] text-white rounded-full shadow-lg hover:bg-[#007A2E] dark:hover:bg-[#009639] transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>

              {/* Question Counter */}
              <div className="border-b border-[#E5E7EB] dark:border-[#1D3A2F] px-6 py-3 bg-gradient-to-r from-[#F9FAFB] to-white dark:from-[#0D1F1A] dark:to-[#0A1612]">
                <div className="flex items-center justify-between max-w-4xl mx-auto">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 text-[#009639] dark:text-[#40B76A]" />
                      <span className="text-sm font-semibold text-[#1A1F2C] dark:text-white">
                        {t.assistant.questions} : {questionCount}/{MAX_QUESTIONS}
                      </span>
                    </div>
                    <div className="h-2 w-32 bg-[#E5E7EB] dark:bg-[#0D1F1A] rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          questionCount >= MAX_QUESTIONS
                            ? 'bg-red-500'
                            : questionCount >= 7
                            ? 'bg-orange-500'
                            : 'bg-[#009639]'
                        }`}
                        style={{ width: `${(questionCount / MAX_QUESTIONS) * 100}%` }}
                      />
                    </div>
                  </div>
                  {questionsRemaining > 0 && questionsRemaining <= 3 && (
                    <span className="text-xs text-orange-600 dark:text-orange-400 font-medium">
                      {questionsRemaining} {questionsRemaining > 1 ? t.assistant.questionsRemaining : t.assistant.questionRemaining}
                    </span>
                  )}
                  {limitReached && (
                    <span className="text-xs text-red-600 dark:text-red-400 font-bold">
                      {t.assistant.limitReached}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {loadingMessages ? (
                  <div className="flex items-center justify-center h-full">
                    <Loader size="lg" text={t.assistant.loadingMessages} />
                  </div>
                ) : messages.length === 0 ? (
                  <div className="flex items-start pt-8 px-6">
                    <div className="flex gap-3 items-start">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#F3F4F6] to-[#E5E7EB] flex items-center justify-center flex-shrink-0 shadow-md">
                        <Bot className="w-5 h-5 text-[#6B7280]" />
                      </div>
                      <div className="relative bg-white dark:bg-[#152821] border border-[#E5E7EB] dark:border-[#234D3E] rounded-2xl px-4 py-3 shadow-lg hover:shadow-xl transition-shadow duration-300 max-w-2xl">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#009639] to-[#009639] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                        <p className="relative text-sm text-[#1A1F2C] dark:text-white leading-relaxed">
                          {t.assistant.welcomeMessage}
                        </p>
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
                    <div className="w-9 h-9 rounded-full bg-[#F3F4F6] dark:bg-[#0D1F1A] flex items-center justify-center shadow-sm">
                      <Loader size="sm" />
                    </div>
                    <div className="px-4 py-3 rounded-2xl bg-white dark:bg-[#152821] border border-[#E5E7EB] dark:border-[#234D3E] shadow-sm">
                      <p className="text-sm text-[#6B7280] dark:text-slate-300">{t.assistant.processing}</p>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-xl text-sm">
                    {error}
                  </div>
                )}

                {limitReached && (
                  <div className="bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200 rounded-2xl p-6 shadow-lg">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                        <AlertCircle className="w-6 h-6 text-orange-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-[#1A1F2C] mb-2">
                          {t.assistant.limitTitle}
                        </h3>
                        <p className="text-sm text-[#6B7280] mb-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: t.assistant.limitMessage }} />

                        <div className="bg-white rounded-lg p-4 mb-4 border border-orange-100">
                          <p className="text-xs font-semibold text-[#1A1F2C] mb-2">
                            {t.assistant.whyLimit}
                          </p>
                          <ul className="text-xs text-[#6B7280] space-y-1.5">
                            <li className="flex items-start gap-2">
                              <span className="text-[#009639] mt-0.5">•</span>
                              <span dangerouslySetInnerHTML={{ __html: t.assistant.limitReason1 }} />
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-[#009639] mt-0.5">•</span>
                              <span dangerouslySetInnerHTML={{ __html: t.assistant.limitReason2 }} />
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-[#009639] mt-0.5">•</span>
                              <span dangerouslySetInnerHTML={{ __html: t.assistant.limitReason3 }} />
                            </li>
                          </ul>
                        </div>

                        <button
                          onClick={handleNewConversation}
                          className="w-full px-4 py-3 bg-gradient-to-r from-[#009639] to-[#007A2E] text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                        >
                          <MessageCircle className="w-4 h-4" />
                          {t.assistant.startNewConversation}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <ChatInput
                onSend={handleSendMessage}
                disabled={loading || limitReached}
                allowAttachments={true}
                placeholder={t.assistant.inputPlaceholder}
                sendButtonText={t.assistant.sendButton}
                attachImageText={t.assistant.attachImage}
              />
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <p className="text-[#6B7280] dark:text-slate-400 text-lg mb-4">{t.assistant.noConversationSelected}</p>
                <button
                  onClick={handleNewConversation}
                  className="px-6 py-3 bg-[#009639] dark:bg-[#40B76A] text-white rounded-lg font-semibold hover:bg-[#007A2E] dark:hover:bg-[#009639] transition-all shadow-sm"
                >
                  {t.assistant.startNewChat}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
