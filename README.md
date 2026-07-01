# ProCRM

A CRM admin panel: dashboard, leads, pipeline, tasks, and analytics — backed
by a real API and database. Login and signup are real accounts (hashed
passwords, signed JWTs), not demo/mock credentials.

This repo has two parts:

```
crm-admin-phase7/        ← React frontend (Vite)
crm-admin-phase7/backend/← Node.js API + SQLite database
```

## Quick start

**1. Start the backend (port 5000):**
```bash
cd backend
cp .env.example .env      # edit JWT_SECRET before going to production
npm start
```
No `npm install` needed — see `backend/README.md` for why.

**2. Start the frontend (port 3000), in a separate terminal:**
```bash
cp .env.example .env      # already points at http://localhost:5000/api
npm install
npm run dev
```

**3. Open http://localhost:3000** and create an account — there's no demo
login anymore, since auth is real now. Whatever email/password you sign up
with is stored (hashed) in `backend/data/procrm.db`.

## What's real vs. what isn't

- **Real:** authentication (register/login/sessions), and all leads,
  pipeline deals, and tasks — created, edited, and deleted through the API
  and persisted in SQLite, scoped to your account.
- **Still local-only / illustrative:** the Settings → Notifications,
  Company, and Team/Roles tabs are UI-complete but not wired to a backend
  yet (no real notification delivery, multi-user team invites, etc. in this
  pass). Happy to wire those up too if you want the full settings surface
  to be persisted — they'd follow the exact same pattern as leads/tasks.

## Resetting your data

Settings → Data lets you load sample leads/deals/tasks (created as real
rows via the API) or permanently clear everything for your account.
