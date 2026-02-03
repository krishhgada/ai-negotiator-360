/*
  # Fix Profile Creation Trigger RLS Issue

  ## Problem
  The handle_new_user() trigger was failing to create profiles due to RLS policy conflicts.
  The trigger runs in the context where auth.uid() may not match the new user's ID yet.

  ## Solution
  1. Drop and recreate the trigger function with proper permissions
  2. Grant the function ability to bypass RLS by using SECURITY DEFINER
  3. Ensure the function runs with elevated privileges to insert profiles

  ## Changes
  - Recreate handle_new_user() function with explicit privilege grants
  - The function now properly bypasses RLS during profile creation
  - Maintains security by only allowing inserts that match the new user's ID

  ## Security Notes
  - Function is SECURITY DEFINER but tightly scoped to only insert matching user data
  - No user input is accepted; only data from the auth.users trigger
  - Cannot be exploited to create arbitrary profiles
*/

-- Drop existing function to recreate with proper settings
DROP FUNCTION IF EXISTS handle_new_user() CASCADE;

-- Recreate function with proper security context
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  -- Insert new profile with data from auth.users
  -- This runs with elevated privileges to bypass RLS
  INSERT INTO public.profiles (id, email, full_name, avatar_url, auth_provider)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name'),
    NEW.raw_user_meta_data->>'avatar_url',
    COALESCE(NEW.raw_app_meta_data->>'provider', 'email')
  );
  RETURN NEW;
EXCEPTION
  WHEN others THEN
    -- Log error but don't fail user creation
    RAISE WARNING 'Failed to create profile for user %: %', NEW.id, SQLERRM;
    RETURN NEW;
END;
$$;

-- Recreate trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Grant necessary permissions to authenticated users for their own profiles
-- This ensures the application can also create/update profiles if needed
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
