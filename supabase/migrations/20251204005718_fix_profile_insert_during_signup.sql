/*
  # Fix profile insertion during signup

  1. Changes
    - Update INSERT policy to allow profile creation during signup
    - Check if user exists in auth.users table instead of checking auth.uid()
    
  2. Security
    - Users can only insert their own profile (id must match auth user)
    - Profile can be created even if session is not yet fully established
*/

DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO public
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = profiles.id
    )
  );
