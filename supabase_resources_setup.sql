-- Table for curated resources (PDFs, Videos, Notes)
CREATE TABLE public.resources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  file_url TEXT NOT NULL,
  thumbnail_url TEXT,
  language_code TEXT NOT NULL,
  category TEXT NOT NULL, -- e.g., 'Grammar', 'Vocabulary', 'PDF'
  level TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view resources" ON public.resources FOR SELECT USING (true);

-- Instructions for Supabase Storage:
-- 1. Create a public bucket named 'resources'
-- 2. Files will be stored at: resources/{language}/{filename}
