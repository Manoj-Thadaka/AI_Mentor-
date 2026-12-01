import { Link, Outlet } from "react-router-dom";
import { getToken, setToken } from "../api/client";

export function Layout() {
  return (
    <div className="app-shell">
      <header>
        <Link to="/" className="brand">AI Mentor</Link>
        <nav aria-label="Main navigation">
          <Link to="/roles">Roles</Link>
          <Link to="/path/demo">Dashboard</Link>
          {getToken() ? (
            <button onClick={() => setToken(null)}>Sign out</button>
          ) : (
            <Link to="/login">Sign in</Link>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
