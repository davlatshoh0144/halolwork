alter table if exists public.user_subscriptions
  add column if not exists status text not null default 'demo' check (status in ('active', 'trialing', 'past_due', 'canceled', 'demo')),
  add column if not exists current_period_start timestamptz,
  add column if not exists current_period_end timestamptz,
  add column if not exists provider text,
  add column if not exists provider_customer_id text,
  add column if not exists provider_subscription_id text;
