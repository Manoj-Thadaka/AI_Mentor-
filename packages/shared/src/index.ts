/** Shared Phase 1 domain types. Requirement IDs refer to the SRS v1.0. */

export type Level = 0 | 1 | 2 | 3;

export interface AuthClaims {
  sub: string;
  email: string;
  role: "learner" | "admin";
}

export interface User {
  userId: string;
  email: string;
  loginProvider: "email" | "google";
}

/** Student_Profile (FR-A02, DT-01). */
export interface StudentProfile {
  profileId: string;
  userId: string;
  qualification: string;
  studyYear: number;
  targetRole: string | "not_sure";
  languagesAndTools: string[];
  syllabusSubjects: string[];
  formProgress: number;
}

export interface Skill {
  skillId: string;
  skillKey: string;
  skillName: string;
}

export interface Role {
  roleId: string;
  roleName: string;
  description: string;
}

/** Role_Skills row, also the shape of one entry in a role seed file. */
export interface RoleSkill {
  skillKey: string;
  targetLevel: Level;
  importance: 1 | 2 | 3;
  stage: 1 | 2 | 3 | 4;
  prerequisites: string[];
}

export interface StudentSkill {
  studentId: string;
  skillKey: string;
  declaredLevel: Level;
  verifiedLevel: Level | null;
}

export interface QuizQuestion {
  questionId: string;
  kind: "skill_quiz" | "lesson_check";
  prompt: string;
  options: string[];
}

export interface QuizResult {
  quizId: string;
  studentId: string;
  skillKey: string;
  score: number | null;
  verifiedLevel: Level | null;
}

export interface TopicProgress {
  progressId: string;
  pathId: string;
  skillKey: string;
  topic: string;
  topicOrder: number;
  done: boolean;
}

export interface PathItem {
  skillKey: string;
  gap: number;
  targetLevel: Level;
  verifiedLevel: Level;
  importance: 1 | 2 | 3;
  stage: 1 | 2 | 3 | 4;
  prerequisites: string[];
  reason: string;
}

export interface LearningPath {
  pathId: string;
  studentId: string;
  roleId: string;
  progress: number;
  items: PathItem[];
}

export interface TopicOutline {
  outlineId: string;
  skillKey: string;
  verifiedLevel: Level;
  topics: string[];
  promptVersion: string;
}

export interface Lesson {
  lessonId: string;
  skillKey: string;
  topic: string;
  verifiedLevel: Level;
  content: {
    objectives: string;
    explanation: string;
    codeExamples: string;
    practice: string;
    summary: string;
  };
  promptVersion: string;
}

export interface ApiErrorBody {
  success: false;
  error: {
    code: string;
    message: string;
    details: unknown[];
  };
}

export interface FeatureFlags {
  video: boolean;
  voice: boolean;
  catalog: boolean;
  payments: boolean;
  liveDoubts: boolean;
  lessonRegenerate: boolean;
}

export type GenerationTask = "quiz" | "retest" | "outline" | "lesson" | "lesson_check";

/** Only non-personal context is ever sent to the AI service (AI-17). */
export interface GenerationContext {
  task: GenerationTask;
  skillKey: string;
  level: Level;
  topic?: string;
  promptVersion: string;
}
