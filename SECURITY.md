# Security policy

## Data handling

- AI prompts contain **skill keys, verified levels and topic names only**. Names,
  email addresses and other personal data never reach Gemini or Groq (AI-17, NFR-16).
- Saved AI-written lessons contain no personal information (DT-07).
- Quiz answer keys remain on the server and are never included in generation responses
  or pre-submission quiz payloads (DT-08, NFR-14).
- A learner may read only their own profile, quiz results and path; cross-learner
  access returns 403 (IF-08, NFR-13).
- Redis holds disposable rate counters and cache entries only; PostgreSQL is the
  system of record.

## Delivery controls

- GitHub Actions runs lint, mock-AI tests and a Gitleaks secret scan on every change.
- No credentials are committed. Copy `.env.example` to `.env` and keep it untracked.
- Database migrations are additive and reversible; back up important data before a
  major change and test each migration on a copy first (DT-06).
- Feature settings keep video, voice, catalog and payments unreachable in Phase 1
  (IF-10). Their routes return 404 while disabled.

## Reporting a vulnerability

Do not open a public issue. Contact the team lead privately with the affected route or
file, reproduction steps and impact. The team will acknowledge, triage and coordinate a
fix before disclosure.
