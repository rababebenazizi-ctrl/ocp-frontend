/*
  # Rename conversations table to chat_conversations

  This migration renames the conversations table to chat_conversations to match
  what the application code expects.
*/

ALTER TABLE IF EXISTS conversations RENAME TO chat_conversations;