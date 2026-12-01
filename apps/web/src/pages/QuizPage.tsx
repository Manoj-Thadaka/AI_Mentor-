import { useParams } from "react-router-dom";

/** Ten questions per claimed skill; answer keys are never sent to the browser (FR-A09). */
export function QuizPage() {
  const { quizId } = useParams();
  return (
    <section className="card">
      <h1>Skill quiz</h1>
      <p className="hint">Quiz {quizId}: TODO render questions, progress and submit.</p>
      <ol className="steps">
        {Array.from({ length: 10 }, (_, i) => <li key={i}>Question {i + 1}</li>)}
      </ol>
      <button disabled>Submit answers</button>
    </section>
  );
}
