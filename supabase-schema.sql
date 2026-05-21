-- =====================================================
-- Web Agency — Supabase Setup Script
-- Run the entire file in:
--   Supabase Dashboard > SQL Editor > New query > Run
-- Safe to re-run: uses IF NOT EXISTS / IF EXISTS guards
-- =====================================================

-- ─── Extensions ───────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── Table ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.client_requests (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  full_name       TEXT NOT NULL,
  email           TEXT NOT NULL,
  phone           TEXT,
  company         TEXT,
  website_type    TEXT NOT NULL CHECK (website_type IN (
                    'business', 'landing', 'eshop', 'portfolio', 'redesign', 'other'
                  )),
  budget          TEXT NOT NULL CHECK (budget IN (
                    'under300', '300to600', '600to1000', 'over1000', 'unsure'
                  )),
  deadline        TEXT NOT NULL CHECK (deadline IN (
                    'immediate', 'oneToTwo', 'thisMonth', 'noRush'
                  )),
  description     TEXT NOT NULL,
  file_url        TEXT,
  contact_method  TEXT NOT NULL CHECK (contact_method IN (
                    'email', 'phone', 'viber', 'whatsapp'
                  )),
  locale          TEXT NOT NULL DEFAULT 'el' CHECK (locale IN ('el', 'en')),
  status          TEXT NOT NULL DEFAULT 'new' CHECK (status IN (
                    'new', 'contacted', 'in_progress', 'completed', 'rejected'
                  )),
  ip_hash         TEXT,
  user_agent      TEXT
);

-- ─── Indexes ──────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_requests_status
  ON public.client_requests(status);

CREATE INDEX IF NOT EXISTS idx_requests_created_at
  ON public.client_requests(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_requests_email
  ON public.client_requests(email);

-- ─── Row Level Security ───────────────────────────────
ALTER TABLE public.client_requests ENABLE ROW LEVEL SECURITY;

-- Drop and recreate policies so this script is idempotent
DROP POLICY IF EXISTS "service_role_insert" ON public.client_requests;
DROP POLICY IF EXISTS "service_role_select" ON public.client_requests;
DROP POLICY IF EXISTS "service_role_update" ON public.client_requests;

-- API route uses service_role key → can insert
CREATE POLICY "service_role_insert" ON public.client_requests
  FOR INSERT TO service_role WITH CHECK (true);

-- Admin / future dashboard uses service_role key → can read all
CREATE POLICY "service_role_select" ON public.client_requests
  FOR SELECT TO service_role USING (true);

-- Allow status updates for future admin dashboard
CREATE POLICY "service_role_update" ON public.client_requests
  FOR UPDATE TO service_role USING (true) WITH CHECK (true);

-- ─── Storage Bucket ───────────────────────────────────
-- Creates the bucket if it does not already exist.
-- If you get "duplicate key" error the bucket already exists — safe to ignore.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'request-files',
  'request-files',
  false,           -- private: files not publicly listable
  10485760,        -- 10 MB per file
  ARRAY[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
ON CONFLICT (id) DO NOTHING;

-- ─── Storage Policies ─────────────────────────────────
DROP POLICY IF EXISTS "service_role_upload"  ON storage.objects;
DROP POLICY IF EXISTS "service_role_read"    ON storage.objects;

-- API route (service_role) can upload files
CREATE POLICY "service_role_upload" ON storage.objects
  FOR INSERT TO service_role
  WITH CHECK (bucket_id = 'request-files');

-- API route can read back the public URL
CREATE POLICY "service_role_read" ON storage.objects
  FOR SELECT TO service_role
  USING (bucket_id = 'request-files');

-- ─── Done ─────────────────────────────────────────────
-- Verify: SELECT * FROM public.client_requests LIMIT 1;
-- Verify: SELECT * FROM storage.buckets WHERE id = 'request-files';
