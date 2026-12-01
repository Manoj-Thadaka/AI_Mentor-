# Contributing to AI Mentor

Phase 1 is specified by `Doccumnets/AI Mentor Phase 1 SRS v1.0.pdf`. Build from that
document, not from assumptions.

## Workflow

- The team uses Scrumban with one-week cycles and a task board in InternOps.
- Every change is reviewed by a second person before merge. Reviewers comment rather
  than rewrite the author's work.
- A PR may merge only when lint, the secret scan and all mock-AI tests pass, with at
  least one peer approval (NFR-25).
- After SRS approval, requirement changes go in Appendix A of the SRS with date,
  reason and approver; the traceability matrix is updated the same day.

## Requirement conventions

| Prefix | Area |
|--------|------|
| `FR-A*` | Account, form, quizzes, levels |
| `FR-B*` | Gaps, path, lessons |
| `AI-*` | AI validation, retries, safety |
| `IF-*` | External interfaces |
| `DT-*` | Data |
| `NFR-*` | Non-functional |
| `TC-*` | Test cases |

Every requirement has an ID, a priority (`Must` or `Should`), and a check a tester can
run. `Must` requirements cannot be cut; `Should` requirements are cut first (SRS 12.3).

## Local development

```powershell
npm install
npm run lint
npm test
npm run dev:api       # http://localhost:4000
npm run dev:web       # http://localhost:5173
```

The Python service runs separately from `services/ai_service` (see its README).
Start PostgreSQL and Redis with `docker compose up -d`.

## Rules that are easy to break

- Never send personal data to an AI provider — prompts carry skill keys, levels and
  topics only (AI-17).
- Never send quiz answers to the browser before submission (DT-08, NFR-14).
- Cache lessons by skill key + topic + verified level + prompt version, and outlines by
  skill key + verified level + prompt version (DT-04, DT-05).
- All migrations must be additive and reversible, and tested on a database copy first.
- Adding a role means adding a seed file under `db/seeds/roles/`, not editing code.
- Tests use the mock AI (`AI_PROVIDER_MODE=mock`); never use real quota in CI.
- Video, voice, catalog and payments stay off in Phase 1.
