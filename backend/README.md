# Backend

Express 5 + TypeScript API for the Katy Memorial Roof Cleaning & Power Washing site — form submission endpoints
only (no page rendering).

See the [repo root README](../README.md) for full setup, architecture, and deployment notes.

```bash
npm run dev -w backend        # http://localhost:4000, auto-reload via tsx watch
npm run typecheck -w backend
npm run build -w backend       # compiles to dist/
npm run start -w backend       # runs the compiled build
```

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/health` | Liveness check |
| `POST` | `/api/contact` | Contact/free-estimate form. Validated with Zod, honeypot spam field, rate-limited. |
| `POST` | `/api/newsletter` | Email signup (not currently used by the frontend, but wired and tested). |

In development, `GET /api/contact` and `GET /api/newsletter` list submissions received so far (in-memory only,
disabled outside `NODE_ENV=development`).

## Swapping in real email / storage

- `src/lib/notify.ts` — outbound notification choke point. `EMAIL_PROVIDER=none` (default) just logs to console;
  flip to `smtp` or `ses` and fill in the corresponding TODO once you have real credentials.
- `src/lib/submissionStore.ts` — in-memory store, resets on restart. Replace with a real database before relying on
  this for actual leads.
