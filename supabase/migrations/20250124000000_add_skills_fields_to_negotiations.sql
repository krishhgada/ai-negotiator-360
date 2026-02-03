/*
  # Add Skills Fields to Negotiations Table

  ## Overview
  Adds fields to store resume and job description files/text, and extracted skills data.
  Supports both file uploads (stored in Supabase Storage) and pasted text input.

  ## New Columns

  ### `negotiations` table additions:
  - `resume_file_url` (text, nullable) - Supabase Storage path for uploaded resume file
  - `job_desc_file_url` (text, nullable) - Supabase Storage path for uploaded job description file
  - `resume_text` (text, nullable) - Pasted resume text (when user pastes instead of uploading)
  - `job_desc_text` (text, nullable) - Pasted job description text (when user pastes instead of uploading)
  - `resume_skills` (jsonb, nullable) - Extracted skills from resume in structured JSON format
  - `job_required_skills` (jsonb, nullable) - Extracted skills from job description in structured JSON format

  ## Skills JSON Structure:
  {
    "technical": ["JavaScript", "React", "Node.js"],
    "soft": ["Leadership", "Communication"],
    "certifications": ["AWS Certified"],
    "languages": ["English", "Spanish"],
    "tools": ["Git", "Docker"]
  }

  ## Notes
  - Files and text are mutually exclusive per document type (either file_url OR text, not both)
  - Skills are extracted via AI processing and stored silently in background
  - All fields are nullable to support gradual data collection
*/

-- Add new columns to negotiations table
ALTER TABLE negotiations
  ADD COLUMN IF NOT EXISTS resume_file_url text,
  ADD COLUMN IF NOT EXISTS job_desc_file_url text,
  ADD COLUMN IF NOT EXISTS resume_text text,
  ADD COLUMN IF NOT EXISTS job_desc_text text,
  ADD COLUMN IF NOT EXISTS resume_skills jsonb,
  ADD COLUMN IF NOT EXISTS job_required_skills jsonb;

-- Add comments for documentation
COMMENT ON COLUMN negotiations.resume_file_url IS 'Supabase Storage path for uploaded resume file';
COMMENT ON COLUMN negotiations.job_desc_file_url IS 'Supabase Storage path for uploaded job description file';
COMMENT ON COLUMN negotiations.resume_text IS 'Pasted resume text content (alternative to file upload)';
COMMENT ON COLUMN negotiations.job_desc_text IS 'Pasted job description text content (alternative to file upload)';
COMMENT ON COLUMN negotiations.resume_skills IS 'Extracted skills from resume in structured JSON format';
COMMENT ON COLUMN negotiations.job_required_skills IS 'Extracted skills from job description in structured JSON format';

