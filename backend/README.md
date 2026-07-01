# ProCRM Backend

A real REST API for the ProCRM frontend — handles authentication and stores
leads, deals, and tasks in a SQLite database. There are no mocks here:
passwords are hashed (scrypt), sessions are real signed JWTs, and every
record is scoped to the account that created it.

**No `npm install` required.** This backend is written using only Node's
built-in modules (`node:http`, `node:sqlite`, `node:crypto`) — there's no
Express, bcrypt, or jsonwebtoken dependency to install. It needs **Node.js
22.5+** (for built-in SQLite support).

## Setup

```bash
cd backend
cp .env.example .env   # then edit JWT_SECRET to a long random value
npm start               # or: npm run dev (auto-restarts on file changes)
```

The API starts on `http://localhost:5000` and creates `backend/data/procrm.db`
automatically on first run.

Generate a strong `JWT_SECRET`:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## Connecting the frontend

The frontend already expects the API at `VITE_API_URL` (see the project's
`.env.example`). With the backend on port 5000 and the frontend on its
default Vite port (3000), no extra configuration is needed beyond copying
`.env.example` to `.env` in the project root.

If you change ports, make sure `CORS_ORIGIN` in `backend/.env` matches the
frontend's actual origin (e.g. `http://localhost:3000`).

## API reference

All endpoints are prefixed with `/api`. Authenticated endpoints require an
`Authorization: Bearer <token>` header (the token returned by register/login).

| Method | Path                       | Auth | Description                          |
|--------|----------------------------|------|---------------------------------------|
| GET    | /health                    | no   | Health check                          |
| POST   | /auth/register             | no   | Create account → `{ user, token }`    |
| POST   | /auth/login                | no   | Sign in → `{ user, token }`           |
| GET    | /auth/me                   | yes  | Current user                          |
| PUT    | /auth/profile              | yes  | Update name/email/phone/etc.          |
| POST   | /auth/change-password      | yes  | Change password (needs current one)   |
| POST   | /auth/logout               | yes  | No-op confirmation (JWTs are stateless)|
| GET    | /leads                     | yes  | List your leads                       |
| POST   | /leads                     | yes  | Create a lead                         |
| PUT    | /leads/:id                 | yes  | Update a lead                         |
| DELETE | /leads/:id                 | yes  | Delete a lead                         |
| POST   | /leads/bulk-delete         | yes  | Delete many leads `{ ids: [] }`       |
| GET    | /deals                     | yes  | List your pipeline deals              |
| POST   | /deals                     | yes  | Create a deal                         |
| PUT    | /deals/:id                 | yes  | Update a deal (e.g. move stage)       |
| DELETE | /deals/:id                 | yes  | Delete a deal                         |
| GET    | /tasks                     | yes  | List your tasks                       |
| POST   | /tasks                     | yes  | Create a task                         |
| PUT    | /tasks/:id                 | yes  | Update a task (e.g. toggle complete)  |
| DELETE | /tasks/:id                 | yes  | Delete a task                         |

## Data model

Each user only ever sees their own leads/deals/tasks (enforced with a
`user_id` filter on every query, not just hidden in the UI). Deleting a user
cascades and removes their data too.

## Security notes

- Passwords are hashed with scrypt + a random per-user salt — never stored
  or logged in plaintext.
- Tokens are HMAC-SHA256-signed JWTs with a 7-day expiry by default
  (`JWT_EXPIRES_IN_SECONDS`).
- **Change `JWT_SECRET` before deploying anywhere real** — the default in
  `.env.example` is for local development only, and the server logs a
  warning on startup if you forget.
- This server is plain HTTP — put it behind HTTPS (a reverse proxy like
  Nginx, or a platform that terminates TLS for you) in production.

## Why no Express / bcrypt / jsonwebtoken?

This project's sandbox couldn't reach the npm registry, so everything was
built and **tested end-to-end** (register, login, CRUD, multi-tenant
isolation, invalid-token rejection, etc.) using only what ships with Node
itself — guaranteeing it runs out of the box with zero install step. If
you'd rather have a conventional Express + bcrypt + jsonwebtoken stack
(e.g. to match a team's existing conventions), it's a straightforward swap:
the route logic, SQL, and JWT payload shape stay the same either way.
