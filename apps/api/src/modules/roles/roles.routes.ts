import { Router } from "express";
import { loadRoleSeeds } from "../../db/seed";
import { notImplemented } from "../../errors";
import { requireAuth } from "../../middleware/auth";

export const rolesRouter = Router();

rolesRouter.use(requireAuth);

/** Roles are data: one JSON seed file per role, loaded without code changes (FR-A04). */
rolesRouter.get("/", (_req, res) => {
  const roles = loadRoleSeeds().map(({ role, skills }) => ({
    roleId: role.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    roleName: role,
    description: `${skills.length} skills`,
    skills,
  }));
  res.json({ roles });
});

rolesRouter.post("/suggest", (_req, _res, next) => next(notImplemented("Role fit suggestions")));
rolesRouter.post("/select", (_req, _res, next) => next(notImplemented("Select role")));
