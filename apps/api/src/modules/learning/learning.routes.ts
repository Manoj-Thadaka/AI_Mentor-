import { Router } from "express";
import { notImplemented } from "../../errors";
import { requireAuth } from "../../middleware/auth";
import { dashboardHandler } from "../dashboard/dashboard.routes";

/** Grouped dashboard read model and progress routes (SRS 4.4, layer "learning content"). */
export const learningRouter = Router();

learningRouter.use(requireAuth);

learningRouter.get("/dashboard", dashboardHandler);
learningRouter.post("/topics/:progressId/complete", (_req, _res, next) => {
  next(notImplemented("Mark topic done"));
});
