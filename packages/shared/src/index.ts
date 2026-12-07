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

/** One role skill on the dashboard (FR-B18). An unverified claim shows level 0. */
export interface DashboardSkill {
  skillKey: string;
  skillName: string;
  verifiedLevel: Level;
  /** Null for an undecided learner's Foundation skills, which have no role target. */
  targetLevel: Level | null;
  proven: boolean;
}

/** One path item on the dashboard, in path order. */
export interface DashboardPathItem {
  position: number;
  skillKey: string;
  skillName: string;
  /** Null on the Foundation path of an undecided learner. */
  gap: number | null;
  /** Every topic in the item's outline is done; false while there is no outline (FR-B19). */
  finished: boolean;
  topicsDone: number;
  /** Null until the item's outline is generated. */
  topicsTotal: number | null;
}

/** First unfinished topic of the first unfinished path item (FR-B19). */
export interface NextTopic {
  skillKey: string;
  skillName: string;
  /** Null when the item has no outline yet: opening the item generates it. */
  topic: string | null;
  topicNumber: number | null;
  topicCount: number | null;
}

/** GET /learning/dashboard and GET /path/:pathId (FR-B17 to FR-B20). */
export interface DashboardView {
  pathId: string | null;
  roleId: string | null;
  /** Target role name, or "Not sure yet" (FR-B17). */
  role: string;
  /** Link to the role ranking for an undecided learner, otherwise null (FR-B17). */
  roleRankingLink: string | null;
  skills: DashboardSkill[];
  items: DashboardPathItem[];
  /** Null when every path item is finished. */
  nextTopic: NextTopic | null;
  /** 0 to 100, rounded down; null without a role (FR-B20). */
  percentComplete: number | null;
}

/** GET /path: one entry per path of the learner, newest first. */
export interface PathSummary {
  pathId: string;
  roleId: string;
  role: string;
  createdAt: string;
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
