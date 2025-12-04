/*
  # Simplify profiles RLS policies
  
  1. Problem
    - Multiple overlapping policies causing conflicts
    - Redundant policies for viewing profiles
    
  2. Solution
    - Keep only necessary policies
    - Remove duplicates and conflicts
    - Ensure users can view all profiles (for counting)
    - Ensure users can only update their own profile
    
  3. Security
    - All authenticated users can view all profiles (needed for user counting)
    - Users can only update their own profile
    - Admins can update any profile
*/

-- Drop all existing SELECT policies
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;
DROP POLICY IF EXISTS "Authenticated users can view all profiles" ON profiles;

-- Drop all existing UPDATE policies
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can update all profiles" ON profiles;

-- Create simple, non-conflicting policies

-- SELECT: All authenticated users can view all profiles (needed for counts and user lists)
CREATE POLICY "All users can view profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

-- UPDATE: Users can update their own profile
CREATE POLICY "Users update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- UPDATE: Admins can update any profile (without recursion)
CREATE POLICY "Admins update any profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = auth.uid() AND p.is_admin = true
      LIMIT 1
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = auth.uid() AND p.is_admin = true
      LIMIT 1
    )
  );
