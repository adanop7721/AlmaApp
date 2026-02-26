# Alma Immigration — Case Assessment Platform

A Next.js application for managing immigration case leads. Public applicants submit an assessment form; internal staff review and manage submissions via a protected dashboard.

---

## Getting Started

```bash
npm install
npm run dev       # http://localhost:3000
npm test          # run unit tests
npm run build     # production build
```

**Demo credentials:** `admin` / `alma2024`

---

## Architecture

### Pages & Routes

| Route | Access | Description |
|---|---|---|
| `/` | Public | Landing page |
| `/lead` | Public | Lead submission form |
| `/login` | Public | Internal staff login |
| `/internal` | Protected | Leads dashboard |
| `/internal/settings` | Protected | Settings (placeholder) |

### API Routes (mock)

| Endpoint | Method | Description |
|---|---|---|
| `/api/auth/login` | POST | Validates credentials, sets `auth_token` cookie |
| `/api/auth/logout` | POST | Clears `auth_token` cookie |
| `/api/leads` | GET / POST | List or create leads |
| `/api/leads/[id]` | PATCH | Update lead status |

### Key Technical Decisions

**jsonforms** — Used for the public lead form. Schema-driven rendering keeps form structure declarative. Custom renderers (`TextRenderer`, `SelectRenderer`, `CheckboxGroupRenderer`, `TextareaRenderer`) override vanilla renderers to match the design system without fighting default styles.

**Redux Toolkit** — Manages leads state client-side. On hydration, leads are loaded from `localStorage` so data persists across page refreshes without a real database. The `leadsSlice` exposes `addLead`, `setReachedOut`, and `hydrate` actions.

**Mock auth with HTTP-only cookie** — `next/middleware` checks the `auth_token` cookie on every request to `/internal/*` and redirects unauthenticated users to `/login`. The cookie is set server-side so it is not accessible from JavaScript.

**Centralized API layer (`src/lib/api.ts`)** — All `fetch` calls live in one file. Components dispatch actions or call these helpers; they never call `fetch` directly. This makes it straightforward to swap the mock backend for a real one.

**styled-components + Tailwind hybrid** — Tailwind handles layout and structural classes. styled-components handles component-scoped dynamic styles (e.g. error states, prop-driven colors). All brand colors are CSS variables defined in `globals.css`.

**In-memory mock DB (`src/lib/mockDb.ts`)** — A simple array shared across API route handlers in the same server process. Resets on server restart; the client's Redux + localStorage is the source of truth for the UI.

### Trade-offs

- **No real persistence** — `localStorage` is used as a stand-in. A production version would replace `mockDb.ts` and `src/lib/api.ts` with real API calls to a database-backed backend.
- **Mock auth is not secure** — The cookie value is the literal string `"true"`. A real implementation would use signed JWTs or sessions.
- **jsonforms vanilla CSS** — The vanilla renderer stylesheet is not imported; all styling comes from custom renderers. This avoids style conflicts but means any new field types need a matching custom renderer.

### Extending to Production

1. Replace `src/lib/mockDb.ts` with database queries (e.g. Prisma + PostgreSQL).
2. Replace cookie-based mock auth with NextAuth.js or a JWT strategy.
3. Update `src/lib/api.ts` to point at the real backend endpoints.
4. Add file upload handling (currently only stores filename/size).
