/*
  # Système de Statistiques Automatiques

  1. Nouvelles Tables
    - `platform_analytics` - Stocke les métriques de la plateforme
      - `metric_name` (text, clé primaire) - Nom de la métrique
      - `metric_value` (integer) - Valeur de la métrique
      - `updated_at` (timestamptz) - Date de mise à jour
    
    - `documents` - Stocke les documents téléchargés
      - `id` (uuid, clé primaire)
      - `user_id` (uuid, référence auth.users)
      - `filename` (text)
      - `file_path` (text)
      - `file_size` (bigint)
      - `mime_type` (text)
      - `status` (text)
      - `created_at` (timestamptz)
    
    - `chat_messages` - Stocke les messages de chat
      - `id` (uuid, clé primaire)
      - `conversation_id` (uuid)
      - `user_id` (uuid, référence auth.users)
      - `role` (text) - 'user' ou 'assistant'
      - `content` (text)
      - `attachments` (jsonb)
      - `created_at` (timestamptz)
    
    - `conversations` - Stocke les conversations
      - `id` (uuid, clé primaire)
      - `user_id` (uuid, référence auth.users)
      - `title` (text)
      - `service_type` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Fonctions Automatiques
    - `increment_metric()` - Incrémente une métrique
    - `update_active_users()` - Compte les utilisateurs actifs

  3. Triggers Automatiques
    - Incrémente `documents_processed` quand un document est uploadé
    - Incrémente `ai_queries` quand un message utilisateur est envoyé

  4. Sécurité
    - RLS activé sur toutes les tables
    - Politiques restrictives pour chaque table
*/

-- Créer la table platform_analytics
CREATE TABLE IF NOT EXISTS platform_analytics (
  metric_name text PRIMARY KEY,
  metric_value integer DEFAULT 0 NOT NULL,
  updated_at timestamptz DEFAULT now()
);

-- Initialiser les métriques
INSERT INTO platform_analytics (metric_name, metric_value) VALUES
  ('total_services', 3),
  ('active_users', 0),
  ('documents_processed', 0),
  ('ai_queries', 0)
ON CONFLICT (metric_name) DO NOTHING;

-- Créer la table conversations
CREATE TABLE IF NOT EXISTS conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  service_type text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Créer la table documents
CREATE TABLE IF NOT EXISTS documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  filename text NOT NULL,
  file_path text NOT NULL,
  file_size bigint NOT NULL,
  mime_type text,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Créer la table chat_messages
CREATE TABLE IF NOT EXISTS chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid REFERENCES conversations(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role text NOT NULL CHECK (role IN ('user', 'assistant')),
  content text NOT NULL,
  attachments jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Fonction pour incrémenter une métrique
CREATE OR REPLACE FUNCTION increment_metric(metric_name_param text, increment_by integer DEFAULT 1)
RETURNS void AS $$
BEGIN
  INSERT INTO platform_analytics (metric_name, metric_value, updated_at)
  VALUES (metric_name_param, increment_by, now())
  ON CONFLICT (metric_name) 
  DO UPDATE SET 
    metric_value = platform_analytics.metric_value + increment_by,
    updated_at = now();
END;
$$ LANGUAGE plpgsql;

-- Fonction pour mettre à jour le nombre d'utilisateurs actifs
CREATE OR REPLACE FUNCTION update_active_users()
RETURNS void AS $$
DECLARE
  user_count integer;
BEGIN
  SELECT COUNT(DISTINCT id) INTO user_count
  FROM auth.users
  WHERE deleted_at IS NULL;
  
  UPDATE platform_analytics
  SET metric_value = user_count, updated_at = now()
  WHERE metric_name = 'active_users';
END;
$$ LANGUAGE plpgsql;

-- Trigger: Incrémenter documents_processed quand un document est uploadé
CREATE OR REPLACE FUNCTION trigger_increment_documents()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM increment_metric('documents_processed', 1);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS increment_documents_on_insert ON documents;
CREATE TRIGGER increment_documents_on_insert
  AFTER INSERT ON documents
  FOR EACH ROW
  EXECUTE FUNCTION trigger_increment_documents();

-- Trigger: Incrémenter ai_queries quand un message utilisateur est créé
CREATE OR REPLACE FUNCTION trigger_increment_ai_queries()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.role = 'user' THEN
    PERFORM increment_metric('ai_queries', 1);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS increment_ai_queries_on_insert ON chat_messages;
CREATE TRIGGER increment_ai_queries_on_insert
  AFTER INSERT ON chat_messages
  FOR EACH ROW
  EXECUTE FUNCTION trigger_increment_ai_queries();

-- Mettre à jour le nombre d'utilisateurs actifs au démarrage
SELECT update_active_users();

-- Activer RLS sur toutes les tables
ALTER TABLE platform_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

-- Politiques pour platform_analytics (lecture publique, écriture système uniquement)
CREATE POLICY "Anyone can read analytics"
  ON platform_analytics FOR SELECT
  TO authenticated
  USING (true);

-- Politiques pour conversations
CREATE POLICY "Users can view own conversations"
  ON conversations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own conversations"
  ON conversations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own conversations"
  ON conversations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own conversations"
  ON conversations FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Politiques pour documents
CREATE POLICY "Users can view own documents"
  ON documents FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can upload own documents"
  ON documents FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own documents"
  ON documents FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own documents"
  ON documents FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Politiques pour chat_messages
CREATE POLICY "Users can view messages in own conversations"
  ON chat_messages FOR SELECT
  TO authenticated
  USING (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM conversations
      WHERE conversations.id = chat_messages.conversation_id
      AND conversations.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create messages in own conversations"
  ON chat_messages FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id AND
    EXISTS (
      SELECT 1 FROM conversations
      WHERE conversations.id = chat_messages.conversation_id
      AND conversations.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own messages"
  ON chat_messages FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);