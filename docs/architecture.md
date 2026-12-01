# Architecture

Source of truth: SRS section 9 and the diagrams in `Doccumnets/AI Mentor Architecture/`.

| Layer | Component | Responsibility |
|-------|-----------|----------------|
| Presentation | `apps/web` (React + TypeScript) | Onboarding, quizzes, role suggestions, dashboard, lessons |
| API edge | `apps/api` (Express) | JWT auth, RBAC, ownership, validation, `/api/v1` routes, rate limits, feature settings |
| Domain | `apps/api/src/modules` | Identity, assessment, career & path, learning content, admin |
| AI content plane | `services/ai_service` | Prompt registry, provider routing, validation, safety, caching hooks, retries and fallback |
| Data | PostgreSQL/NeonDB + Redis | Durable records and disposable counters/cache |

Gemini is the primary provider and Groq the backup, behind one interface. There is no
separate queue in Phase 1.

## Diagrams

- [Production architecture](<../Doccumnets/AI Mentor Architecture/Production Architecture.png>)
- [Purpose-oriented logical architecture](<../Doccumnets/AI Mentor Architecture/Purpose Logical Architecture.png>)
- [Conceptual ER diagram (12 SRS tables)](<../Doccumnets/AI Mentor Architecture/Conceptual ERD 12-sSRS tables.png>)
- [DFD level 0](<../Doccumnets/AI Mentor Architecture/DFD level0 (context).png>) and [DFD level 1](<../Doccumnets/AI Mentor Architecture/DFD level1 (processes stores).png>)
- [Database schema and integrity](<../Doccumnets/AI Mentor Architecture/Database Schema (grouping integrity).png>)

Editable Graphviz sources are in `Doccumnets/AI Mentor Architecture/Archived/`.

## Boundaries

- The web app never calls an AI provider directly.
- The Node API never sends personal data to the AI service.
- The AI service returns validated JSON only; the Node API is responsible for persistence
  and cache reuse.
