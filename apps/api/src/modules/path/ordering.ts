import type { Level, PathItem, RoleSkill } from "@ai-mentor/shared";
import type { VerifiedLevels } from "../roles/fit";

/** gap = target - verified, only when positive (FR-B01). Unverified counts as 0 (FR-B02). */
export function gapFor(targetLevel: Level, verifiedLevel: Level | null): number {
  return Math.max(0, targetLevel - (verifiedLevel ?? 0));
}

function reasonFor(item: Pick<PathItem, "skillKey" | "gap" | "targetLevel">): string {
  return `${item.skillKey}: reach level ${item.targetLevel} (gap ${item.gap})`;
}

/**
 * Path order (FR-B07): unmet prerequisites first, then importance high to low,
 * then gap large to small, then skill key A to Z. Stages are validated but do not sort
 * (OD-10). No AI call (FR-B08).
 */
export function orderPathItems(roleSkills: RoleSkill[], verified: VerifiedLevels): PathItem[] {
  const remaining = roleSkills.map((skill) => ({
    skillKey: skill.skillKey,
    gap: gapFor(skill.targetLevel, verified[skill.skillKey] ?? null),
    targetLevel: skill.targetLevel,
    verifiedLevel: (verified[skill.skillKey] ?? 0) as Level,
    importance: skill.importance,
    stage: skill.stage,
    prerequisites: skill.prerequisites,
  }));

  const placed = new Set<string>();
  const result: PathItem[] = [];

  while (remaining.length > 0) {
    const ready = remaining.filter((item) =>
      item.prerequisites.every((p) => placed.has(p)),
    );
    if (ready.length === 0) break; // cycle: seed validation rejects these at load time

    ready.sort(
      (a, b) =>
        b.importance - a.importance ||
        b.gap - a.gap ||
        a.skillKey.localeCompare(b.skillKey),
    );
    const next = ready[0];
    result.push({ ...next, reason: reasonFor(next) });
    placed.add(next.skillKey);
    remaining.splice(remaining.indexOf(next), 1);
  }

  return result;
}
