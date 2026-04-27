create table if not exists public.user_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan_id text not null default 'free' check (plan_id in ('free', 'pro', 'business')),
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

create index if not exists idx_user_subscriptions_plan_id on public.user_subscriptions (plan_id);
create index if not exists idx_verification_usage_user_id on public.verification_usage (user_id);
create index if not exists idx_verification_usage_month on public.verification_usage (usage_month);
