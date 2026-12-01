import type { Level, RoleSkill } from "@ai-mentor/shared";
import { describe, expect, it } from "vitest";
import { gapFor, orderPathItems } from "../modules/path/ordering";

const skills: RoleSkill[] = [
  { skillKey: "docker", targetLevel: 3, importance: 3, stage: 2, prerequisites: ["linux"] },
  { skillKey: "linux", targetLevel: 2, importance: 3, stage: 1, prerequisites: [] },
  { skillKey: "python", targetLevel: 2, importance: 2, stage: 1, prerequisites: [] },
];

describe("gap and path ordering (FR-B01, FR-B07)", () => {
  it("counts an unverified skill as level 0", () => {
    expect(gapFor(3 as Level, null)).toBe(3);
    expect(gapFor(2 as Level, 1)).toBe(1);
    expect(gapFor(2 as Level, 3)).toBe(0);
  });

  it("places prerequisites before dependants", () => {
    const items = orderPathItems(skills, {});
    expect(items.map((i) => i.skillKey)).toEqual(["linux", "docker", "python"]);
  });

  it("sorts ready items by importance, then gap, then key", () => {
    const flat: RoleSkill[] = [
      { skillKey: "a", targetLevel: 3, importance: 2, stage: 1, prerequisites: [] },
      { skillKey: "b", targetLevel: 1, importance: 2, stage: 1, prerequisites: [] },
      { skillKey: "c", targetLevel: 2, importance: 3, stage: 1, prerequisites: [] },
    ];
    const items = orderPathItems(flat, {});
    expect(items.map((i) => i.skillKey)).toEqual(["c", "a", "b"]);
    expect(items[0].reason).toContain("c");
  });

  it("never places an item before an unmet prerequisite even if its gap is larger", () => {
    const items = orderPathItems(skills, { linux: 1 });
    expect(items.map((i) => i.skillKey)).toEqual(["linux", "docker", "python"]);
  });
});
