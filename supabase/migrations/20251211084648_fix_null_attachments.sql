/*
  # Fix null attachments in chat messages

  1. Updates
    - Set all null attachments to empty array '[]'
    - Ensures data consistency for all existing messages
  
  2. Security
    - No RLS changes needed
*/

-- Update all messages with null attachments to have an empty array
UPDATE chat_messages
SET attachments = '[]'::jsonb
WHERE attachments IS NULL;

-- Also fix any messages where attachments is not an array
UPDATE chat_messages
SET attachments = '[]'::jsonb
WHERE jsonb_typeof(attachments) != 'array';
