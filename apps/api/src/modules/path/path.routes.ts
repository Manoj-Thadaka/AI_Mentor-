import { Router } from "express";
import { notImplemented } from "../../errors";
import { requireAuth } from "../../middleware/auth";
import { aiRateLimit } from "../../middleware/rateLimit";
import { listPathsHandler, pathDashboardHandler } from "../dashboard/dashboard.routes";

export const pathRouter = Router();

pathRouter.use(requireAuth);

pathRouter.post("/generate", (_req, _res, next) => next(notImplemented("Build learning path")));
pathRouter.get("/", listPathsHandler);
pathRouter.get("/:pathId", pathDashboardHandler);

pathRouter.get("/:pathId/items/:itemId/outline", aiRateLimit, (_req, _res, next) => {
  next(notImplemented("Get or generate topic outline"));
});
pathRouter.get("/:pathId/lessons/:lessonId", aiRateLimit, (_req, _res, next) => {
  next(notImplemented("Get or generate lesson"));
});
pathRouter.get("/:pathId/lessons/:lessonId/check", aiRateLimit, (_req, _res, next) => {
  next(notImplemented("Generate lesson check"));
});
pathRouter.post("/:pathId/lessons/:lessonId/check", (_req, _res, next) => {
  next(notImplemented("Score lesson check"));
});
