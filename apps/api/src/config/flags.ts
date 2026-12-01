import fs from "node:fs";
import path from "node:path";
import type { FeatureFlags } from "@ai-mentor/shared";
import { env } from "./env";

const defaults: FeatureFlags = {
  video: false,
  voice: false,
  catalog: false,
  payments: false,
  liveDoubts: false,
  lessonRegenerate: false,
};

let cached: FeatureFlags | null = null;

/**
 * Phase 1 keeps video, voice, catalog and payments switched off (IF-10, OD-7).
 * Disabled pages and routes must be unreachable and return 404.
 */
export function getFlags(): FeatureFlags {
  if (cached) return cached;
  try {
    const raw = fs.readFileSync(env.featureFlagsPath, "utf8");
    cached = { ...defaults, ...(JSON.parse(raw) as Partial<FeatureFlags>) };
  } catch {
    cached = defaults;
  }
  return cached;
}

export function isEnabled(flag: keyof FeatureFlags): boolean {
  return getFlags()[flag];
}

export function reloadFlags(): FeatureFlags {
  cached = null;
  return getFlags();
}

export const flagsFilePath = path.join(env.repoRoot, "config", "feature-flags.json");
