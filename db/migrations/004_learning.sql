-- Deterministic path and topic progress (FR-B05 to FR-B10).
CREATE TABLE learning_path (
  path_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  role_id uuid NOT NULL REFERENCES roles(role_id) ON DELETE RESTRICT,
  progress integer NOT NULL DEFAULT 0 CHECK (progress BETWEEN 0 AND 100),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE topic_progress (
  progress_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  path_id uuid NOT NULL REFERENCES learning_path(path_id) ON DELETE CASCADE,
  topic text NOT NULL,
  done boolean NOT NULL DEFAULT false,
  UNIQUE (path_id, topic)
);

CREATE INDEX idx_learning_path_student ON learning_path(student_id);
CREATE INDEX idx_topic_progress_path ON topic_progress(path_id);

-- +down
DROP TABLE IF EXISTS topic_progress;
DROP TABLE IF EXISTS learning_path;
