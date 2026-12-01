import type { GenerationContext, GenerationTask } from "@ai-mentor/shared";
import { env } from "../config/env";
import { unprocessable, unavailable } from "../errors";

/** Thin client for the Python AI service. Never sends personal data (AI-17). */
export async function generate<T>(task: GenerationTask, context: GenerationContext): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${env.aiServiceUrl}/generate/${task}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(context),
      signal: AbortSignal.timeout(60_000),
    });
  } catch {
    throw unavailable();
  }

  const payload = (await response.json()) as T & { error?: { message?: string } };
  if (!response.ok) {
    if (response.status === 422) throw unprocessable(payload.error?.message ?? "Invalid AI output");
    throw unavailable(payload.error?.message ?? "AI service unavailable");
  }
  return payload;
}
