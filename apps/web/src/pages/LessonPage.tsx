import { useParams } from "react-router-dom";

/** Five-part lesson plus a five-question check (FR-B23–B31, IF-01). */
const parts = ["Objectives", "Explanation", "Code examples", "Practice", "Summary"];

export function LessonPage() {
  const { lessonId } = useParams();
  return (
    <section className="card">
      <h1>Lesson</h1>
      <p className="hint">Lesson {lessonId}: TODO load from GET /path/:pathId/lessons/:lessonId.</p>
      {parts.map((part) => (
        <article key={part}>
          <h2>{part}</h2>
          <p className="placeholder">Content appears here once the AI service is wired up.</p>
        </article>
      ))}
      <h2>Lesson check</h2>
      <button disabled>Start 5-question check</button>
    </section>
  );
}
