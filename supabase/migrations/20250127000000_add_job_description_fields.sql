-- Add job description fields to negotiations table
ALTER TABLE negotiations 
ADD COLUMN IF NOT EXISTS job_description_text TEXT;

ALTER TABLE negotiations 
ADD COLUMN IF NOT EXISTS job_description_file_url TEXT;

ALTER TABLE negotiations 
ADD COLUMN IF NOT EXISTS job_required_skills JSONB;
