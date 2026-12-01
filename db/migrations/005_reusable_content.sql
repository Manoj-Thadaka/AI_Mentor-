-- Reusable AI content. Intentionally no FKs: shared across learners, found by cache key.
CREATE TABLE topic_outlines (
  outline_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  skill_key text NOT NULL,
  verified_level integer NOT NULL CHECK (verified_level BETWEEN 0 AND 3),
  topics jsonb NOT NULL,
  prompt_version text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (skill_key, verified_level, prompt_version)
);

CREATE TABLE lessons (
  lesson_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  skill_key text NOT NULL,
  topic text NOT NULL,
  verified_level integer NOT NULL CHECK (verified_level BETWEEN 0 AND 3),
  content jsonb NOT NULL,
  prompt_version text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (skill_key, topic, verified_level, prompt_version)
);

CREATE INDEX idx_outline_lookup ON topic_outlines(skill_key, verified_level, prompt_version);
CREATE INDEX idx_lesson_lookup ON lessons(skill_key, topic, verified_level, prompt_version);

-- +down
DROP TABLE IF EXISTS lessons;
DROP TABLE IF EXISTS topic_outlines;
