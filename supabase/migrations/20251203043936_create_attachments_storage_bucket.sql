/*
  # Create Attachments Storage Bucket

  1. Storage
    - Create `attachments` bucket for storing user-uploaded files (images, PDFs)
    - Enable public access for easy retrieval
    - Set up RLS policies for secure uploads

  2. Security
    - Authenticated users can upload files
    - All users can read files (public bucket)
    - Users can only delete their own files
*/

-- Create the attachments bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('attachments', 'attachments', true)
ON CONFLICT (id) DO NOTHING;

-- Allow authenticated users to upload files
CREATE POLICY "Authenticated users can upload attachments"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'attachments');

-- Allow anyone to read files (public bucket)
CREATE POLICY "Anyone can read attachments"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'attachments');

-- Allow users to delete their own files
CREATE POLICY "Users can delete their own attachments"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'attachments' AND auth.uid()::text = (storage.foldername(name))[1]);
