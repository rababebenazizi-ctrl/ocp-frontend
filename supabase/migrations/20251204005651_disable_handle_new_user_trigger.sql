/*
  # Disable automatic profile creation trigger

  This migration disables the trigger that automatically creates profiles,
  as we now handle profile creation directly in the application code for
  better error handling and control.
*/

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
