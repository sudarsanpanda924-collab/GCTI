# GCTI - Goutam Computer Training Institute

Premium Next.js 15 website and institute management platform for GCTI.

## Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Supabase Auth, Database, Storage, and RLS
- Vercel-ready deployment

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

Without Supabase environment variables, forms and dashboards run in demo mode. Add Supabase keys to enable live admission submissions, contact messages, file uploads, and authentication.

## Supabase Setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Run `supabase/seed.sql` for starter website content.
4. Copy project URL and publishable key into `.env.local`.
5. Create Auth users for admins/faculty/students, then insert matching rows in `public.users`.

See `docs/setup.md` and `docs/deployment.md` for full instructions.

## Main Routes

- `/` public website
- `/courses` searchable course catalog
- `/courses/[slug]` course detail pages
- `/admission` online admission form
- `/results` result search
- `/verify-certificate` certificate verification
- `/student/login` and `/student/dashboard`
- `/admin/login` and `/admin/dashboard`

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```
