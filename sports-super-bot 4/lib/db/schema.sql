-- Core tables for slips and performance tracking

CREATE TABLE slips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  date DATE NOT NULL,
  type TEXT NOT NULL, -- single | parlay
  sport TEXT,
  legs JSONB NOT NULL,
  odds TEXT,
  confidence TEXT,
  reasoning TEXT,
  risks TEXT,
  is_shared BOOLEAN DEFAULT true,
  user_id UUID, -- null for shared daily picks
  result TEXT, -- win | loss | push | pending
  settled_at TIMESTAMPTZ
);

CREATE TABLE performance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL,
  total_slips INT,
  wins INT,
  losses INT,
  pushes INT,
  roi NUMERIC,
  notes TEXT
);

-- Indexes
CREATE INDEX idx_slips_date ON slips(date);
CREATE INDEX idx_slips_user ON slips(user_id);
