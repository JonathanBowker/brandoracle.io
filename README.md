# Brand Oracle Portal

Next.js 14 App Router foundation for the Brand Oracle portal. This repo includes:

- Public marketing placeholder at `/`
- Public auth page at `/login`
- Server-protected dashboard shell under `/dashboard`
- File-based MDX blog under `/blog`
- Auth.js v5 wiring for Microsoft Entra ID, Google, BoxyHQ SAML, and Resend magic links
- Prisma datasource config for the existing Supabase Postgres project

## Requirements

- Node.js `20.x`, `22.x`, or `24.x`
- npm `10+`
- A Supabase project with the Auth.js Supabase SQL migration already applied

This workspace currently runs on Node `23.11.0`, which is outside Prisma's supported range. Local development and CI should use a supported Node version.

## Environment setup

Copy `.env.example` to `.env.local` and fill in the values.

### Required variables

```bash
# Auth.js
AUTH_SECRET=
AUTH_URL=http://localhost:3000

# Microsoft / Azure AD
AUTH_MICROSOFT_ENTRA_ID_ID=
AUTH_MICROSOFT_ENTRA_ID_SECRET=
AUTH_MICROSOFT_ENTRA_ID_TENANT_ID=

# Google
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=

# SAML / BoxyHQ
AUTH_SAML_ID=
AUTH_SAML_SECRET=
AUTH_SAML_ISSUER=
AUTH_SAML_PRODUCT=brand-oracle

# Magic link (Resend)
AUTH_RESEND_KEY=
EMAIL_FROM=noreply@brandoracle.com

# Supabase
DATABASE_URL=
DIRECT_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# FastAPI backend
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Use the Supabase pooler connection string on port `6543` for `DATABASE_URL` and the direct connection string on port `5432` for `DIRECT_URL`.

## Local development

Install dependencies:

```bash
npm install
```

Generate the Prisma client:

```bash
npm run prisma:generate
```

Start the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Auth notes

- `/dashboard` is protected by `middleware.ts` using `auth` from `src/auth.ts`
- Microsoft, Google, SAML, and magic link providers are enabled only when their environment variables are present
- SAML is configured with the built-in `boxyhq-saml` provider and a domain-lookup flow from the login page
- Supabase database sessions are enabled only when both `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set

## Blog

Posts live in `content/blog/*.mdx`. The placeholder post is `content/blog/hello-world.mdx`.

## Deployment

DigitalOcean App Platform is currently pointed at:

- Repo: `https://github.com/JonathanBowker/brandoracle.io`
- Branch: `main`
- Build command: `npm run build`
- Run command: `npm run start -- --hostname 0.0.0.0 --port 8080`

## Supabase migration

Run the Auth.js Supabase adapter SQL migration in the Supabase SQL editor before expecting database-backed auth to work. The migration script should come from the official Auth.js Supabase adapter documentation.
