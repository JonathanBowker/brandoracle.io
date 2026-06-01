# BUILD: Brand Oracle Portal

**Version:** 1.1  
**Owner:** Jonny Bowker  
**Assigned to:** Codex  

---

## Objective

Scaffold the Brand Oracle portal as a Next.js application. This is a full-stack web app with a public marketing page, a login page, and a protected dashboard shell. Auth is handled by Auth.js. The portal is a frontend layer over the existing FastAPI backend.

Do not build the dashboard content yet. Get the foundation right: repo structure, routing, auth, environment config, and a working deploy.

---

## Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 14 (App Router) | Use the official `create-next-app` starter |
| Language | TypeScript | Strict mode on |
| Auth | Auth.js v5 (formerly NextAuth) | See providers below |
| Styling | Tailwind CSS | Included in starter |
| Email | Resend | For magic link delivery |
| Database | Supabase (Postgres) | Existing Supabase project |
| ORM | Prisma | With `@auth/supabase-adapter` for Auth.js |
| Deployment | Vercel (initial) | Docker/DigitalOcean later |

---

## Auth Providers

Configure all four in Auth.js:

1. **Microsoft (Azure AD)** — primary enterprise provider
2. **Google** — secondary provider
3. **SSO (SAML)** — via Auth.js SAML provider, domain-lookup pattern
4. **Magic link (Email)** — via Auth.js Email provider + Resend

PwC and Disney users will arrive via SSO or Microsoft. Internal Advanced Analytica users via Google or magic link.

---

## Route Structure

```
app/
  page.tsx                  →  /          (public, static marketing page)
  login/
    page.tsx                →  /login     (public, auth page)
  dashboard/
    layout.tsx              →  shared dashboard shell (protected)
    page.tsx                →  /dashboard (redirect to /dashboard/overview)
    overview/
      page.tsx              →  /dashboard/overview
    entities/
      page.tsx              →  /dashboard/entities
    reports/
      page.tsx              →  /dashboard/reports
      [id]/
        page.tsx            →  /dashboard/reports/[id]
    settings/
      page.tsx              →  /dashboard/settings
  blog/
    page.tsx                →  /blog      (public)
    [slug]/
      page.tsx              →  /blog/[slug]
  api/
    auth/
      [...nextauth]/
        route.ts            →  Auth.js handler
```

---

## Auth Protection

Use Next.js middleware to gate all `/dashboard` routes. Unauthenticated requests redirect to `/login`. Do not use client-side auth guards — handle this server-side in `middleware.ts`.

```ts
// middleware.ts (root level)
export { auth as middleware } from '@/auth'

export const config = {
  matcher: ['/dashboard/:path*']
}
```

---

## Environment Variables

Create `.env.local` (never commit this) and `.env.example` (commit this, no values).

Required variables:

```bash
# Auth.js
AUTH_SECRET=                  # generate with: npx auth secret
AUTH_URL=                     # e.g. http://localhost:3000

# Microsoft / Azure AD
AUTH_MICROSOFT_ENTRA_ID_ID=
AUTH_MICROSOFT_ENTRA_ID_SECRET=
AUTH_MICROSOFT_ENTRA_ID_TENANT_ID=

# Google
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=

# Magic link (Resend)
AUTH_RESEND_KEY=
EMAIL_FROM=noreply@brandoracle.com

# Supabase
DATABASE_URL=                       # Pooler connection string — port 6543 (runtime)
DIRECT_URL=                         # Direct connection string — port 5432 (migrations only)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=          # Server-side only — never expose client-side

# FastAPI backend
NEXT_PUBLIC_API_URL=          # e.g. http://localhost:8000
```

---

## Database

Use Supabase as the Postgres backend with the Auth.js Supabase adapter.

```bash
npm install @prisma/client @auth/supabase-adapter
npx prisma init
```

In `prisma/schema.prisma`, set both connection URLs:

```prisma
datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")   // pooler — port 6543
  directUrl = env("DIRECT_URL")     // direct — port 5432
}
```

