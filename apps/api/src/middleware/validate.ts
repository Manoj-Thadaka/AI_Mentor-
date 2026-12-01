import type { NextFunction, Request, Response } from "express";
import type { ZodTypeAny } from "zod";

/** Parse and validate req.body with a Zod schema before a handler runs. */
export function validateBody(schema: ZodTypeAny) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      next(result.error);
      return;
    }
    res.locals.body = result.data;
    next();
  };
}
