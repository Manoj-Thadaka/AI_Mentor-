import type { ReactNode } from "react";

interface AsyncStateProps {
  loading: boolean;
  error: unknown;
  empty?: boolean;
  children: ReactNode;
  onRetry?: () => void;
}

/** Every screen supports Loading, Empty, Error (with retry) and Success (IF-01). */
export function AsyncState({ loading, error, empty, children, onRetry }: AsyncStateProps) {
  if (loading) return <p role="status">Loading…</p>;
  if (error) {
    return (
      <div role="alert">
        <p>{error instanceof Error ? error.message : "Something went wrong."}</p>
        {onRetry && <button onClick={onRetry}>Try again</button>}
      </div>
    );
  }
  if (empty) return <p>No data yet.</p>;
  return <>{children}</>;
}
