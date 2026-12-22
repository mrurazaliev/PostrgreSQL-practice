# Notes full-stack

PostgreSQL → Express 5 API (backend) → Next.js server actions (frontend)

```
notes-fullstack/
├─ backend/    Express 5 + pg + pino   → http://localhost:5000
└─ frontend/   Next.js 16 + Tailwind   → http://localhost:3000
```

## Start

1. Put your PostgreSQL password in `backend/.env`:

       DATABASE_URL=postgres://postgres:YOUR_PASSWORD@localhost:5432/notes

2. Create the database once (if it doesn't exist yet):

       createdb -U postgres notes

3. Install everything, create the table, run both apps:

       npm run install:all
       npm run db:init
       npm run dev

4. Open http://localhost:3000/notes

## API

| Method | URL | What |
|---|---|---|
| GET | /api/health | check, shows notes count |
| GET | /api/notes | list: `q` (search title + body), `done` (true/false), `sort` (newest, oldest, title), `page`, `limit` |
| GET | /api/notes/:id | one note |
| POST | /api/notes | create `{ title, body?, done? }` |
| PATCH | /api/notes/:id | edit any of `{ title, body, done }` |
| DELETE | /api/notes/:id | delete, 204 |

Errors: `{ "message": "..." }`

## Frontend server actions (`frontend/app/notes/actions.ts`)

| Action | Does |
|---|---|
| `createNote` | POST, form stays filled if there's an error |
| `updateNote` | PATCH from the edit page, then redirect to /notes |
| `toggleNote` | PATCH `{ done }` from the ✓ button |
| `deleteNote` | DELETE, then redirect to /notes |

Search is a plain GET form: `/notes?q=milk&done=false&page=2`, read in the page with `searchParams`.
