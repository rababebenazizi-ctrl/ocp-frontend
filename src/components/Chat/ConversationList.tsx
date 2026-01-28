import { MessageSquare, Plus, Trash2 } from 'lucide-react';
import { ChatConversation } from '../../lib/supabase';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import ConfirmDialog from '../Modal/ConfirmDialog';

interface ConversationListProps {
  conversations: ChatConversation[];
  currentConversationId: string | null;
  onSelectConversation: (conversation: ChatConversation) => void;
  onNewConversation: () => void;
  onDeleteConversation: (conversationId: string) => void;
  serviceTitle?: string;
  serviceDescription?: string;
  isMobileDrawer?: boolean;
  newChatLabel?: string;
  noConversationLabel?: string;
  deleteTitle?: string;
  deleteMessage?: string;
  deleteButtonLabel?: string;
  cancelButtonLabel?: string;
  defaultTitle?: string;
}

export default function ConversationList({
  conversations,
  currentConversationId,
  onSelectConversation,
  onNewConversation,
  onDeleteConversation,
  serviceTitle,
  serviceDescription,
  isMobileDrawer = false,
  newChatLabel = 'Nouveau Chat',
  noConversationLabel = 'Aucune conversation',
  deleteTitle = 'Supprimer la conversation',
  deleteMessage = 'Voulez-vous vraiment supprimer cette conversation ? Cette action est irréversible.',
  deleteButtonLabel = 'Supprimer',
  cancelButtonLabel = 'Annuler',
  defaultTitle,
}: ConversationListProps) {
  const [messageCounts, setMessageCounts] = useState<Record<string, number>>({});
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [conversationToDelete, setConversationToDelete] = useState<string | null>(null);

  const getDisplayTitle = (title: string) => {
    const defaultTitles = [
      'Nouvelle conversation',
      'New conversation',
      'Nouvelle solution',
      'New solution'
    ];

    if (defaultTitles.includes(title) && defaultTitle) {
      return defaultTitle;
    }

    return title;
  };

  const handleDeleteClick = (e: React.MouseEvent, conversationId: string) => {
    e.stopPropagation();
    setConversationToDelete(conversationId);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (conversationToDelete) {
      onDeleteConversation(conversationToDelete);
    }
    setDeleteConfirmOpen(false);
    setConversationToDelete(null);
  };

  const handleCancelDelete = () => {
    setDeleteConfirmOpen(false);
    setConversationToDelete(null);
  };

  useEffect(() => {
    const fetchMessageCounts = async () => {
      const counts: Record<string, number> = {};
      for (const conv of conversations) {
        const { count } = await supabase
          .from('chat_messages')
          .select('*', { count: 'exact', head: true })
          .eq('conversation_id', conv.id);
        counts[conv.id] = count || 0;
      }
      setMessageCounts(counts);
    };

    if (conversations.length > 0) {
      fetchMessageCounts();
    }
  }, [conversations]);
  const content = (
    <>
      {serviceTitle && serviceDescription && (
        <div className="p-4 flex-shrink-0">
          <div className="relative overflow-visible rounded-xl bg-gradient-to-br from-[#009639] to-[#007A2E] dark:from-[#009639] dark:to-[#007A2E] p-5 shadow-lg transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-12 -mb-12"></div>
            <div className="relative z-10">
              <h2 className="text-base font-bold text-white mb-2">{serviceTitle}</h2>
              <p className="text-xs text-white/90 leading-relaxed break-words">{serviceDescription}</p>
            </div>
          </div>
        </div>
      )}

      <div className="px-4 pb-4 flex-shrink-0">
        <button
          onClick={onNewConversation}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-[#009639] to-[#007A2E] text-white rounded-lg font-semibold hover:shadow-xl hover:scale-[1.02] transition-all duration-300 shadow-md"
        >
          <Plus className="w-5 h-5" />
          {newChatLabel}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2 min-h-0">
        {conversations.length === 0 ? (
          <div className="text-center py-8">
            <MessageSquare className="w-12 h-12 text-[#E5E7EB] dark:text-[#1D3A2F] mx-auto mb-2" />
            <p className="text-sm text-[#6B7280] dark:text-slate-400">{noConversationLabel}</p>
          </div>
        ) : (
          conversations.map((conversation) => (
            <div
              key={conversation.id}
              className={`relative group w-full text-left p-3 rounded-lg transition-all duration-300 ${
                currentConversationId === conversation.id
                  ? 'bg-gradient-to-br from-[#E8F8F5] to-white dark:from-[#152821] dark:to-[#0D1F1A] border-2 border-[#009639] dark:border-[#40B76A] shadow-md transform scale-[1.02]'
                  : 'bg-white dark:bg-[#0D1F1A] border border-[#E5E7EB] dark:border-[#1D3A2F] hover:border-[#009639] dark:hover:border-[#40B76A] hover:shadow-lg hover:scale-[1.01] shadow-sm'
              }`}
            >
              <button
                onClick={() => onSelectConversation(conversation)}
                className="w-full text-left"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 flex-1 min-w-0">
                    <MessageSquare className="w-4 h-4 text-[#6B7280] dark:text-slate-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#1A1F2C] dark:text-white truncate">
                        {getDisplayTitle(conversation.title)}
                      </p>
                      <p className="text-xs text-[#6B7280] dark:text-slate-400 mt-1">
                        {new Date(conversation.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#009639] dark:text-[#40B76A] bg-[#E8F8F5] dark:bg-[#152821] px-2 py-0.5 rounded-full flex-shrink-0">
                    {messageCounts[conversation.id] || 0} msgs
                  </span>
                </div>
              </button>
              <button
                onClick={(e) => handleDeleteClick(e, conversation.id)}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 bg-red-50 dark:bg-red-900/30 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-lg"
                title="Supprimer la conversation"
              >
                <Trash2 className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );

  return (
    <>
      {isMobileDrawer ? (
        <div className="flex flex-col h-full overflow-hidden bg-gradient-to-b from-[#F8FAFB] to-white dark:from-[#0A1612] dark:to-[#0D1F1A]">
          {content}
        </div>
      ) : (
        <div className="hidden lg:flex lg:w-72 bg-gradient-to-b from-[#F8FAFB] to-white dark:from-[#0A1612] dark:to-[#0D1F1A] border-r border-[#E5E7EB] dark:border-[#1D3A2F] flex-col h-full overflow-hidden">
          {content}
        </div>
      )}

      <ConfirmDialog
        isOpen={deleteConfirmOpen}
        title={deleteTitle}
        message={deleteMessage}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        confirmText={deleteButtonLabel}
        cancelText={cancelButtonLabel}
        type="danger"
      />
    </>
  );
}
