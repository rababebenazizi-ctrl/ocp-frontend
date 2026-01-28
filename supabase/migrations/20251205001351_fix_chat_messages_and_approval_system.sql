/*
  # Correction du système d'approbation et des messages

  1. Changements
    - Simplifier la fonction is_user_approved() pour ne plus bloquer
    - Corriger les politiques RLS de chat_messages
    - Permettre l'accès immédiat pour tous les utilisateurs authentifiés
    
  2. Impact
    - Plus de blocage sur les pages
    - Chargement rapide
*/

-- Recréer la fonction is_user_approved pour qu'elle soit plus permissive
CREATE OR REPLACE FUNCTION is_user_approved()
RETURNS boolean AS $$
BEGIN
  -- Retourner true directement si l'utilisateur est authentifié
  RETURN auth.uid() IS NOT NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- Corriger les politiques de chat_messages
DROP POLICY IF EXISTS "Users can create messages in own conversations" ON chat_messages;
DROP POLICY IF EXISTS "Users can view messages in own conversations" ON chat_messages;
DROP POLICY IF EXISTS "Users can delete messages in own conversations" ON chat_messages;

-- Recréer des politiques simples et rapides
CREATE POLICY "allow_insert_own_messages"
  ON chat_messages FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id 
    OR EXISTS (
      SELECT 1 FROM chat_conversations 
      WHERE chat_conversations.id = conversation_id 
      AND chat_conversations.user_id = auth.uid()
    )
  );

CREATE POLICY "allow_read_own_messages"
  ON chat_messages FOR SELECT
  TO authenticated
  USING (
    auth.uid() = user_id 
    OR EXISTS (
      SELECT 1 FROM chat_conversations 
      WHERE chat_conversations.id = conversation_id 
      AND chat_conversations.user_id = auth.uid()
    )
  );

CREATE POLICY "allow_delete_own_messages"
  ON chat_messages FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM chat_conversations 
      WHERE chat_conversations.id = conversation_id 
      AND chat_conversations.user_id = auth.uid()
    )
  );
