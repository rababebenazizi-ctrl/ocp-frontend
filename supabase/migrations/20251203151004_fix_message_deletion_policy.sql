/*
  # Fix message deletion policy

  1. Changes
    - Drop the existing restrictive delete policy for chat_messages
    - Create a new policy that allows users to delete all messages (including assistant messages) 
      in conversations they own
  
  2. Security
    - Users can only delete messages from conversations they own
    - Assistant messages (user_id = null) can be deleted by conversation owner
*/

DROP POLICY IF EXISTS "Users can delete own messages" ON chat_messages;

CREATE POLICY "Users can delete messages in own conversations"
  ON chat_messages FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM chat_conversations
      WHERE chat_conversations.id = chat_messages.conversation_id
      AND chat_conversations.user_id = auth.uid()
    )
  );
