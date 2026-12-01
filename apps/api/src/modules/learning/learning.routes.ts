import { Router } from "express";
import { notImplemented } from "../../errors";
import { requireAuth } from "../../middleware/auth";

/** Grouped dashboard read model and progress routes (SRS 4.4, layer "learning content"). */
export const learningRouter = Router();

learningRouter.use(requireAuth);

learningRouter.get("/dashboard", (_req, _res, next) => {
  next(notImplemented("Dashboard read model"));
});
learningRouter.post("/topics/:progressId/complete", (_req, _res, next) => {
  next(notImplemented("Mark topic done"));
});
