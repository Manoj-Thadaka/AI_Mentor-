import type { Level, Role, RoleSkill } from "@ai-mentor/shared";

export type VerifiedLevels = Record<string, Level | null>;

/** Importance-weighted role fit, 0-100 (FR-B12, deterministic, no AI call). */
export function computeFit(verified: VerifiedLevels, roleSkills: RoleSkill[]): number {
  const denominator = roleSkills.reduce((sum, s) => sum + s.importance * s.targetLevel, 0);
  if (denominator === 0) return 0;
  const achieved = roleSkills.reduce(
    (sum, s) => sum + s.importance * Math.min(verified[s.skillKey] ?? 0, s.targetLevel),
    0,
  );
  return Math.round((100 * achieved) / denominator);
}

export interface RoleSuggestion {
  roleId: string;
  title: string;
  fitPercent: number;
}

export function rankRoles(
  verified: VerifiedLevels,
  roles: Array<{ role: Role; skills: RoleSkill[] }>,
): RoleSuggestion[] {
  return roles
    .map(({ role, skills }) => ({
      roleId: role.roleId,
      title: role.roleName,
      fitPercent: computeFit(verified, skills),
    }))
    .sort((a, b) => b.fitPercent - a.fitPercent || a.title.localeCompare(b.title));
}
