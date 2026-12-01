-- Reference catalog: one seed file per role (DT-02).
CREATE TABLE skills (
  skill_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  skill_key text NOT NULL UNIQUE,
  skill_name text NOT NULL
);

CREATE TABLE roles (
  role_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role_name text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT ''
);

CREATE TABLE role_skills (
  role_id uuid NOT NULL REFERENCES roles(role_id) ON DELETE CASCADE,
  skill_id uuid NOT NULL REFERENCES skills(skill_id) ON DELETE CASCADE,
  target_level integer NOT NULL CHECK (target_level BETWEEN 0 AND 3),
  importance integer NOT NULL CHECK (importance BETWEEN 1 AND 3),
  stage integer NOT NULL CHECK (stage BETWEEN 1 AND 4),
  prerequisites text[] NOT NULL DEFAULT '{}',
  PRIMARY KEY (role_id, skill_id)
);

CREATE INDEX idx_role_skills_role ON role_skills(role_id);
CREATE INDEX idx_skills_key ON skills(skill_key);

-- +down
DROP TABLE IF EXISTS role_skills;
DROP TABLE IF EXISTS roles;
DROP TABLE IF EXISTS skills;
