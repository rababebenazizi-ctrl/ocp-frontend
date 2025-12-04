/*
  # Add Theme Preference to Profiles
  
  1. Purpose
    - Store user theme preference in database
    - Sync theme across devices
    - Persist theme choice permanently
  
  2. Changes
    - Add theme_preference column to profiles table
    - Default to 'system' for automatic dark/light mode
  
  3. Benefits
    - Theme preference follows user across devices
    - No need to re-select theme on each device
    - Automatic synchronization with profile data
*/

-- Add theme_preference column
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS theme_preference text DEFAULT 'system'
CHECK (theme_preference IN ('light', 'dark', 'system'));

-- Update existing profiles with system theme
UPDATE profiles
SET theme_preference = 'system'
WHERE theme_preference IS NULL;
