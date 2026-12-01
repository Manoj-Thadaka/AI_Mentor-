import { useRoles } from "../api/queries";
import { AsyncState } from "../components/AsyncState";

/** "Not sure yet" learners see roles ranked by fit (FR-B11–B16). */
export function RolesPage() {
  const { data, isPending, error, refetch } = useRoles();

  return (
    <section className="card">
      <h1>Choose a career direction</h1>
      <AsyncState
        loading={isPending}
        error={error}
        empty={data?.roles.length === 0}
        onRetry={() => void refetch()}
      >
        <ul className="role-list">
          {data?.roles.map((role) => (
            <li key={role.roleId}>
              <strong>{role.roleName}</strong>
              <span>{role.skills.length} skills</span>
            </li>
          ))}
        </ul>
      </AsyncState>
      <p className="hint">Fit suggestions are computed by code — no AI call (FR-B16).</p>
    </section>
  );
}
