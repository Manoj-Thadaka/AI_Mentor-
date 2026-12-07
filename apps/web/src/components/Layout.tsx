import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export function Layout() {
  const { isAuthenticated, user, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="app-shell">
      <header>
        <Link to="/" className="brand">AI Mentor</Link>
        <nav aria-label="Main navigation">
          <Link to="/roles">Roles</Link>
          <Link to="/path/demo">Dashboard</Link>
          {isAuthenticated ? (
            <>
              {user?.email ? <span className="user-badge">{user.name || user.email}</span> : null}
              <button
                type="button"
                onClick={() => {
                  signOut();
                  navigate("/login", { replace: true });
                }}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Sign in</Link>
              <Link to="/register" className="nav-cta">Sign up</Link>
            </>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
