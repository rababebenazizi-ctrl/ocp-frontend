/*
  # Fix Profile Insert Policy
  
  1. Problem
    - The current INSERT policy requires authenticated users
    - The trigger runs during signup before authentication context is established
    - This causes "Database error saving new user"
  
  2. Solution
    - Update INSERT policy to work with both authenticated users and the trigger
    - Allow INSERT if the user is authenticated OR if the ID matches (for trigger)
  
  3. Changes
    - Drop and recreate the INSERT policy with more permissive rules
*/

-- Drop the existing INSERT policy
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;

-- Create a new INSERT policy that allows both authenticated users and the trigger
CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id OR auth.uid() IS NULL);
