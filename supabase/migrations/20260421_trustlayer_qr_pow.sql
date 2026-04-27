create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  telegram_id text unique not null,
  username text,
  full_name text,
  avatar_url text,
  trust_score integer not null default 50,
  last_login timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  worker_id uuid not null references public.profiles(id),
  client_id uuid references public.profiles(id),
  service_name text not null,
  amount_uzs numeric not null check (amount_uzs > 0),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'disputed', 'expired')),
  qr_token uuid unique not null default gen_random_uuid(),
  created_at timestamptz not null default now(),
  confirmed_at timestamptz
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  transaction_id uuid not null unique references public.transactions(id),
  rating int not null check (rating between 1 and 5),
  comment text,
  photo_url text,
  created_at timestamptz not null default now()
);

create index if not exists idx_profiles_telegram_id on public.profiles (telegram_id);
create index if not exists idx_transactions_qr_token on public.transactions (qr_token);
create index if not exists idx_transactions_worker_id on public.transactions (worker_id);
create index if not exists idx_transactions_client_id on public.transactions (client_id);
create index if not exists idx_transactions_status on public.transactions (status);
create index if not exists idx_transactions_created_at on public.transactions (created_at desc);
create index if not exists idx_reviews_transaction_id on public.reviews (transaction_id);
