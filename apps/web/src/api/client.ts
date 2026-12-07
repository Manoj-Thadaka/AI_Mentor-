import type { ApiErrorBody } from "@ai-mentor/shared";

const baseUrl = (import.meta.env.VITE_API_URL as string | undefined) ?? "/api/v1";
const TOKEN_KEY = "ai-mentor.token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null): void {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export class ApiClientError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly details: unknown[] = [],
  ) {
    super(message);
  }
}

/** Format user-facing message, surfacing first Zod issue detail when available. */
export function formatApiError(error: unknown, fallback = "Something went wrong. Please try again."): string {
  if (error instanceof ApiClientError) {
    if (error.code === "VALIDATION_ERROR" && error.details.length > 0) {
      const first = error.details[0] as { message?: unknown } | undefined;
      if (typeof first?.message === "string" && first.message.trim()) {
        return first.message;
      }
    }
    return error.message;
  }
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }
  return fallback;
}

/** Fetch wrapper enforcing the standard error contract (SRS 6.6). */
export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as ApiErrorBody | null;
    throw new ApiClientError(
      response.status,
      body?.error.code ?? "UNKNOWN_ERROR",
      body?.error.message ?? `Request failed with ${response.status}`,
      body?.error.details ?? [],
    );
  }
  return (await response.json()) as T;
}
