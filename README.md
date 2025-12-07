
# TaskMaster Pro

A TypeScript React task management application with Auth0 authentication.

## Features

- Task dashboard with list, filtering, and quick counts
- Task details view (description, status, priority, due date, tags)
- Create / Edit / Delete tasks with client-side validation
- Protected routes with Auth0 authentication
- TypeScript-driven codebase (interfaces, Context API, typed hooks)

## Prerequisites

- Node.js (v20+ recommended)
- npm
- An Auth0 tenant and application (Single Page Application)

## Project layout (key files)

- `src/contexts/TaskContext.tsx` — Task global state and CRUD functions
- `src/contexts/Auth0Context.tsx` — Auth0 wrapper and typed hook
- `src/pages/` — `Dashboard`, `CreateTask`, `EditTask`, `TaskDetails`, `Login`
- `src/components/` — `TaskForm`, `TaskList`, `TaskCard`, `PrivateRoute`, `Header`
- `src/types/index.ts` — TypeScript interfaces and types

## Setup

1. Install dependencies:

```powershell
Set-Location 'C:\Users\deonb\OneDrive\Documents\taskmaster-pro\taskmaster-pro'
npm install
```

2. Create a `.env.local` file in the project root with your Auth0 values (example):

```env
REACT_APP_AUTH0_DOMAIN=your-tenant.us.auth0.com
REACT_APP_AUTH0_CLIENT_ID=YOUR_CLIENT_ID
```

3. Configure your Auth0 Application (exact values required):

- Dashboard → Applications → Applications → select your app (match Client ID).
- Under **Settings**, add the following to **Allowed Callback URLs**:

```
http://localhost:3000
```

- Also add `http://localhost:3000` to **Allowed Logout URLs** and **Allowed Web Origins (CORS)**.
- Click **Save Changes**.

> Auth0 requires exact matches for callback URLs (protocol + host + port).

## Run (development)

```powershell
Set-Location 'C:\Users\deonb\OneDrive\Documents\taskmaster-pro\taskmaster-pro'
npm run dev
# Open http://localhost:3000 in your browser
```

## Build (production)

```powershell
npm run build
# Serve the build folder with a static server, e.g.:
# npm install -g serve
# serve -s build
```

## Notes

- The app currently uses an in-memory/mock data store inside `TaskContext` — replace with a real API to persist tasks.
- TypeScript types are provided in `src/types/index.ts` to enforce shape/validation across the app.
- Some dev dependencies may show transitive vulnerabilities; these were audited and the app builds. Consider addressing them in CI or by upgrading specific packages before production.
- If you want to automate adding callback URLs to Auth0, use the Auth0 Management API (requires a Machine-to-Machine app with `update:clients` scope). Keep credentials secure.

## Tests

- Run unit tests (if any):

```powershell
npm test
```

## Next steps / suggestions

- Hook up a backend API (Node/Express, Firebase, or similar) to persist tasks per user.
- Add role-based permissions if needed via Auth0 rules/roles.
- Add end-to-end tests (Cypress) and CI pipeline for build + test.

---

If you'd like, I can:
- Add a `SUBMISSION.md` tailored for your instructor/grader.
- Create a small script to export current mock tasks to JSON for submission.
- Help wire a simple Express API to persist tasks locally or to a database.
