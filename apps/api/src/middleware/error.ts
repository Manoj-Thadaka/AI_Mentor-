import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { ApiError } from "../errors";

export function notFoundHandler(req: Request, _res: Response, next: NextFunction): void {
  next(new ApiError(404, "NOT_FOUND", `No route for ${req.method} ${req.path}`));
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof ApiError) {
    res.status(err.status).json(err.toBody());
    return;
  }

  if (err instanceof ZodError) {
    const body = new ApiError(
      400,
      "VALIDATION_ERROR",
      "Request validation failed",
      err.issues,
    );
    res.status(body.status).json(body.toBody());
    return;
  }

  console.error("[api] unhandled error", err);
  const body = new ApiError(500, "INTERNAL_ERROR", "Unexpected server error");
  res.status(500).json(body.toBody());
}
