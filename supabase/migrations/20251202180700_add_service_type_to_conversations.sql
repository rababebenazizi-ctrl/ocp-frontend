/*
  # Add service_type column to chat_conversations

  ## Changes
  - Adds service_type column to differentiate between assistant and smart_solution conversations
  - Defaults existing conversations to 'assistant' type
  
  ## Notes
  - This allows the platform to track which service each conversation belongs to
*/

-- Add service_type column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'chat_conversations' AND column_name = 'service_type'
  ) THEN
    ALTER TABLE chat_conversations ADD COLUMN service_type text DEFAULT 'assistant';
  END IF;
END $$;

-- Add check constraint
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.constraint_column_usage
    WHERE constraint_name = 'chat_conversations_service_type_check'
  ) THEN
    ALTER TABLE chat_conversations ADD CONSTRAINT chat_conversations_service_type_check 
    CHECK (service_type IN ('assistant', 'smart_solution'));
  END IF;
END $$;