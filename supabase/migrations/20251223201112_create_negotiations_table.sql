/*
  # Create Negotiations Table

  ## Overview
  Creates a negotiations table to store salary negotiation data for each user.
  Each user can have multiple negotiations, and all negotiation data is isolated per user.

  ## New Tables

  ### `negotiations`
  - `id` (uuid, primary key) - Unique identifier for each negotiation
  - `user_id` (uuid, not null) - References auth.users(id), owner of the negotiation
  - `title` (text, not null) - Job title being negotiated (e.g., "Senior PM at Tech Corp")
  - `company` (text, not null) - Company name
  - `status` (text, not null) - Current status: 'draft', 'In Progress', or 'Completed'
  - `last_screen` (text) - Last screen/step user was on (e.g., 'job-offer', 'special-circumstances', 'strategy')
  - `job_offer_data` (jsonb) - Stores all job offer form data as JSON
  - `special_circumstances_data` (jsonb) - Stores special circumstances data as JSON
  - `created_at` (timestamptz) - When negotiation was created
  - `updated_at` (timestamptz) - Last update timestamp

  ## Security

  1. Enable Row Level Security (RLS)
  2. Users can only SELECT their own negotiations
  3. Users can only INSERT negotiations for themselves
  4. Users can only UPDATE their own negotiations
  5. Users can only DELETE their own negotiations
  6. Auto-update updated_at timestamp on changes

  ## Important Notes
  - Status values: 'draft' (incomplete), 'In Progress' (all steps filled), 'Completed' (negotiation finished)
  - JSONB columns allow flexible storage of complex form data
  - All operations are restricted to authenticated users and their own data only
*/

-- Create negotiations table
CREATE TABLE IF NOT EXISTS negotiations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  company text NOT NULL,
  status text NOT NULL DEFAULT 'draft',
  last_screen text,
  job_offer_data jsonb,
  special_circumstances_data jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS negotiations_user_id_idx ON negotiations(user_id);
CREATE INDEX IF NOT EXISTS negotiations_status_idx ON negotiations(status);
CREATE INDEX IF NOT EXISTS negotiations_created_at_idx ON negotiations(created_at DESC);

-- Enable Row Level Security
ALTER TABLE negotiations ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can view only their own negotiations
CREATE POLICY "Users can view own negotiations"
  ON negotiations
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policy: Users can insert negotiations for themselves
CREATE POLICY "Users can create own negotiations"
  ON negotiations
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- RLS Policy: Users can update only their own negotiations
CREATE POLICY "Users can update own negotiations"
  ON negotiations
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policy: Users can delete only their own negotiations
CREATE POLICY "Users can delete own negotiations"
  ON negotiations
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create trigger to auto-update updated_at timestamp
DROP TRIGGER IF EXISTS update_negotiations_updated_at ON negotiations;
CREATE TRIGGER update_negotiations_updated_at
  BEFORE UPDATE ON negotiations
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Add constraint to ensure valid status values
ALTER TABLE negotiations
  ADD CONSTRAINT negotiations_status_check
  CHECK (status IN ('draft', 'In Progress', 'Completed'));
