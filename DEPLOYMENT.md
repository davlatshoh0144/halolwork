# Deployment Guide (Vercel + Supabase)

## 1. Deploy to Vercel

1. Push repository to GitHub/GitLab/Bitbucket.
2. Create a new Vercel project and import the repo.
3. Framework preset: **Next.js**.
4. Build command: `npm run build`.
5. Output setting: default Next.js output.
6. Deploy.

## 2. Required Environment Variables (Vercel)

Add these in Vercel Project Settings → Environment Variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_USE_SUPABASE` (`true` in production)
- `SUPABASE_SERVICE_ROLE_KEY`
- `TELEGRAM_BOT_TOKEN` (if Telegram auth API is used)
- `TELEGRAM_BOT_USERNAME` (if Telegram auth UI/flow is used)
- `NEXT_PUBLIC_DEV_WORKER_ID` (optional)

After adding/updating env vars, redeploy.

## 3. Supabase Migration Steps

Run migrations in your Supabase SQL editor (or migration pipeline) in order:

1. `supabase/schema.sql` (base schema)
2. `supabase/migrations/20260421_trustlayer_qr_pow.sql`
3. `supabase/migrations/20260427_add_user_ownership_columns.sql`
4. `supabase/migrations/20260427_add_subscription_usage_tables.sql`
5. `supabase/migrations/20260427_update_user_subscriptions_billing_fields.sql`

Verify tables and columns exist:

- `workers.user_id`
- `job_requests.user_id`
- `job_applications.user_id`
- `work_posts.user_id`
- `verifications.user_id`
- `user_subscriptions` billing fields
- `verification_usage`

## 4. Production Checklist

- [ ] `npm run build` passes locally
- [ ] Vercel deployment is successful
- [ ] Supabase migrations are applied
- [ ] Email/password auth works
- [ ] Protected pages redirect or show login prompt correctly
- [ ] Subscription and verification usage are user-scoped
- [ ] Billing page shows demo status and current plan
- [ ] Privacy/Terms pages are accessible
- [ ] Footer links (Privacy, Terms, Pricing, Contact) work
- [ ] OpenGraph placeholder image resolves at `/og-placeholder.svg`
- [ ] RLS policies are configured for production data safety

