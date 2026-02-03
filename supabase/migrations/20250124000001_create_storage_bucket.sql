/*
  # Create Storage Bucket for Negotiation Documents

  ## Overview
  Creates a Supabase Storage bucket to store uploaded resume and job description files.
  Implements Row Level Security (RLS) policies to ensure users can only access their own files.

  ## Storage Bucket

  ### `negotiation-documents`
  - Stores resume and job description files uploaded by users
  - File path structure: `{user_id}/{negotiation_id}/resume.pdf` or `{user_id}/{negotiation_id}/job-desc.pdf`
  - Public access: false (private bucket)
  - File size limit: 10MB per file
  - Allowed file types: PDF, DOC, DOCX, TXT

  ## Security

  1. Bucket is private (not publicly accessible)
  2. RLS policies ensure users can only:
     - Upload files to their own user_id folder
     - Read files from their own user_id folder
     - Delete files from their own user_id folder
  3. File paths must match user's authenticated user_id

  ## Notes
  - Files are organized by user_id and negotiation_id for easy management
  - Users cannot access files from other users' folders
  - Storage quota limits apply per Supabase plan
*/

-- Create storage bucket if it doesn't exist
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'negotiation-documents',
  'negotiation-documents',
  false,
  10485760, -- 10MB in bytes
  ARRAY['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain']
)
ON CONFLICT (id) DO NOTHING;

-- Enable RLS on storage.objects
-- Note: RLS is typically enabled by default, but we ensure it's on
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- Policy: Users can upload files to their own user_id folder
CREATE POLICY "Users can upload to own folder"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'negotiation-documents' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

-- Policy: Users can read files from their own user_id folder
CREATE POLICY "Users can read own files"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'negotiation-documents' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

-- Policy: Users can update files in their own user_id folder
CREATE POLICY "Users can update own files"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'negotiation-documents' AND
  (storage.foldername(name))[1] = auth.uid()::text
)
WITH CHECK (
  bucket_id = 'negotiation-documents' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

-- Policy: Users can delete files from their own user_id folder
CREATE POLICY "Users can delete own files"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'negotiation-documents' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

