create extension if not exists pgcrypto;

create table if not exists public.workers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null,
  full_name text not null,
  skill text not null,
  city text not null,
  contact text not null,
  price_per_hour text not null,
  price_per_day text not null,
  bio text not null,
  trust_score int not null default 70,
  verified_jobs int not null default 0,
  status text not null default 'active' check (status in ('active', 'inactive'))
);

create table if not exists public.job_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null,
  job_title text not null,
  category text not null,
  city text not null,
  budget text not null,
  description text not null,
  contact_info text not null,
  status text not null default 'open' check (status in ('open', 'closed', 'cancelled'))
);

create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null,
  job_id uuid not null references public.job_requests(id) on delete cascade,
  worker_id uuid references public.workers(id) on delete set null,
  worker_name text not null,
  phone_or_telegram text not null,
  message text not null,
  proposed_price text not null,
  estimated_time text not null,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'rejected'))
);

create table if not exists public.work_posts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null,
  worker_id uuid references public.workers(id) on delete set null,
  worker_name text not null,
  work_title text not null,
  skill text not null,
  city text not null,
  description text not null,
  price text not null,
  image_url text,
  contact_info text not null
);

create table if not exists public.verifications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null,
  token text not null unique,
  job_id uuid references public.job_requests(id) on delete set null,
  application_id uuid references public.job_applications(id) on delete set null,
  worker_id uuid references public.workers(id) on delete set null,
  worker_name text,
  client_name text,
  work_title text,
  offer_title text,
  agency_name text,
  country text,
  contact_info text,
  amount_requested text,
  notes text,
  status text not null default 'pending' check (status in ('pending', 'completed', 'suspicious'))
);

create table if not exists public.user_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan_id text not null default 'free' check (plan_id in ('free', 'pro', 'business')),
  status text not null default 'demo' check (status in ('active', 'trialing', 'past_due', 'canceled', 'demo')),
  current_period_start timestamptz,
  current_period_end timestamptz,
  provider text,
  provider_customer_id text,
  provider_subscription_id text,
  updated_at timestamptz not null default now()
);

create table if not exists public.verification_usage (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  usage_month text not null,
  usage_count int not null default 0 check (usage_count >= 0),
  updated_at timestamptz not null default now(),
  unique (user_id, usage_month)
);

create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'user' check (role in ('user', 'admin')),
  updated_at timestamptz not null default now()
);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  participant_a text not null,
  participant_b text not null,
  related_job_id uuid references public.job_requests(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id text not null,
  text text not null,
  created_at timestamptz not null default now()
);
