-- Phase 1: identity tables (DT-01). Additive and reversible.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE users (
  user_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  login_provider text NOT NULL CHECK (login_provider IN ('email', 'google')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE student_profile (
  profile_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  qualification text NOT NULL,
  study_year integer NOT NULL CHECK (study_year > 0),
  languages text[] NOT NULL DEFAULT '{}',
  syllabus_subjects text[] NOT NULL DEFAULT '{}',
  form_progress integer NOT NULL DEFAULT 0 CHECK (form_progress BETWEEN 0 AND 100),
  UNIQUE (user_id)
);

CREATE INDEX idx_student_profile_user ON student_profile(user_id);

-- +down
DROP TABLE IF EXISTS student_profile;
DROP TABLE IF EXISTS users;
