-- CNC Data Collection Centre: initial relational schema
-- Apply in a Supabase SQL editor after creating a project.
create extension if not exists pgcrypto;

create type public.form_status as enum ('draft','published','archived');
create type public.submission_status as enum ('draft','submitted','approved','rejected');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  role text not null default 'respondent' check (role in ('super_admin','administrator','form_designer','data_collector','respondent','analyst')),
  created_at timestamptz not null default now()
);

create table public.forms (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id),
  title text not null,
  description text not null default '',
  status public.form_status not null default 'draft',
  access_mode text not null default 'restricted' check (access_mode in ('public','restricted')),
  definition jsonb not null default '{"fields":[],"repeatSections":[]}'::jsonb,
  version integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.form_permissions (
  form_id uuid not null references public.forms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  permission text not null check (permission in ('view','respond','design','manage')),
  primary key (form_id,user_id,permission)
);

create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  form_id uuid not null references public.forms(id),
  form_version integer not null,
  respondent_id uuid references auth.users(id),
  public_respondent_name text,
  status public.submission_status not null default 'submitted',
  submitted_at timestamptz,
  client_submission_id text,
  payload jsonb not null,
  created_at timestamptz not null default now(),
  unique (form_id, client_submission_id)
);
create index submissions_form_date_idx on public.submissions(form_id, submitted_at desc);
create index submissions_payload_gin_idx on public.submissions using gin(payload);

create table public.uploads (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references public.submissions(id) on delete cascade,
  storage_path text not null,
  original_filename text not null,
  mime_type text not null,
  size_bytes bigint not null,
  uploaded_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.audit_events (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.forms enable row level security;
alter table public.form_permissions enable row level security;
alter table public.submissions enable row level security;
alter table public.uploads enable row level security;
alter table public.audit_events enable row level security;

-- Initial policies are intentionally restrictive. Add reviewed role-aware policies
-- before production deployment. Never expose the Supabase service-role key in a browser.
create policy "Users can read own profile" on public.profiles for select
  using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update
  using (auth.uid() = id) with check (auth.uid() = id);
create policy "Owners can manage their forms" on public.forms for all
  using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "Users can read their permissions" on public.form_permissions for select
  using (auth.uid() = user_id);
create policy "Respondents can read own submissions" on public.submissions for select
  using (auth.uid() = respondent_id);
create policy "Respondents can create own submissions" on public.submissions for insert
  with check (auth.uid() = respondent_id);
create policy "Upload owners can read metadata" on public.uploads for select
  using (auth.uid() = uploaded_by);
create policy "Actors can read own audit events" on public.audit_events for select
  using (auth.uid() = actor_id);

-- NOTE: production policies must additionally handle public forms, form-level
-- assignments, administrator roles, storage buckets, and controlled exports.
