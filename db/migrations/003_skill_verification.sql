-- Skill verification: quiz answers stay on the server (DT-08).
CREATE TABLE student_skills (
  student_id uuid NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  skill_id uuid NOT NULL REFERENCES skills(skill_id) ON DELETE CASCADE,
  declared_level integer CHECK (declared_level BETWEEN 0 AND 3),
  verified_level integer CHECK (verified_level BETWEEN 0 AND 3),
  PRIMARY KEY (student_id, skill_id)
);

CREATE TABLE quiz_results (
  quiz_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  skill_id uuid NOT NULL REFERENCES skills(skill_id) ON DELETE CASCADE,
  score integer NOT NULL CHECK (score BETWEEN 0 AND 10),
  verified_level integer CHECK (verified_level BETWEEN 0 AND 3),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE quiz_questions (
  question_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id uuid NOT NULL REFERENCES quiz_results(quiz_id) ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('skill_quiz', 'lesson_check')),
  prompt text NOT NULL,
  options jsonb NOT NULL,
  correct_option integer NOT NULL CHECK (correct_option BETWEEN 0 AND 3),
  explanation text NOT NULL DEFAULT ''
);

CREATE INDEX idx_quiz_results_student ON quiz_results(student_id);
CREATE INDEX idx_quiz_questions_quiz ON quiz_questions(quiz_id);

-- +down
DROP TABLE IF EXISTS quiz_questions;
DROP TABLE IF EXISTS quiz_results;
DROP TABLE IF EXISTS student_skills;
