-- GCTI - Supabase schema, RLS policies, grants, and storage buckets.
-- Run in the Supabase SQL editor or with: supabase db query < supabase/schema.sql

create extension if not exists pgcrypto;

create schema if not exists app_private;
revoke all on schema app_private from public;

do $$ begin
  create type public.app_role as enum ('super_admin', 'admin', 'faculty', 'student');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.admission_status as enum ('submitted', 'under_review', 'approved', 'rejected', 'enrolled');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.fee_status as enum ('pending', 'partial', 'paid', 'overdue', 'waived');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.certificate_status as enum ('draft', 'issued', 'revoked');
exception when duplicate_object then null; end $$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete cascade,
  full_name text not null,
  email text unique not null,
  phone text,
  role public.app_role not null default 'student',
  avatar_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references public.users(id) on delete cascade,
  student_uid text unique not null default (
    'GCTI-' || to_char(now(), 'YYYY') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6))
  ),
  father_name text,
  mother_name text,
  date_of_birth date,
  gender text,
  address text,
  qualification text,
  admission_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references public.users(id) on delete cascade,
  designation text not null default 'Admin',
  permissions jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.course_categories (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  slug text unique not null,
  description text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.course_categories(id) on delete set null,
  title text not null,
  slug text unique not null,
  summary text not null,
  duration text not null,
  fees numeric(12,2) not null default 0,
  eligibility text,
  syllabus jsonb not null default '[]'::jsonb,
  tools jsonb not null default '[]'::jsonb,
  career_opportunities jsonb not null default '[]'::jsonb,
  instructor_name text,
  level text,
  mode text,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admissions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  father_name text not null,
  mother_name text not null,
  date_of_birth date not null,
  gender text not null,
  phone text not null,
  email text not null,
  address text not null,
  qualification text not null,
  selected_course_slug text not null,
  course_id uuid references public.courses(id) on delete set null,
  passport_photo_path text,
  aadhaar_path text,
  status public.admission_status not null default 'submitted',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

do $$ begin
  if not exists (
    select 1 from pg_constraint where conname = 'students_admission_id_fkey'
  ) then
    alter table public.students
      add constraint students_admission_id_fkey
      foreign key (admission_id) references public.admissions(id) on delete set null
      not valid;
  end if;
end $$;

create table if not exists public.results (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null,
  roll_number text not null,
  student_name text not null,
  course_title text not null,
  score numeric(5,2),
  grade text,
  status text not null default 'passed',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete set null,
  course_id uuid references public.courses(id) on delete set null,
  certificate_number text unique not null,
  student_name text not null,
  course_title text not null,
  issued_on date,
  status public.certificate_status not null default 'draft',
  qr_payload text,
  file_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete cascade,
  course_id uuid references public.courses(id) on delete cascade,
  class_date date not null,
  status text not null check (status in ('present', 'absent', 'late', 'excused')),
  remarks text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.fees (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null,
  amount numeric(12,2) not null,
  paid_amount numeric(12,2) not null default 0,
  due_date date,
  paid_at timestamptz,
  receipt_number text unique,
  status public.fee_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  media_type text not null check (media_type in ('image', 'video')),
  file_path text,
  thumbnail_path text,
  alt_text text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_type text,
  starts_at timestamptz not null,
  location text,
  summary text,
  image_path text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.faculty (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text,
  experience text,
  qualification text,
  focus text,
  photo_path text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  student_name text not null,
  role text,
  quote text not null,
  outcome text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  audience text not null default 'Public',
  priority text not null default 'Medium',
  is_published boolean not null default true,
  published_at timestamptz default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.study_materials (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references public.courses(id) on delete cascade,
  title text not null,
  description text,
  file_path text not null,
  material_type text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.faq (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.placements (
  id uuid primary key default gen_random_uuid(),
  partner_name text not null,
  logo_path text,
  website text,
  student_id uuid references public.students(id) on delete set null,
  course_id uuid references public.courses(id) on delete set null,
  role_title text,
  placed_on date,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function app_private.current_user_role()
returns public.app_role
language sql
security definer
set search_path = public
stable
as $$
  select role
  from public.users
  where auth_user_id = auth.uid()
    and is_active = true
  limit 1
$$;

create or replace function app_private.is_staff()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select coalesce(app_private.current_user_role() in ('super_admin', 'admin', 'faculty'), false)
$$;

create or replace function app_private.owns_student(target_student_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.students s
    join public.users u on u.id = s.user_id
    where s.id = target_student_id
      and u.auth_user_id = auth.uid()
      and u.is_active = true
  )
$$;

grant usage on schema app_private to anon, authenticated;
grant execute on function app_private.current_user_role() to anon, authenticated;
grant execute on function app_private.is_staff() to anon, authenticated;
grant execute on function app_private.owns_student(uuid) to anon, authenticated;

do $$
declare table_name text;
begin
  foreach table_name in array array[
    'users','students','admins','course_categories','courses','admissions','results','certificates',
    'attendance','fees','gallery','events','faculty','testimonials','notices','study_materials',
    'contact_messages','faq','placements'
  ] loop
    execute format('alter table public.%I enable row level security', table_name);
  end loop;
end $$;

grant usage on schema public to anon, authenticated;
grant select on public.course_categories, public.courses, public.gallery, public.events, public.faculty,
  public.testimonials, public.notices, public.faq, public.placements to anon, authenticated;
grant select on public.certificates to anon, authenticated;
grant insert on public.admissions, public.contact_messages to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;

create policy "Users can view own profile"
on public.users for select to authenticated
using (auth.uid() = auth_user_id or app_private.is_staff());

create policy "Users can update own profile"
on public.users for update to authenticated
using (auth.uid() = auth_user_id or app_private.is_staff())
with check (auth.uid() = auth_user_id or app_private.is_staff());

create policy "Staff can manage users"
on public.users for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Students can view own record"
on public.students for select to authenticated
using (app_private.owns_student(id) or app_private.is_staff());

create policy "Students can update own record"
on public.students for update to authenticated
using (app_private.owns_student(id) or app_private.is_staff())
with check (app_private.owns_student(id) or app_private.is_staff());

create policy "Staff can manage students"
on public.students for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Staff can manage admins"
on public.admins for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Public can view active categories"
on public.course_categories for select to anon, authenticated
using (is_active = true);

create policy "Staff can manage categories"
on public.course_categories for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Public can view published courses"
on public.courses for select to anon, authenticated
using (is_published = true);

create policy "Staff can manage courses"
on public.courses for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Applicants can submit admissions"
on public.admissions for insert to anon, authenticated
with check (true);

create policy "Applicants can read own authenticated admissions"
on public.admissions for select to authenticated
using (email = (select email from auth.users where id = auth.uid()) or app_private.is_staff());

create policy "Staff can manage admissions"
on public.admissions for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Students can view own results"
on public.results for select to authenticated
using (app_private.owns_student(student_id) or app_private.is_staff());

create policy "Staff can manage results"
on public.results for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Public can verify issued certificates"
on public.certificates for select to anon, authenticated
using (status = 'issued' or app_private.owns_student(student_id) or app_private.is_staff());

create policy "Staff can manage certificates"
on public.certificates for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Students can view own attendance"
on public.attendance for select to authenticated
using (app_private.owns_student(student_id) or app_private.is_staff());

create policy "Staff can manage attendance"
on public.attendance for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Students can view own fees"
on public.fees for select to authenticated
using (app_private.owns_student(student_id) or app_private.is_staff());

create policy "Staff can manage fees"
on public.fees for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Public can view published gallery"
on public.gallery for select to anon, authenticated
using (is_published = true);

create policy "Staff can manage gallery"
on public.gallery for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Public can view published events"
on public.events for select to anon, authenticated
using (is_published = true);

create policy "Staff can manage events"
on public.events for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Public can view active faculty"
on public.faculty for select to anon, authenticated
using (is_active = true);

create policy "Staff can manage faculty"
on public.faculty for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Public can view testimonials"
on public.testimonials for select to anon, authenticated
using (is_published = true);

create policy "Staff can manage testimonials"
on public.testimonials for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Public can view notices"
on public.notices for select to anon, authenticated
using (is_published = true);

create policy "Staff can manage notices"
on public.notices for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Authenticated users can view study materials"
on public.study_materials for select to authenticated
using (is_published = true or app_private.is_staff());

create policy "Staff can manage study materials"
on public.study_materials for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Anyone can submit contact messages"
on public.contact_messages for insert to anon, authenticated
with check (true);

create policy "Staff can manage contact messages"
on public.contact_messages for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Public can view FAQ"
on public.faq for select to anon, authenticated
using (is_published = true);

create policy "Staff can manage FAQ"
on public.faq for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

create policy "Public can view active placements"
on public.placements for select to anon, authenticated
using (is_active = true);

create policy "Staff can manage placements"
on public.placements for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());

do $$
declare table_name text;
begin
  foreach table_name in array array[
    'users','students','admins','course_categories','courses','admissions','results','certificates',
    'attendance','fees','gallery','events','faculty','testimonials','notices','study_materials',
    'contact_messages','faq','placements'
  ] loop
    execute format('drop trigger if exists set_%I_updated_at on public.%I', table_name, table_name);
    execute format('create trigger set_%I_updated_at before update on public.%I for each row execute function public.set_updated_at()', table_name, table_name);
  end loop;
end $$;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('student-photos', 'student-photos', false, 5242880, array['image/png','image/jpeg','image/webp']),
  ('documents', 'documents', false, 10485760, array['application/pdf','image/png','image/jpeg','image/webp']),
  ('gallery-images', 'gallery-images', true, 10485760, array['image/png','image/jpeg','image/webp']),
  ('certificates', 'certificates', false, 10485760, array['application/pdf','image/png','image/jpeg']),
  ('study-materials', 'study-materials', false, 52428800, array['application/pdf','application/zip','image/png','image/jpeg','video/mp4']),
  ('event-images', 'event-images', true, 10485760, array['image/png','image/jpeg','image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Public can read public media buckets"
on storage.objects for select to anon, authenticated
using (bucket_id in ('gallery-images', 'event-images'));

create policy "Applicants can upload admission files"
on storage.objects for insert to anon, authenticated
with check (
  bucket_id in ('student-photos', 'documents')
  and (storage.foldername(name))[1] = 'admissions'
);

create policy "Students can read own files"
on storage.objects for select to authenticated
using (
  bucket_id in ('student-photos', 'documents', 'certificates', 'study-materials')
  and ((storage.foldername(name))[1] = (select auth.uid()::text) or app_private.is_staff())
);

create policy "Authenticated users can upload own files"
on storage.objects for insert to authenticated
with check (
  bucket_id in ('student-photos', 'documents')
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);

create policy "Staff can manage storage"
on storage.objects for all to authenticated
using (app_private.is_staff())
with check (app_private.is_staff());
