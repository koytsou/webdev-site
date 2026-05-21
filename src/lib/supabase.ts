import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let _browser: SupabaseClient | null = null
let _server: SupabaseClient | null = null

export function getSupabaseBrowser(): SupabaseClient {
  if (!_browser) {
    _browser = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
  }
  return _browser
}

export function getSupabaseServer(): SupabaseClient {
  if (!_server) {
    _server = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { autoRefreshToken: false, persistSession: false } }
    )
  }
  return _server
}

// Convenience aliases (lazy)
export const supabaseBrowser = { get: getSupabaseBrowser }
export const supabaseServer = { get: getSupabaseServer }
