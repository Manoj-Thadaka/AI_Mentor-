import { Router } from "express";
import { notImplemented } from "../../errors";
import { requireAuth } from "../../middleware/auth";
import { aiRateLimit } from "../../middleware/rateLimit";

export const quizRouter = Router();

quizRouter.use(requireAuth);

quizRouter.post("/generate", aiRateLimit, (_req, _res, next) => {
  next(notImplemented("Generate skill quiz"));
});
quizRouter.post("/:quizId/submit", (_req, _res, next) => {
  next(notImplemented("Score quiz on the server"));
});
quizRouter.get("/:quizId/result", (_req, _res, next) => {
  next(notImplemented("Read quiz result"));
});
