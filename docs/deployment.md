# Vercel Deployment Guide

## 1. Push Project to Git

Commit the source code and push to GitHub, GitLab, or Bitbucket.

## 2. Import in Vercel

Create a new Vercel project from the repository. Vercel auto-detects Next.js.

## 3. Configure Environment Variables

Add these in Vercel Project Settings:

```bash
NEXT_PUBLIC_SITE_URL=https://your-production-domain.com
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-or-anon-key
```

Only add `SUPABASE_SERVICE_ROLE_KEY` if you later create trusted server-side admin routes that need it.

## 4. Supabase Production Checklist

- Run `supabase/schema.sql`
- Run `supabase/seed.sql` if starter data is needed
- Confirm RLS is enabled on every exposed table
- Confirm Storage bucket policies match the file upload model
- Create admin users in Supabase Auth and map them in `public.users`
- Set production Auth redirect URLs in Supabase

## 5. Build Command

Vercel can use the defaults:

```bash
npm run build
```

## 6. After Deploy

Check:

- Home page loads
- Admission form submits to Supabase
- Contact form writes to `contact_messages`
- Student/admin login redirects correctly
- Certificate verification reads issued certificates
- `/sitemap.xml` and `/robots.txt` are available
