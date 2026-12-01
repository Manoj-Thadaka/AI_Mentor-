-- Proposed operational additions from the production architecture diagram.
-- These are NOT part of the original 12-table SRS schema and are additive only.
CREATE TABLE ai_generation_logs (
  log_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid,
  task text NOT NULL,
  skill_key text NOT NULL,
  provider text NOT NULL,
  prompt_version text NOT NULL,
  retry_count integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE ai_quota_events (
  event_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL,
  occurred_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE audit_logs (
  audit_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid,
  action text NOT NULL,
  resource text NOT NULL,
  metadata jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE prompt_registry (
  prompt_key text PRIMARY KEY,
  prompt_version text NOT NULL,
  body text NOT NULL,
  active boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE feature_flag_overrides (
  flag_key text PRIMARY KEY,
  enabled boolean NOT NULL,
  updated_by uuid,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE idempotency_records (
  idempotency_key text PRIMARY KEY,
  student_id uuid NOT NULL,
  response jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_ai_logs_student ON ai_generation_logs(student_id);
CREATE INDEX idx_quota_student ON ai_quota_events(student_id, occurred_at);
CREATE INDEX idx_audit_actor ON audit_logs(actor_id);

-- +down
DROP TABLE IF EXISTS idempotency_records;
DROP TABLE IF EXISTS feature_flag_overrides;
DROP TABLE IF EXISTS prompt_registry;
DROP TABLE IF EXISTS audit_logs;
DROP TABLE IF EXISTS ai_quota_events;
DROP TABLE IF EXISTS ai_generation_logs;
