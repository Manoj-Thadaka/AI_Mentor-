import { useParams } from "react-router-dom";
import { useDashboard } from "../api/queries";
import { AsyncState } from "../components/AsyncState";

/** Role, verified levels, next topic and percent complete (FR-B17–B20). */
export function DashboardPage() {
  const { pathId } = useParams();
  const { data, isPending, error, refetch } = useDashboard(pathId);

  return (
    <section className="card">
      <h1>Your learning path</h1>
      <AsyncState loading={isPending} error={error} onRetry={() => void refetch()}>
        <pre>{JSON.stringify(data ?? {}, null, 2)}</pre>
      </AsyncState>
      <p className="hint">TODO: render ordered path items with reasons and the next topic.</p>
    </section>
  );
}
