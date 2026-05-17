-- Table for master vocabulary list
CREATE TABLE public.vocabulary (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  language_code TEXT NOT NULL,
  word TEXT NOT NULL,
  translation TEXT NOT NULL,
  romaji TEXT,
  example_sentence TEXT,
  level TEXT, -- e.g., 'Beginner'
  category TEXT -- e.g., 'Greetings', 'Food'
);

-- Table for tracking user mastery of specific words
CREATE TABLE public.user_vocabulary (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE,
  vocab_id UUID REFERENCES public.vocabulary ON DELETE CASCADE,
  mastery_level INTEGER DEFAULT 0, -- 0 to 5
  next_review_at TIMESTAMPTZ DEFAULT NOW(),
  last_reviewed_at TIMESTAMPTZ,
  interval_days INTEGER DEFAULT 1,
  easiness_factor DECIMAL DEFAULT 2.5,
  UNIQUE(user_id, vocab_id)
);

ALTER TABLE public.vocabulary ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view vocabulary" ON public.vocabulary FOR SELECT USING (true);

ALTER TABLE public.user_vocabulary ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own vocab progress" 
  ON public.user_vocabulary FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own vocab progress" 
  ON public.user_vocabulary FOR ALL 
  USING (auth.uid() = user_id);
