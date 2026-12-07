import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { formatApiError } from "../api/client";
import { GoogleAuthButton } from "../components/GoogleAuthButton";
import { useAuth } from "../hooks/useAuth";
import { resolvePostAuthPath, validateStrongPassword } from "../lib/authFlow";
import { isFirebaseConfigured } from "../lib/firebase";

export function RegisterPage() {
  const { isAuthenticated, isCheckingSession, registerWithEmail, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = (location.state as { from?: string } | null)?.from;

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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

    const passwordError = validateStrongPassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting("email");
    try {
      const response = await registerWithEmail({
        firstName: firstName.trim() || undefined,
        lastName: lastName.trim() || undefined,
        email: email.trim(),
        password,
      });
      navigate(resolvePostAuthPath(response, fromPath), { replace: true });
    } catch (err) {
      setError(formatApiError(err, "Registration failed. Please try again."));
    } finally {
      setSubmitting(null);
    }
  }

  async function handleGoogleSignUp() {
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
        <h1>Create account</h1>
        <p>Start your personalized learning path.</p>
      </div>

      {error ? (
        <div className="alert-error" role="alert">
          {error}
        </div>
      ) : null}

      <form onSubmit={(event) => void handleSubmit(event)}>
        <div className="auth-row">
          <label>
            First name
            <input
              type="text"
              autoComplete="given-name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Jane"
              disabled={submitting !== null}
            />
          </label>
          <label>
            Last name
            <input
              type="text"
              autoComplete="family-name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Doe"
              disabled={submitting !== null}
            />
          </label>
        </div>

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
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={submitting !== null}
          />
          <span className="field-hint">
            At least 8 characters with uppercase, lowercase, a number, and a special character.
          </span>
        </label>

        <label>
          Confirm password
          <input
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            disabled={submitting !== null}
          />
        </label>

        <button type="submit" disabled={submitting !== null}>
          {submitting === "email" ? "Creating account..." : "Create account"}
        </button>
      </form>

      <div className="auth-divider">or</div>

      <GoogleAuthButton
        loading={submitting === "google"}
        disabled={submitting === "email"}
        onClick={() => void handleGoogleSignUp()}
      />

      {!isFirebaseConfigured() ? (
        <p className="field-hint">
          Google sign-in requires Firebase web keys (<code>VITE_FIREBASE_*</code>) in <code>.env</code>.
        </p>
      ) : null}

      <p className="auth-switch">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </section>
  );
}
