-- Add GitHub stars columns to skills table
ALTER TABLE skills ADD COLUMN github_stars INTEGER DEFAULT 0;
ALTER TABLE skills ADD COLUMN stars_updated_at TIMESTAMPTZ;

-- Index for sorting by stars
CREATE INDEX idx_skills_github_stars ON skills(github_stars DESC);
