/*
  # Fix admin policy to avoid recursion
  
  1. Problem
    - Admin policy still uses subquery on profiles table which can cause recursion
    
  2. Solution
    - Use the is_admin() function created earlier
    - This function is SECURITY DEFINER and STABLE to avoid recursion
    
  3. Security
    - All authenticated users can view all profiles
    - Users can update their own profile
    - Admins can update any profile (using safe function)
*/

-- Drop the problematic admin policy
DROP POLICY IF EXISTS "Admins update any profile" ON profiles;

-- Recreate using the safe is_admin() function
CREATE POLICY "Admins update any profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (is_admin(auth.uid()))
  WITH CHECK (is_admin(auth.uid()));
