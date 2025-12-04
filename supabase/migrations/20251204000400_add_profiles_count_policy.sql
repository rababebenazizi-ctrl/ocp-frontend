/*
  # Add policy to allow counting all profiles
  
  1. Changes
    - Add policy to allow authenticated users to view all profiles for analytics purposes
    - This enables the dashboard to display accurate user counts
  
  2. Security
    - Only authenticated users can view profile data
    - This is necessary for dashboard analytics and user management
*/

CREATE POLICY "Authenticated users can view all profiles"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (true);
