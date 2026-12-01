import { useState } from "react";

/** Login is reused from the existing system (SRS 2.2); this screen is the port point. */
export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <section className="card">
      <h1>Sign in</h1>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          // TODO: POST /auth/login, store the JWT, redirect to /onboarding or dashboard.
        }}
      >
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        <button type="submit">Sign in</button>
        <button type="button" disabled title="Google sign-in is reused from the existing system">
          Continue with Google
        </button>
      </form>
      <p className="hint">New learners are sent to the onboarding form (FR-A01).</p>
    </section>
  );
}
