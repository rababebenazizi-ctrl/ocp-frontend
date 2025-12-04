/*
  # Synchronize Profile Data from Auth Users
  
  1. Purpose
    - Automatically sync email and full_name from auth.users to profiles table
    - Ensures all profiles have accurate user information
    - Fills in missing data for existing profiles
  
  2. Changes
    - Update all profiles with missing or outdated email/full_name
    - Sync data from auth.users.email and auth.users.raw_user_meta_data
  
  3. Benefits
    - User profiles always show correct email and name
    - Avatar initials display correctly in all UI components
    - Settings page shows user data immediately after login
*/

-- Update profiles with email from auth.users where email is missing or different
UPDATE profiles p
SET 
  email = u.email,
  updated_at = now()
FROM auth.users u
WHERE p.id = u.id
AND (p.email IS NULL OR p.email != u.email);

-- Update profiles with full_name from auth.users metadata where full_name is missing
UPDATE profiles p
SET 
  full_name = COALESCE(u.raw_user_meta_data->>'full_name', split_part(u.email, '@', 1)),
  updated_at = now()
FROM auth.users u
WHERE p.id = u.id
AND p.full_name IS NULL;

-- Create function to auto-sync profile data on auth changes
CREATE OR REPLACE FUNCTION sync_profile_from_auth()
RETURNS TRIGGER AS $$
BEGIN
  -- Update profile when auth user data changes
  UPDATE profiles
  SET 
    email = NEW.email,
    full_name = COALESCE(
      NEW.raw_user_meta_data->>'full_name',
      profiles.full_name,
      split_part(NEW.email, '@', 1)
    ),
    updated_at = now()
  WHERE id = NEW.id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger to auto-sync on auth.users updates
DROP TRIGGER IF EXISTS on_auth_user_updated ON auth.users;
CREATE TRIGGER on_auth_user_updated
  AFTER UPDATE ON auth.users
  FOR EACH ROW
  WHEN (OLD.email IS DISTINCT FROM NEW.email OR OLD.raw_user_meta_data IS DISTINCT FROM NEW.raw_user_meta_data)
  EXECUTE FUNCTION sync_profile_from_auth();
