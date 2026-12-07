import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { formatApiError } from "../api/client";
import { GoogleAuthButton } from "../components/GoogleAuthButton";
import { useAuth } from "../hooks/useAuth";
import { resolvePostAuthPath } from "../lib/authFlow";
import { isFirebaseConfigured } from "../lib/firebase";

/** Sign in with email/password or Google (SRS 2.2, FR-A01). */
export function LoginPage() {
  const { isAuthenticated, isCheckingSession, signInWithEmail, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = (location.state as { from?: string } | null)?.from;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<"email" | "google" | null>(null);

  if (isCheckingSession) {
    return (
      <section className="card auth-card" role="status" aria-live="polite">
        Checking your session...
      </section>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/roles" replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting("email");
    try {
      const response = await signInWithEmail({ email: email.trim(), password });
      navigate(resolvePostAuthPath(response, fromPath), { replace: true });
    } catch (err) {
      setError(formatApiError(err, "Unable to sign in. Please check your credentials."));
    } finally {
      setSubmitting(null);
    }
  }

  async function handleGoogleLogin() {
    setError(null);
    setSubmitting("google");
    try {
      const response = await signInWithGoogle();
      navigate(resolvePostAuthPath(response, fromPath), { replace: true });
    } catch (err) {
      setError(formatApiError(err, "Google sign-in failed. Please try again."));
    } finally {
      setSubmitting(null);
    }
  }

  return (
    <section className="card auth-card">
      <div className="auth-header">
        <h1>Sign in</h1>
        <p>Welcome back to AI Mentor.</p>
      </div>

      {error ? (
        <div className="alert-error" role="alert">
          {error}
        </div>
      ) : null}

      <form onSubmit={(event) => void handleSubmit(event)}>
        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            disabled={submitting !== null}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={submitting !== null}
          />
        </label>
        <button type="submit" disabled={submitting !== null}>
          {submitting === "email" ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <div className="auth-divider">or</div>

      <GoogleAuthButton
        loading={submitting === "google"}
        disabled={submitting === "email"}
        onClick={() => void handleGoogleLogin()}
      />

      {!isFirebaseConfigured() ? (
        <p className="field-hint">
          Google sign-in requires Firebase web keys (<code>VITE_FIREBASE_*</code>) in <code>.env</code>.
        </p>
      ) : null}

      <p className="auth-switch">
        New to AI Mentor? <Link to="/register">Create an account</Link>
      </p>
      <p className="hint">New learners are sent to the onboarding form (FR-A01).</p>
    </section>
  );
}
