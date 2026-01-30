-- Tips/Prompts table
CREATE TABLE tips (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  prompt TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('homepage', 'code-review', 'debugging', 'architecture', 'refactoring', 'testing', 'security', 'documentation', 'performance', 'general')),
  tags TEXT[] DEFAULT '{}',
  author_name TEXT NOT NULL,
  author_github TEXT,
  submitted_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  upvote_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tip upvotes table
CREATE TABLE tip_upvotes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  tip_id UUID REFERENCES tips(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, tip_id)
);

-- Indexes for performance
CREATE INDEX idx_tips_category ON tips(category);
CREATE INDEX idx_tips_status ON tips(status);
CREATE INDEX idx_tips_slug ON tips(slug);
CREATE INDEX idx_tips_upvote_count ON tips(upvote_count DESC);
CREATE INDEX idx_tip_upvotes_tip_id ON tip_upvotes(tip_id);
CREATE INDEX idx_tip_upvotes_user_id ON tip_upvotes(user_id);

-- Function to update tip upvote count
CREATE OR REPLACE FUNCTION public.update_tip_upvote_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE tips SET upvote_count = upvote_count + 1 WHERE id = NEW.tip_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE tips SET upvote_count = upvote_count - 1 WHERE id = OLD.tip_id;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for tip upvote count
CREATE TRIGGER on_tip_upvote_change
  AFTER INSERT OR DELETE ON tip_upvotes
  FOR EACH ROW EXECUTE FUNCTION public.update_tip_upvote_count();

-- Trigger for tips updated_at
CREATE TRIGGER tips_updated_at
  BEFORE UPDATE ON tips
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Enable RLS on tips tables
ALTER TABLE tips ENABLE ROW LEVEL SECURITY;
ALTER TABLE tip_upvotes ENABLE ROW LEVEL SECURITY;

-- Tips policies
CREATE POLICY "Approved tips are viewable by everyone"
  ON tips FOR SELECT
  USING (status = 'approved' OR submitted_by = auth.uid() OR EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

CREATE POLICY "Authenticated users can insert tips"
  ON tips FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Admins can update any tip"
  ON tips FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

CREATE POLICY "Admins can delete any tip"
  ON tips FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true
  ));

-- Tip upvotes policies
CREATE POLICY "Tip upvotes are viewable by everyone"
  ON tip_upvotes FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert tip upvotes"
  ON tip_upvotes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own tip upvotes"
  ON tip_upvotes FOR DELETE
  USING (auth.uid() = user_id);
