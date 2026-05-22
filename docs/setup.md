# Local Setup Guide

## 1. Install Dependencies

```bash
npm install
```

## 2. Configure Environment

```bash
cp .env.example .env.local
```

Fill in:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-or-anon-key
```

Do not expose `SUPABASE_SERVICE_ROLE_KEY` in browser code.

## 3. Create Supabase Database

Run these files in the Supabase SQL editor:

```bash
supabase/schema.sql
supabase/seed.sql
```

The schema creates:

- User, student, admin, course, admission, result, certificate, attendance, fee, gallery, event, faculty, testimonial, notice, material, contact, FAQ, and placement tables
- Supabase Storage buckets
- Row Level Security policies
- Explicit grants for anon/authenticated roles
- Private role-checking helpers in `app_private`

## 4. Create Auth Users

Create users from Supabase Auth, then map them in `public.users`:

```sql
insert into public.users (auth_user_id, full_name, email, role)
values ('AUTH_USER_UUID', 'GCTI Admin', 'admin@gcti.edu.in', 'admin');
```

Use roles:

- `super_admin`
- `admin`
- `faculty`
- `student`

## 5. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`.
