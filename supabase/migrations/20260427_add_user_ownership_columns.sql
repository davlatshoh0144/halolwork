alter table if exists public.workers
  add column if not exists user_id uuid references auth.users(id) on delete set null;

alter table if exists public.job_requests
  add column if not exists user_id uuid references auth.users(id) on delete set null;

alter table if exists public.job_applications
  add column if not exists user_id uuid references auth.users(id) on delete set null;

alter table if exists public.work_posts
  add column if not exists user_id uuid references auth.users(id) on delete set null;

alter table if exists public.verifications
  add column if not exists user_id uuid references auth.users(id) on delete set null;

create index if not exists idx_workers_user_id on public.workers (user_id);
create index if not exists idx_job_requests_user_id on public.job_requests (user_id);
create index if not exists idx_job_applications_user_id on public.job_applications (user_id);
create index if not exists idx_work_posts_user_id on public.work_posts (user_id);
create index if not exists idx_verifications_user_id on public.verifications (user_id);
