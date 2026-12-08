
import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiFetch, ApiClientError } from "../api/client";
import { useDashboard } from "../api/queries";
import { AsyncState } from "../components/AsyncState";
import { ArrowRight, Book, Check, Spark } from "../components/Icons";
import { TutorCard } from "../components/TutorCard";

interface Lesson {
  lessonId: string;
  skillKey: string;
  topic: string;
  verifiedLevel: number;
  content: {
    objectives: string;
    explanation: string;
    codeExamples: string;
    practice: string;
    summary: string;
  };
  promptVersion: string;
}

interface CheckDelivery {
  quizId: string;
  questions: Array<{
    questionId: string;
    prompt: string;
    options: string[];
  }>;
}

interface Outcome {
  score: number;
  questionCount: number;
  passed: boolean;
}

const parts: Array<[keyof Lesson["content"], string, string]> = [
  ["objectives", "01", "Learning objectives"],
  ["explanation", "02", "Explanation"],
  ["codeExamples", "03", "Code examples"],
  ["practice", "04", "Practice"],
  ["summary", "05", "Key takeaways"],
];

export function LessonPage() {
  const { pathId, lessonId } = useParams();
  const [params] = useSearchParams();
  const topic = params.get("topic") ?? undefined;

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [errorText, setErrorText] = useState("");
  const [check, setCheck] = useState<CheckDelivery | null>(null);
  const [note, setNote] = useState(() => localStorage.getItem(`note:${lessonId}`) ?? "");
  const [bookmarked, setBookmarked] = useState(
    () => localStorage.getItem(`bookmark:${lessonId}`) === "1",
  );

  const dash = useDashboard(pathId);
  const lessonUrl = `/path/${pathId}/lessons/${encodeURIComponent(lessonId ?? "")}${topic ? `?topic=${encodeURIComponent(topic)}` : ""}`;

  const lessonQuery = useQuery({
    queryKey: ["lesson", pathId, lessonId, topic],
    queryFn: () => apiFetch<Lesson>(lessonUrl),
  });

  useEffect(() => {
    setNote(localStorage.getItem(`note:${lessonId}`) ?? "");
    setBookmarked(localStorage.getItem(`bookmark:${lessonId}`) === "1");
    setAnswers({});
    setCheck(null);
    setErrorText("");
  }, [lessonId]);

  useEffect(() => {
    localStorage.setItem(`note:${lessonId}`, note);
  }, [note, lessonId]);

  useEffect(() => {
    localStorage.setItem(`bookmark:${lessonId}`, bookmarked ? "1" : "0");
  }, [bookmarked, lessonId]);

  const startCheck = useMutation({
    mutationFn: () =>
      apiFetch<CheckDelivery>(
        `/path/${pathId}/lessons/${encodeURIComponent(lessonId ?? "")}/check`,
        {
          method: "POST",
          body: JSON.stringify({ topic: lessonQuery.data!.topic }),
        },
      ),
    onSuccess: (delivery) => {
      setCheck(delivery);
      setAnswers({});
      setErrorText("");
    },
    onError: (cause) => {
      setErrorText(
        cause instanceof ApiClientError
          ? cause.message
          : "We couldn't start the check. Try again in a moment.",
      );
    },
  });

  const submitCheck = useMutation({
    mutationFn: () =>
      apiFetch<Outcome>(`/quiz/${check!.quizId}/submit`, {
        method: "POST",
        body: JSON.stringify({
          answers: Object.entries(answers).map(([questionId, selectedOption]) => ({
            questionId,
            selectedOption,
          })),
        }),
      }),
    onSuccess: () => setErrorText(""),
    onError: (cause) => {
      setErrorText(
        cause instanceof ApiClientError
          ? cause.message
          : "We couldn't score that. Try again in a moment.",
      );
    },
  });

  const complete = useMutation({
    mutationFn: () =>
      apiFetch("/learning/topics/complete", {
        method: "POST",
        body: JSON.stringify({ pathId, topic: lessonQuery.data!.topic }),
      }),
    onSuccess: () => void dash.refetch(),
    onError: (cause) => {
      setErrorText(
        cause instanceof ApiClientError
          ? cause.message
          : "We couldn't mark this topic done. Try again in a moment.",
      );
    },
  });

  const items = dash.data?.items ?? [];
  const index = items.findIndex((item) => item.skillKey === lessonId);
  const previous = index > 0 ? items[index - 1] : null;
  const next = index >= 0 && index < items.length - 1 ? items[index + 1] : null;
  const lessonHref = (skillKey: string) =>
    `/path/${pathId}/lessons/${encodeURIComponent(skillKey)}`;
  const answeredCount = Object.keys(answers).length;
  const lessonTitle = lessonQuery.data?.skillKey.replaceAll("_", " ") ?? "Lesson";

  return (
    <div className="page lesson-shell lesson-pro">
      <header className="lesson-pro__header">
        <div className="lesson-pro__heading">
          <div className="lesson-pro__breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <span aria-hidden="true">/</span>
            <span>{dash.data?.role ?? "Learning path"}</span>
          </div>
          <p className="eyebrow">LEARNING ENVIRONMENT</p>
          <h1>{lessonTitle}</h1>
          <p className="page-lead">
            A focused space to understand the concept, practise it, and check your progress.
          </p>
        </div>
        <div className="lesson-pro__header-meta">
          <span className="lesson-pro__role"><Book size={15} /> {dash.data?.role ?? "Learning path"}</span>
          {lessonQuery.data && (
            <span className="lesson-pro__level">VERIFIED LEVEL {lessonQuery.data.verifiedLevel}</span>
          )}
        </div>
      </header>

      {errorText && (
        <p className="form-error lesson-pro__alert" role="alert">
          {errorText}
        </p>
      )}

      <div className="lesson-pro__layout">
        <aside className="surface lesson-pro__outline" aria-label="Course outline">
          <div className="lesson-pro__panel-heading">
            <p className="surface__label">YOUR LEARNING PATH</p>
            <span>{items.length ? `${Math.max(index + 1, 0)} / ${items.length}` : "—"}</span>
          </div>
          <h2 className="lesson-pro__side-title">Course outline</h2>
          <ol className="lesson-pro__module-list">
            {items.map((item) => (
              <li
                key={item.skillKey}
                className={[
                  item.skillKey === lessonId ? "is-current" : "",
                  item.finished ? "is-finished" : "",
                ].filter(Boolean).join(" ")}
              >
                <span className="lesson-pro__module-marker" aria-hidden="true">
                  {item.finished ? <Check size={14} /> : item.position}
                </span>
                <Link
                  to={lessonHref(item.skillKey)}
                  aria-current={item.skillKey === lessonId ? "page" : undefined}
                >
                  <span className="lesson-pro__module-name">{item.skillName}</span>
                  <small>{item.topicsDone}/{item.topicsTotal ?? "—"} topics complete</small>
                </Link>
              </li>
            ))}
            {items.length === 0 && (
              <li className="lesson-pro__outline-empty">Your course outline will appear here.</li>
            )}
          </ol>
        </aside>

        <main className="surface lesson-pro__content">
          <AsyncState
            loading={lessonQuery.isPending}
            error={lessonQuery.error}
            onRetry={() => void lessonQuery.refetch()}
          >
            {lessonQuery.data && (
              <>
                <div className="lesson-pro__content-intro">
                  <p className="surface__label">LESSON MATERIAL</p>
                  <h2>{lessonQuery.data.topic}</h2>
                  <p>
                    Work through each section in order. Return to the outline whenever you need
                    to revisit an earlier topic.
                  </p>
                </div>

                <nav className="lesson-pro__section-index" aria-label="Lesson sections">
                  {parts.map(([key, number, label]) => (
                    <a href={`#lesson-section-${key}`} key={key}>
                      <span>{number}</span>{label}
                    </a>
                  ))}
                </nav>

                <div className="lesson-pro__reading">
                  {parts.map(([key, number, label]) => (
                    <article className="lesson-pro__section" id={`lesson-section-${key}`} key={key}>
                      <div className="lesson-pro__section-number">{number}</div>
                      <div className="lesson-pro__section-body">
                        <p className="lesson-pro__section-kicker">SECTION {number}</p>
                        <h2>{label}</h2>
                        {key === "codeExamples" ? (
                          <pre className="lesson-pro__code"><code>{lessonQuery.data!.content[key]}</code></pre>
                        ) : (
                          <p className="lesson-pro__prose">{lessonQuery.data!.content[key]}</p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>

                <section className="lesson-pro__check" aria-labelledby="lesson-check-title">
                  <div className="lesson-pro__check-head">
                    <div>
                      <p className="surface__label">KNOWLEDGE CHECK</p>
                      <h2 id="lesson-check-title">Put your understanding to the test</h2>
                      <p>Five questions. Your result is evaluated securely by the platform.</p>
                    </div>
                    {!check && (
                      <button
                        type="button"
                        className="button button--small"
                        disabled={startCheck.isPending}
                        onClick={() => startCheck.mutate()}
                      >
                        {startCheck.isPending ? "PREPARING…" : "START CHECK"}
                      </button>
                    )}
                  </div>

                  {check && !submitCheck.data && (
                    <div className="lesson-pro__quiz">
                      <div className="lesson-pro__quiz-progress">
                        <span>{answeredCount} of {check.questions.length} answered</span>
                        <span>{Math.round((answeredCount / Math.max(check.questions.length, 1)) * 100)}%</span>
                      </div>
                      <div
                        className="lesson-pro__quiz-track"
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={check.questions.length}
                        aria-valuenow={answeredCount}
                        aria-label="Questions answered"
                      >
                        <span style={{ width: `${(answeredCount / Math.max(check.questions.length, 1)) * 100}%` }} />
                      </div>
                      <ol className="lesson-pro__questions">
                        {check.questions.map((question, questionIndex) => (
                          <li key={question.questionId}>
                            <fieldset>
                              <legend>
                                <span className="lesson-pro__question-number">
                                  {String(questionIndex + 1).padStart(2, "0")}
                                </span>
                                {question.prompt}
                              </legend>
                              <div className="lesson-pro__options">
                                {question.options.map((option, optionIndex) => (
                                  <label
                                    key={optionIndex}
                                    className={answers[question.questionId] === optionIndex ? "is-selected" : ""}
                                  >
                                    <input
                                      type="radio"
                                      name={question.questionId}
                                      checked={answers[question.questionId] === optionIndex}
                                      onChange={() =>
                                        setAnswers((current) => ({
                                          ...current,
                                          [question.questionId]: optionIndex,
                                        }))
                                      }
                                    />
                                    <span className="lesson-pro__option-letter">
                                      {String.fromCharCode(65 + optionIndex)}
                                    </span>
                                    <span>{option}</span>
                                  </label>
                                ))}
                              </div>
                            </fieldset>
                          </li>
                        ))}
                      </ol>
                      <button
                        type="button"
                        className="button"
                        disabled={
                          answeredCount < check.questions.length ||
                          submitCheck.isPending
                        }
                        onClick={() => submitCheck.mutate()}
                      >
                        {submitCheck.isPending ? "SUBMITTING…" : "SUBMIT ANSWERS"}
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  )}

                  {submitCheck.data && (
                    <div className="lesson-pro__result" role="status">
                      <span className="lesson-pro__result-icon">
                        {submitCheck.data.passed ? <Check size={20} /> : "↻"}
                      </span>
                      <div>
                        <p className="surface__label">CHECK COMPLETE</p>
                        <h3>{submitCheck.data.score} / {submitCheck.data.questionCount} correct</h3>
                        <p>
                          {submitCheck.data.passed
                            ? "You passed this knowledge check. Your learning progress has been updated."
                            : "You haven't passed this check yet. Review the lesson and try again when you're ready."}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="button button--small button--quiet"
                        onClick={() => {
                          setCheck(null);
                          setAnswers({});
                          submitCheck.reset();
                          setErrorText("");
                        }}
                      >
                        TRY AGAIN
                      </button>
                    </div>
                  )}
                </section>
              </>
            )}
          </AsyncState>
        </main>

        <aside className="lesson-pro__support">
          <div className="lesson-pro__tutor">
            <TutorCard skillKey={lessonId} level={lessonQuery.data?.verifiedLevel} />
          </div>
          <section className="surface lesson-pro__notes">
            <div className="lesson-pro__support-heading">
              <span className="lesson-pro__support-icon"><Spark size={16} /></span>
              <div>
                <p className="surface__label">PERSONAL WORKSPACE</p>
                <h2>My notes</h2>
              </div>
            </div>
            <textarea
              className="note-box lesson-pro__note-field"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Capture an idea, question, or useful detail…"
              aria-label="Lesson notes"
            />
            <small className="lesson-pro__saved-note">Saved automatically on this device</small>
          </section>
          <section className="surface lesson-pro__bookmark">
            <div>
              <p className="surface__label">QUICK ACCESS</p>
              <h2>Save this lesson</h2>
              <p>Keep this topic close for your next study session.</p>
            </div>
            <button
              type="button"
              className={`button button--small ${bookmarked ? "" : "button--quiet"}`}
              aria-pressed={bookmarked}
              onClick={() => setBookmarked((current) => !current)}
            >
              {bookmarked ? "★ BOOKMARKED" : "☆ ADD BOOKMARK"}
            </button>
          </section>
        </aside>
      </div>

      <footer className="lesson-pro__footer">
        <div className="lesson-pro__footer-context">
          <span>KEEP YOUR MOMENTUM</span>
          <p>{next ? `Next up: ${next.skillName}` : "You are at the end of this learning path."}</p>
        </div>
        <div className="lesson-pro__footer-actions">
          {previous ? (
            <Link className="button button--quiet" to={lessonHref(previous.skillKey)}>← PREVIOUS</Link>
          ) : <span />}
          <button
            type="button"
            className="button"
            disabled={complete.isPending || !lessonQuery.data}
            onClick={() => complete.mutate()}
          >
            {complete.isPending ? "SAVING…" : "MARK AS COMPLETED"}
          </button>
          {next ? (
            <Link className="button" to={lessonHref(next.skillKey)}>NEXT <ArrowRight size={16} /></Link>
          ) : (
            <Link className="button" to="/dashboard">BACK TO DASHBOARD <ArrowRight size={16} /></Link>
          )}
        </div>
      </footer>
    </div>
  );
  }
    