Both connection strings are available in your Supabase project under **Settings → Database → Connection string**. Use the **pooler URI (port 6543)** for `DATABASE_URL` at runtime, and the **direct URI (port 5432)** for `DIRECT_URL` used by Prisma migrations. Mixing these up is the most common Supabase/Prisma gotcha — do not use port 5432 for `DATABASE_URL`.

Run the Auth.js SQL migration once in the Supabase SQL editor to create the required tables (User, Account, Session, VerificationToken). Use the migration from the official Auth.js Supabase adapter docs. No custom tables needed at this stage.

---

## Pages: What to Build Now

### `/` — Marketing page
Static placeholder only. Do not build the full marketing page yet. Include:
- Brand Oracle logo and name
- One-line positioning: "The brand authority layer for AI agents."
- Link to `/login`
- No nav, no footer required at this stage

### `/login` — Auth page
Implement the login UI. Four auth options in this order:
1. Sign in with Microsoft
2. Sign in with Google
3. Sign in with SSO (button triggers domain lookup)
4. Magic link email input + send button

Right-hand side: static use case cards (four cards, see designs from Jonny).

### `/dashboard` — Protected shell
Layout only. Include:
- Sidebar with nav links (Overview, Entities, Reports, Settings)
- Top bar with user avatar and sign-out
- Main content area (empty, ready for page content)
- Redirect unauthenticated users to `/login`

All dashboard sub-pages (`/overview`, `/entities`, `/reports`, `/settings`) render a simple `<h1>` placeholder for now.

---

## Blog

Set up MDX support for blog posts. Posts live in `/content/blog/` as `.mdx` files. Use `next-mdx-remote` or the built-in Next.js MDX plugin.

Create one placeholder post: `hello-world.mdx`.

`/blog` lists all posts. `/blog/[slug]` renders the post.

No CMS. File-based only.

---

## What Not to Build Yet

- Dashboard data or charts
- FastAPI integration
- Any Brand Drift Engine UI
- Multi-tenant client isolation
- Email templates (beyond Auth.js default)
- Full marketing page

---

## Deliverables

1. Working repo pushed to GitHub under the Advanced Analytica org
2. `README.md` with local setup instructions
3. `.env.example` with all required variables documented
4. Auth working end-to-end in local dev (at minimum Microsoft and magic link)
5. All routes resolving without errors (placeholders acceptable)
6. `BUILD.md` updated with any decisions made during setup

---

## Notes

- Use the App Router, not the Pages Router
- Use TypeScript throughout, no plain JS files
- Use server components by default — only add `'use client'` where genuinely needed
- Keep the Tailwind config minimal for now — design system comes later
- Use `DATABASE_URL` (port 6543, pooler) at runtime and `DIRECT_URL` (port 5432) for migrations — never swap these
- Run the Auth.js Supabase SQL migration in the Supabase SQL editor before running the app
- `SUPABASE_SERVICE_ROLE_KEY` is server-side only — never reference it in any file with `'use client'` or expose it via a public API route
- Do not use `next-auth@4` — use Auth.js v5 (`next-auth@5` beta), which is the current standard for App Router

---

## Decisions Made During Setup

- Next.js was pinned to the latest available `14.2.x` patch line to stay on Next 14 while avoiding the older scaffolded patch.
- Auth.js was implemented with `next-auth@5.0.0-beta.31`, which is the current v5 beta line available on npm.
- SAML was wired with Auth.js' built-in `boxyhq-saml` provider, using a fixed `AUTH_SAML_PRODUCT` value and domain lookup from the login page.
- The MDX blog uses `next-mdx-remote` for file-based `.mdx` rendering from `content/blog/`.
- The Supabase adapter is enabled only when `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are configured, so the app can still build in environments without secrets.
- Prisma was pinned to `6.9.0` because the workspace Node version is `23.11.0`, while Prisma `7.x` does not support Node 23.
