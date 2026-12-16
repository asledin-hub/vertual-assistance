# Data layer

Mock-only for now (no DB).

- `src/lib/types.ts` defines the domain contracts (User, Company, Task, etc.).
- `src/lib/mock/*` contains mock source data for evaluation.
- `src/lib/data/*` is the stable access seam. Swap implementations here when moving to a real database.

SaaS shape (single company for now):
- One company (`companyId`) with multiple users.
- Access roles: `admin` and `member`.
- Session comes from `src/lib/session.ts` (mock today, Auth.js later).
