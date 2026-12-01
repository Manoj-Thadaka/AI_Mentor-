import { Router } from "express";
import { notImplemented } from "../../errors";
import { requireAuth } from "../../middleware/auth";

/** Login is reused from the existing system per SRS 2.2; wire it up when code is ported. */
export const authRouter = Router();

authRouter.post("/register", (_req, _res, next) => next(notImplemented("Registration")));
authRouter.post("/login", (_req, _res, next) => next(notImplemented("Login")));

authRouter.get("/me", requireAuth, (req, res) => {
  res.json({ user: req.claims });
});
