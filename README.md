# Client Lead Management System (Mini CRM)

Full Stack Web Development – Task 2.

This is a minimalist dark-mode **Mini CRM** to store leads from contact forms, track status, add follow-up notes, and manage leads from a **secure admin panel**.

## Tech

- Next.js (App Router) + TypeScript
- Tailwind CSS (dark bento UI)
- Prisma ORM + SQLite (local, beginner-friendly)
- Zod validation

## Setup

1. Install dependencies and generate Prisma client:

```bash
npm install
npm run prisma:generate
```

2. Create the local database:

```bash
npm run db:push
```

3. Seed sample leads:

```bash
npm run db:seed
```

4. Run:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Admin Login (secure access)

Credentials are configured in `.env`:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `AUTH_SECRET`

Go to `/login` and sign in. All dashboard pages and private APIs require login.

## Key Routes

- `/login`: Admin login
- `/`: Dashboard (analytics + growth chart)
- `/leads`: Lead management (list + status updates + follow-up notes + search/filter)

## Quick Add

Press **Cmd/Ctrl + K** to open the command palette and quick-add a lead.

## Public Lead Intake API (for website contact forms)

POST JSON to:

- `/api/leads/public`

Example payload:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "source": "Website"
}
```

