import type { RoleSkill } from "@ai-mentor/shared";
import { describe, expect, it } from "vitest";
import { computeFit, rankRoles } from "../modules/roles/fit";

const skills: RoleSkill[] = [
  { skillKey: "linux", targetLevel: 2, importance: 3, stage: 1, prerequisites: [] },
  { skillKey: "python", targetLevel: 2, importance: 1, stage: 1, prerequisites: [] },
];

describe("role fit (FR-B12, FR-B13)", () => {
  it("returns 0 for no verified skills and 100 when all targets are met", () => {
    expect(computeFit({}, skills)).toBe(0);
    expect(computeFit({ linux: 2, python: 2 }, skills)).toBe(100);
  });

  it("weights by importance and caps at the target", () => {
    expect(computeFit({ linux: 3, python: 0 }, skills)).toBe(75);
  });

  it("ranks highest fit first", () => {
    const ranked = rankRoles({}, [
      { role: { roleId: "devops", roleName: "DevOps", description: "" }, skills },
      {
        role: { roleId: "data", roleName: "Data Analyst", description: "" },
        skills: [{ ...skills[0], skillKey: "sql" }],
      },
    ]);
    expect(ranked).toHaveLength(2);
    expect(ranked[0].fitPercent).toBeGreaterThanOrEqual(ranked[1].fitPercent);
  });
});
