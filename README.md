# Web Agency — Premium Bilingual Website

Modern, bilingual (Greek/English) web development agency platform built with Next.js 16, Tailwind CSS v4, Supabase, and Resend.

## Stack

- **Framework**: Next.js 16 App Router + TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Animations**: Framer Motion
- **i18n**: next-intl (Greek default, `/el` + `/en` routes)
- **Database**: Supabase (Postgres + Storage)
- **Email**: Resend
- **Forms**: React Hook Form + Zod
- **Deployment**: Vercel (primary) / Netlify

## Setup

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

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
