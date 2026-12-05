import path from "node:path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve(__dirname, "../../../../.env") });

const repoRoot = path.resolve(__dirname, "../../../..");

export const env = {
  port: Number(process.env.PORT ?? 4000),
  databaseUrl:
    process.env.DATABASE_URL ??
    "postgres://ai_mentor:ai_mentor@localhost:5432/ai_mentor",
  redisUrl: process.env.REDIS_URL ?? "redis://localhost:6379",
  jwtSecret: process.env.JWT_SECRET ?? "dev-only-secret-change-me",
  aiServiceUrl: process.env.AI_SERVICE_URL ?? "http://localhost:8000",
  /** Same variable and default as the AI service; part of every outline and lesson cache key (DT-04, DT-05). */
  promptVersion: process.env.PROMPT_VERSION ?? "v1",
  featureFlagsPath:
    process.env.FEATURE_FLAGS_PATH ??
    path.join(repoRoot, "config", "feature-flags.json"),
  repoRoot,
};
