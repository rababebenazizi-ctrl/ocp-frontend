/*
  # Auto-approve new users on registration

  1. Changes
    - Change default access_status from 'pending' to 'approved'
    - Approve all existing pending users
    - Update trigger to auto-approve all new users

  2. Impact
    - New users can access the platform immediately after registration
    - No admin approval required
    - First user is still automatically made admin
*/

-- Approve all existing pending users
UPDATE profiles 
SET access_status = 'approved',
    access_approved_at = now()
WHERE access_status = 'pending';

-- Update the default value for future users
ALTER TABLE profiles 
ALTER COLUMN access_status SET DEFAULT 'approved';

-- Update the auto-approve function to approve all users
CREATE OR REPLACE FUNCTION auto_approve_first_user()
RETURNS TRIGGER AS $$
DECLARE
  user_count INTEGER;
BEGIN
  -- Count existing users
  SELECT COUNT(*) INTO user_count FROM profiles;
  
  -- First user becomes admin
  IF user_count = 0 THEN
    NEW.access_status := 'approved';
    NEW.is_admin := true;
    NEW.access_approved_at := now();
  ELSE
    -- All other users are auto-approved
    NEW.access_status := 'approved';
    NEW.access_approved_at := now();
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
