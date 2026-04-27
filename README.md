# HalolWork

HalolWork is a Next.js marketplace app for trusted local services. It lets users publish worker profiles, post jobs, create work feed posts, generate QR-based verification links, and manage demo subscription/billing states.

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Supabase (Auth + Database)
- LocalStorage fallback mode for demo workflows

## Project Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment template:

```bash
cp .env.example .env.local
```

3. Update `.env.local` values as needed (see env vars below).

4. Start the dev server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Core:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_USE_SUPABASE` (`true` to use Supabase repositories, `false` for localStorage mode)

Server-side / optional integrations:

- `SUPABASE_SERVICE_ROLE_KEY` (required for admin server operations)
- `TELEGRAM_BOT_TOKEN` (for Telegram auth endpoint)
- `TELEGRAM_BOT_USERNAME` (for Telegram auth flow/UI)
- `NEXT_PUBLIC_DEV_WORKER_ID` (optional helper for local/dev scenarios)

## Supabase Setup

1. Create a Supabase project.
2. Enable Email/Password auth (Authentication → Providers).
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Set `SUPABASE_SERVICE_ROLE_KEY` for server-side admin access.
5. Apply SQL from:
   - `supabase/schema.sql`
   - `supabase/migrations/*.sql` (in chronological order)

Recommended: add RLS policies before production launch.

## Run Commands

- Dev: `npm run dev`
- Lint: `npm run lint`
- Build: `npm run build`
- Start production server locally: `npm run start`

## Build Command

```bash
npm run build
```

