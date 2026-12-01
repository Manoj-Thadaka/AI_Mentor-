# Product flow (Phase 1)

Derived from SRS sections 2.6 and 9.2. The decision logic is deterministic; AI is used
only to write content.

```mermaid
flowchart TD
  A[Sign in: email or Google] --> B{Has completed profile?}
  B -- No --> C[Onboarding form: qualification, year, languages, syllabus, role or Not sure yet]
  B -- Yes --> D[Dashboard]
  C --> E{Role chosen?}
  E -- Not sure yet --> F[Rate six foundation skills]
  F --> G[Role suggestions ranked by fit]
  G --> H[Choose a role now or later]
  E -- Yes --> I[Rate claimed skills]
  H --> I
  I --> J[Generate 10-question quiz per claimed skill]
  J --> K[Server scoring: 6 of 10 keeps level]
  K -- Below pass --> L[5-question re-test one level lower]
  L --> K
  K -- Passed --> M[Verified levels]
  M --> N[Gap = target minus verified]
  N --> O[Order path: prerequisites, importance, gap, key]
  O --> P[Generate outline: 4-6 topics, cached]
  P --> Q[Generate five-part lesson, cached]
  Q --> R[5-question lesson check: topic done only]
  R --> D
```

## States

Every screen supports Loading, Empty, Error (with retry) and Success (IF-01).

## Rules

- Only a quiz retake changes a verified level (OD-9). A lesson check marks the topic
  done but does not change progress percentage.
- Role fit, gaps and path ordering never call an AI provider (FR-B08, FR-B16).
- On AI failure: 3 retries, backup model, then "Try again in a moment" (AI-07–AI-09).
- At the 30-per-hour AI limit, show a clear message and keep all learner work (AI-11,
  AI-12, NFR-07).
