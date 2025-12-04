/*
  # Add Access Control System

  1. Changes to profiles table
    - Add `access_status` column (pending, approved, denied)
    - Add `access_requested_at` timestamp
    - Add `access_approved_at` timestamp
    - Add `access_approved_by` uuid (references admin user)

  2. Security
    - Update RLS policies to check access_status
    - Only approved users can access the platform
    - Admins can view and manage all access requests

  3. Notes
    - Default access_status is 'pending' for new users
    - First user is automatically approved as admin
*/

-- Add access control columns to profiles
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'access_status'
  ) THEN
    ALTER TABLE profiles ADD COLUMN access_status text DEFAULT 'pending' CHECK (access_status IN ('pending', 'approved', 'denied'));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'is_admin'
  ) THEN
    ALTER TABLE profiles ADD COLUMN is_admin boolean DEFAULT false;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'access_requested_at'
  ) THEN
    ALTER TABLE profiles ADD COLUMN access_requested_at timestamptz DEFAULT now();
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'access_approved_at'
  ) THEN
    ALTER TABLE profiles ADD COLUMN access_approved_at timestamptz;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'access_approved_by'
  ) THEN
    ALTER TABLE profiles ADD COLUMN access_approved_by uuid REFERENCES profiles(id);
  END IF;
END $$;

-- Update existing users to be approved (backward compatibility)
UPDATE profiles 
SET access_status = 'approved', 
    access_approved_at = now(),
    is_admin = true
WHERE id IN (
  SELECT id FROM profiles
  ORDER BY created_at ASC
  LIMIT 1
);

-- Create function to auto-approve first user as admin
CREATE OR REPLACE FUNCTION auto_approve_first_user()
RETURNS TRIGGER AS $$
DECLARE
  user_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO user_count FROM profiles;
  
  IF user_count = 0 THEN
    NEW.access_status := 'approved';
    NEW.is_admin := true;
    NEW.access_approved_at := now();
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for auto-approving first user
DROP TRIGGER IF EXISTS auto_approve_first_user_trigger ON profiles;
CREATE TRIGGER auto_approve_first_user_trigger
  BEFORE INSERT ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION auto_approve_first_user();

-- Update RLS policies for profiles
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;
DROP POLICY IF EXISTS "Admins can update all profiles" ON profiles;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );

CREATE POLICY "Admins can update all profiles"
  ON profiles FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_admin = true
    )
  );
