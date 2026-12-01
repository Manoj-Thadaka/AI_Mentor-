import type { AuthClaims } from "@ai-mentor/shared";

declare global {
  namespace Express {
    interface Request {
      claims?: AuthClaims;
    }
  }
}

export {};
