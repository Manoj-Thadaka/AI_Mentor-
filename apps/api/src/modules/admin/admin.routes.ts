import { Router } from "express";
import { getFlags } from "../../config/flags";
import { notImplemented } from "../../errors";
import { requireAuth } from "../../middleware/auth";

export const adminRouter = Router();

adminRouter.use(requireAuth);

adminRouter.get("/flags", (_req, res) => {
  res.json({ flags: getFlags() });
});

adminRouter.get("/roles", (_req, _res, next) => next(notImplemented("Admin role seeds")));
adminRouter.get("/audit", (_req, _res, next) => next(notImplemented("Audit views")));
adminRouter.put("/prompts", (_req, _res, next) => next(notImplemented("Prompt configuration")));
