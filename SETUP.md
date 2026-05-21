# Production Setup Guide

Complete step-by-step instructions to go from a fresh clone to a fully live website.

---

## 0. Prerequisites

- Node.js 20+ and npm 10+
- A [Supabase](https://supabase.com) project (free tier is fine)
- A [Resend](https://resend.com) account (free tier: 100 emails/day)
- A [Vercel](https://vercel.com) account connected to your GitHub/GitLab

---

## 1. Local environment

Copy the example file and fill in your real values:

```bash
cp .env.example .env.local
```

Open `.env.local` and set every variable. See the sections below for where to get each value.

---

## 2. Supabase setup

### 2a. Get your keys

1. Go to [supabase.com](https://supabase.com) → your project
2. **Settings → API**
3. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon / public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY`

> **Security note**: The `service_role` key bypasses RLS. It must never appear in
> client-side code and must never have the `NEXT_PUBLIC_` prefix. This is already
> correct in the codebase.

### 2b. Run the schema

1. Supabase Dashboard → **SQL Editor → New query**
2. Paste the entire contents of `supabase-schema.sql`
3. Click **Run**

This creates:
- `public.client_requests` table with all constraints and indexes
- Row Level Security policies (service_role only)
- `request-files` storage bucket (private, 10 MB limit)
- Storage upload/read policies for service_role

The script is idempotent — safe to run again if you need to reset.

### 2c. Verify

Run these queries in SQL Editor to confirm everything exists:

```sql
-- Table exists
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'client_requests'
ORDER BY ordinal_position;

-- Bucket exists
SELECT id, name, public, file_size_limit
FROM storage.buckets
WHERE id = 'request-files';
```

### 2d. Storage note for Vercel deployment

Supabase Storage generates public URLs even for private buckets when using
`getPublicUrl()`. The files are stored privately but the URL is guessable
(it contains a UUID prefix). For production you may want to use signed URLs
instead — but for initial launch the current approach is acceptable.

---

## 3. Resend setup

### 3a. Get your API key

1. [resend.com](https://resend.com) → **API Keys → Create API Key**
2. Name it `web-agency-prod`, permission: **Full access**
3. Copy the key → `RESEND_API_KEY`

### 3b. Sender email (FROM_EMAIL)

**Option A — Quick start (no domain needed):**
Set `FROM_EMAIL=onboarding@resend.dev`
This only delivers to the email address registered on your Resend account.
Use this for testing before your domain is verified.

**Option B — Production (recommended):**
1. Resend Dashboard → **Domains → Add Domain**
2. Enter your domain (e.g. `yoursite.gr`)
3. Add the DNS records Resend shows you (MX, SPF, DKIM) in your DNS provider
4. Wait for verification (usually 5–30 min)
5. Set `FROM_EMAIL=noreply@yoursite.gr`

### 3c. Test email delivery

After setting up `.env.local`, start the dev server and submit the form once.
Check:
- Your inbox at `OWNER_EMAIL` — you should receive the owner notification
- The submitter's email (use your own address in the form) — you should receive the client confirmation

If emails don't arrive, check Resend Dashboard → **Logs** for delivery status.

---

## 4. Local development

```bash
npm install
npm run dev
```

Site is at:
- `http://localhost:3000` → redirects to `/el`
- `http://localhost:3000/el` → Greek
- `http://localhost:3000/en` → English

### Run the smoke test

With `npm run dev` running in another terminal:

```bash
npm run smoke
```

This exercises:
- Honeypot detection
- Zod validation (bad email, short description, missing privacy)
- Happy-path form submission (writes to Supabase, sends both emails)
- Rate limiting (3 requests / 15 min window)

Expected output: **All checks passed.**

Against production:
```bash
npm run smoke:prod https://yoursite.gr
```

---

## 5. Vercel deployment

### 5a. Push to GitHub

```bash
git init
git add .
git commit -m "feat: initial production build"
git remote add origin https://github.com/yourusername/web-agency.git
git push -u origin main
```

### 5b. Import into Vercel

1. [vercel.com](https://vercel.com) → **Add New → Project**
2. Select your GitHub repository
3. Framework: **Next.js** (auto-detected)
4. Root directory: leave empty (the project is at the repo root)
5. Click **Deploy** (it will fail — that's expected, you haven't added env vars yet)

### 5c. Add environment variables

In Vercel Dashboard → your project → **Settings → Environment Variables**:

Add all 8 variables, set scope to **Production** (and **Preview** if you want):

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Settings → API → anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Settings → API → service_role key |
| `RESEND_API_KEY` | Resend → API Keys |
| `NEXT_PUBLIC_SITE_URL` | Your live URL e.g. `https://yoursite.gr` |
| `OWNER_EMAIL` | `giorgoskoytso@gmail.com` |
| `FROM_EMAIL` | Verified Resend sender e.g. `noreply@yoursite.gr` |
| `FROM_NAME` | `WebDev Agency` (or your brand name) |

### 5d. Redeploy

Vercel → **Deployments → your latest → Redeploy**

Or push any commit to trigger a new deploy.

### 5e. Custom domain

Vercel → **Settings → Domains → Add** → enter your domain and follow the DNS instructions.

---

## 6. End-to-end verification checklist

Run through this after going live:

- [ ] `https://yoursite.gr` loads and redirects to `/el`
- [ ] `https://yoursite.gr/en` loads in English
- [ ] Language switcher toggles between `/el` and `/en` without 404
- [ ] All 7 sections render correctly on mobile (375px)
- [ ] Hero animated counters trigger on scroll
- [ ] Form: submitting with empty required fields shows inline errors
- [ ] Form: submitting valid data shows success message
- [ ] Supabase → Table Editor → `client_requests` — new row appears
- [ ] Owner inbox (`giorgoskoytso@gmail.com`) — notification email received
- [ ] Submitter inbox — confirmation email received
- [ ] File upload: attach a PDF → file appears in Supabase Storage → `request-files`
- [ ] `https://yoursite.gr/sitemap.xml` returns XML with both locale URLs
- [ ] `https://yoursite.gr/robots.txt` returns correct rules
- [ ] `https://yoursite.gr/el/privacy` loads the privacy policy
- [ ] Honeypot: fill the hidden `website_url_trap` field (via DevTools) → 200 returned, no DB row inserted
- [ ] Rate limit: submit 4 times rapidly → 4th returns 429

---

## 7. Post-launch hardening (optional)

These are not required for launch but recommended before high traffic:

### Replace in-memory rate limiting with Redis

The current rate limiter uses a `Map` in memory. On Vercel, each serverless invocation
may be a different instance, so the limit is per-instance. For strict enforcement, add
[Upstash Redis](https://upstash.com) (free tier) and use their `@upstash/ratelimit` library.

### Add Cloudflare Turnstile (CAPTCHA)

If you see spam submissions despite the honeypot, add
[Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/) — it's free and
privacy-friendly. Add the widget to `RequestForm.tsx` and verify the token server-side
in the API route before the Zod step.

### Supabase signed URLs for file downloads

Replace `getPublicUrl()` with `createSignedUrl()` (expiry: 1 hour) in the API route
so file links in the owner email expire after viewing.

### Admin dashboard

The `client_requests` table and `status` field are already wired for a future admin UI.
Consider adding Supabase Auth + a simple `/admin` route showing a table of requests
with status dropdowns.

---

## 8. Content updates

All user-facing text lives in two files:

| File | Language |
|---|---|
| `messages/el.json` | Greek (default) |
| `messages/en.json` | English |

Edit these files and redeploy. No code changes needed.

To change the owner email, update `OWNER_EMAIL` in Vercel env vars and redeploy.

---

## 9. Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Build fails: "supabaseUrl is required" | `createClient()` called at module level | Use `getSupabaseServer()` lazy getter — already fixed |
| Build fails: "Missing API key" (Resend) | `new Resend()` called at module level | Use `getResend()` lazy getter — already fixed |
| Emails not arriving | `FROM_EMAIL` domain not verified | Use `onboarding@resend.dev` until domain is verified |
| Emails not arriving | Wrong `RESEND_API_KEY` | Check Resend → Logs for error details |
| Form returns 500 | Supabase insert fails | Check Supabase → Logs → Database; verify table schema |
| File upload silently fails | Bucket doesn't exist or wrong RLS policy | Re-run `supabase-schema.sql` |
| Rate limit not working in production | In-memory store, multiple Vercel instances | Expected — see §7 for Redis upgrade |
| `/en` returns 404 | `middleware.ts` not at project root | Ensure it's at `web-agency/middleware.ts`, not inside `src/` |
