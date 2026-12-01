import { useQuery } from "@tanstack/react-query";
import type { Role } from "@ai-mentor/shared";
import { apiFetch } from "./client";

export interface RoleWithSkills extends Role {
  skills: Array<{
    skillKey: string;
    targetLevel: number;
    importance: number;
    stage: number;
    prerequisites: string[];
  }>;
}

export function useRoles() {
  return useQuery({
    queryKey: ["roles"],
    queryFn: () => apiFetch<{ roles: RoleWithSkills[] }>("/roles"),
  });
}

export function useDashboard(pathId: string | undefined) {
  return useQuery({
    queryKey: ["dashboard", pathId],
    queryFn: () => apiFetch<Record<string, unknown>>(`/path/${pathId}`),
    enabled: Boolean(pathId),
  });
}
