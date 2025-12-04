/*
  # Create Webhook Solutions Storage

  1. New Tables
    - `webhook_solutions`
      - `id` (uuid, primary key)
      - `user_id` (uuid, optional - may not always have a user)
      - `text` (text) - The solution text from n8n
      - `type` (text) - Type of solution (e.g., 'solution_user')
      - `source` (text) - Source of the webhook data
      - `raw_data` (jsonb) - Full webhook payload for debugging
      - `created_at` (timestamptz) - When the solution was received
      
  2. Security
    - Enable RLS on `webhook_solutions` table
    - Add policy for authenticated users to read their own solutions
    - Add policy for service role to insert webhook data
*/

CREATE TABLE IF NOT EXISTS webhook_solutions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  text text NOT NULL,
  type text DEFAULT 'solution_user',
  source text DEFAULT 'n8n_webhook',
  raw_data jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE webhook_solutions ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read their own solutions
CREATE POLICY "Users can view own solutions"
  ON webhook_solutions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Policy: Allow webhook to insert (will be called with service role key)
CREATE POLICY "Service role can insert solutions"
  ON webhook_solutions
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_webhook_solutions_user_id 
  ON webhook_solutions(user_id);

CREATE INDEX IF NOT EXISTS idx_webhook_solutions_created_at 
  ON webhook_solutions(created_at DESC);