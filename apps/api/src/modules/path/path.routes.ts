import { Router } from "express";
import { notImplemented } from "../../errors";
import { requireAuth } from "../../middleware/auth";
import { aiLimit } from "../../middleware/aiLimit";
import { listPathsHandler, pathDashboardHandler } from "../dashboard/dashboard.routes";

export const pathRouter = Router();

pathRouter.use(requireAuth);

pathRouter.post("/generate", (_req, _res, next) => next(notImplemented("Build learning path")));
pathRouter.get("/", listPathsHandler);
pathRouter.get("/:pathId", pathDashboardHandler);

pathRouter.get("/:pathId/items/:itemId/outline", aiLimit, (_req, _res, next) => {
  next(notImplemented("Get or generate topic outline"));
});
pathRouter.get("/:pathId/lessons/:lessonId", aiLimit, (_req, _res, next) => {
  next(notImplemented("Get or generate lesson"));
});
pathRouter.get("/:pathId/lessons/:lessonId/check", aiLimit, (_req, _res, next) => {
  next(notImplemented("Generate lesson check"));
});
pathRouter.post("/:pathId/lessons/:lessonId/check", (_req, _res, next) => {
  next(notImplemented("Score lesson check"));
});
