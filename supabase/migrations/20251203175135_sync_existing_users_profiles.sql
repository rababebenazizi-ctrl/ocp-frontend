/*
  # Sync Existing Users to Profiles

  1. Purpose
    - Create profile entries for existing users who registered before profiles table was created
    - Ensures all auth.users have corresponding entries in profiles table

  2. Changes
    - Insert missing profiles for existing users
    - Populate email and full_name from auth.users data
*/

-- Create profiles for existing users who don't have one yet
INSERT INTO profiles (id, email, full_name)
SELECT 
  au.id,
  au.email,
  COALESCE(au.raw_user_meta_data->>'full_name', '')
FROM auth.users au
WHERE NOT EXISTS (
  SELECT 1 FROM profiles p WHERE p.id = au.id
)
ON CONFLICT (id) DO NOTHING;