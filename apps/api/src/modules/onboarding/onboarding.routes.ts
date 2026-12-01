import { Router } from "express";
import { notImplemented } from "../../errors";
import { requireAuth } from "../../middleware/auth";
import { validateBody } from "../../middleware/validate";
import { onboardingSchema } from "./onboarding.schema";

export const onboardingRouter = Router();

onboardingRouter.use(requireAuth);

onboardingRouter.post("/form", validateBody(onboardingSchema), (_req, _res, next) => {
  next(notImplemented("Save onboarding form"));
});
onboardingRouter.get("/form", (_req, _res, next) => {
  next(notImplemented("Read onboarding form"));
});
onboardingRouter.put("/form", validateBody(onboardingSchema.partial()), (_req, _res, next) => {
  next(notImplemented("Update one onboarding step"));
});
