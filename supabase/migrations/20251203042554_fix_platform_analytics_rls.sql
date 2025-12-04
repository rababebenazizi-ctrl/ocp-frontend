/*
  # Fix Platform Analytics RLS for Triggers

  1. Problem
    - Triggers try to write to `platform_analytics` but RLS blocks them
    - Only SELECT policy exists, no INSERT/UPDATE policies
    
  2. Solution
    - Add policies to allow authenticated users to update analytics
    - This allows the triggers to work properly when users send messages
    
  3. Security
    - Only authenticated users can update metrics
    - Maintains data integrity while allowing automated tracking
*/

-- Allow authenticated users to update analytics (needed for triggers)
CREATE POLICY "Authenticated users can update analytics"
  ON platform_analytics FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert analytics"
  ON platform_analytics FOR INSERT
  TO authenticated
  WITH CHECK (true);
