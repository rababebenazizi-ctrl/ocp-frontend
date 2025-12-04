/*
  # Enable Realtime for profiles table

  1. Changes
    - Enable realtime replication for profiles table
    - This allows real-time updates when profiles are created, updated, or deleted

  2. Purpose
    - Automatically update user count cards in dashboard when users are added/removed
    - No need to refresh the page to see updated user counts
*/

ALTER PUBLICATION supabase_realtime ADD TABLE profiles;
