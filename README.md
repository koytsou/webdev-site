# WebDev Agency — Bilingual Freelance Website

![Next.js](https://img.shields.io/badge/Next.js-16.2-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20Storage-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Resend](https://img.shields.io/badge/Resend-Email-000000?style=for-the-badge&logo=resend&logoColor=white)

A bilingual (Greek / English) website for my freelance web development services, built with Next.js 16, TypeScript, Tailwind CSS v4, Supabase and Resend. Visitors can browse services, see the work process and send a quote request with file attachments, which is stored in the database and confirmed by email.

## 🛠 Tech Stack

- **Framework**: Next.js 16 App Router + TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Animations**: Framer Motion
- **i18n**: next-intl (Greek default, `/el` + `/en` routes)
- **Database**: Supabase (Postgres + Storage)
- **Email**: Resend
- **Forms**: React Hook Form + Zod
- **Deployment**: Vercel (primary) / Netlify

---

## ✨ Features

- **Internationalisation**: Greek (default) and English routes with `next-intl`, translated metadata, sitemap and robots
- **Quote request form**: React Hook Form + Zod validation on the client and again on the server
- **File uploads**: attachments (images, PDF, Word, up to 10 MB) stored in a private Supabase Storage bucket
- **Database**: requests saved in Supabase Postgres, protected with Row Level Security policies
- **Transactional email**: notification to the owner and confirmation to the client through Resend
- **Abuse protection**: per-IP rate limiting (3 requests / 15 min) with hashed IPs
- **UI**: responsive sections (Hero, Services, Process, Portfolio, Why me, FAQ) with shadcn/ui and Framer Motion animations
- **SEO**: per-locale metadata, `sitemap.ts`, `robots.ts`

---

## 🚀 Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in your values in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` + `SUPABASE_SERVICE_ROLE_KEY` — from Supabase project settings
- `RESEND_API_KEY` — from resend.com
- `OWNER_EMAIL` — your email for receiving notifications
- `FROM_EMAIL` — verified sender domain in Resend
- `NEXT_PUBLIC_SITE_URL` — your production URL

### 3. Set up Supabase

1. Create a new Supabase project at supabase.com
2. Run `supabase-schema.sql` in the SQL Editor
3. Create a storage bucket named `request-files` (private, 10MB limit)

### 4. Set up Resend

1. Create an account at resend.com
2. Add and verify your domain (for production)
3. For testing, use `onboarding@resend.dev` as FROM_EMAIL

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 📁 Project Structure

```
src/
├── app/
│   ├── [locale]/          # Localised pages (home, privacy)
│   ├── api/contact/       # Quote request endpoint (validation, upload, DB, email)
│   ├── sitemap.ts, robots.ts
├── components/
│   ├── sections/          # Hero, Services, Process, Portfolio, FAQ, RequestForm, ...
│   ├── layout/, shared/, ui/
├── hooks/                 # useContactForm, useScrollAnimation
├── i18n/                  # next-intl routing
└── lib/                   # Supabase, Resend, Zod schemas, rate limiting, email templates
messages/                  # el.json, en.json translations
supabase-schema.sql        # Tables, RLS policies and storage rules
```

---

## 👤 Author

**Giorgos Koutsogiannopoulos** · [GitHub](https://github.com/koytsou) · [LinkedIn](https://www.linkedin.com/in/giorgoskoytso)
